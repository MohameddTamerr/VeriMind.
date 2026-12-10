"""Local static server and optional Chat Completions gateway for VeriMind."""
import argparse
import http.client
import json
import os
import re
import urllib.error
import urllib.parse
import urllib.request
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from research import ResearchError, Study

ROOT = Path(__file__).resolve().parents[1] / "frontend"
ASSETS = {
    "/", "/index.html", "/css/style.css", "/css/model-hub.css", "/css/chat-thread.css",
    "/js/models.js", "/js/model-hub.js", "/js/voice-settings.js", "/js/robot-play.js",
    "/js/chat-thread.js", "/js/research.js", "/js/app.js", "/assets/robot.png",
}
MAX_BODY = 128 * 1024
MAX_REPLY = 2 * 1024 * 1024
MODEL_ID = re.compile(r"[^\s\x00-\x1f\x7f]{1,160}\Z")
EXTERNAL_CONFIG_PATH = Path(__file__).with_name(".external_api.json")


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


OPENER = urllib.request.build_opener(NoRedirect())


def validate_config(base, key, model, previous=None):
    if not all(isinstance(value, str) for value in (base, key, model)):
        raise ValueError("invalid_request")
    base = base.strip().rstrip("/").removesuffix("/chat/completions")
    key, model = key.strip(), model.strip()
    try:
        url = urllib.parse.urlsplit(base)
        # Accessing port also validates its syntax and range.
        port = url.port
    except ValueError:
        raise ValueError("invalid_url") from None
    loopback_http = url.scheme == "http" and url.hostname in {"127.0.0.1", "localhost", "::1"}
    if (
        (url.scheme != "https" and not loopback_http) or not url.hostname or port == 0
        or url.username is not None or url.password is not None
        or any(char in base for char in ("?", "#", "\\"))
        or len(base) > 2048 or any(char.isspace() or ord(char) < 32 for char in base)
    ):
        raise ValueError("invalid_url")
    if not key and previous and previous[0] == base:
        key = previous[1]
    if not key and not loopback_http:
        raise ValueError("missing_key")
    if len(key) > 4096 or any(not 33 <= ord(char) <= 126 for char in key):
        raise ValueError("invalid_key")
    if model and not MODEL_ID.fullmatch(model):
        raise ValueError("invalid_model")
    return base, key, model


def mask_key(key):
    if not key:
        return ""
    if len(key) <= 8:
        return "•" * len(key)
    return f"{key[:3]}••••{key[-4:]}"


def save_external_config(config):
    data = {"baseUrl": config[0], "apiKey": config[1], "model": config[2]}
    EXTERNAL_CONFIG_PATH.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    try:
        os.chmod(EXTERNAL_CONFIG_PATH, 0o600)
    except OSError:
        pass


def clear_external_config():
    try:
        EXTERNAL_CONFIG_PATH.unlink(missing_ok=True)
    except OSError:
        pass


def model_config():
    base = os.environ.get("VERIMIND_API_BASE_URL", "").strip()
    if base:
        return validate_config(base, os.environ.get("VERIMIND_API_KEY", ""), os.environ.get("VERIMIND_API_MODEL", ""))
    if not EXTERNAL_CONFIG_PATH.is_file():
        return None
    try:
        saved = json.loads(EXTERNAL_CONFIG_PATH.read_text(encoding="utf-8"))
        if not isinstance(saved, dict):
            return None
        return validate_config(saved.get("baseUrl", ""), saved.get("apiKey", ""), saved.get("model", ""))
    except (OSError, ValueError, TypeError):
        return None


def request_messages(payload):
    if not isinstance(payload, dict):
        raise ValueError("Expected an object.")
    model = payload.get("model")
    language = payload.get("language")
    history = payload.get("messages")
    if not isinstance(model, str) or not MODEL_ID.fullmatch(model):
        raise ValueError("Invalid model ID.")
    if language not in ("ar", "en") or not isinstance(history, list) or not 1 <= len(history) <= 13:
        raise ValueError("Invalid language or history.")
    messages = []
    for index, message in enumerate(history):
        expected_role = "user" if index % 2 == 0 else "assistant"
        if not isinstance(message, dict) or message.get("role") != expected_role:
            raise ValueError("Invalid message role.")
        content = message.get("content")
        if not isinstance(content, str) or not content.strip() or len(content) > 16000:
            raise ValueError("Invalid message content.")
        messages.append({"role": expected_role, "content": content})
    if messages[-1]["role"] != "user":
        raise ValueError("Last message must be from the user.")
    reply_language = "Arabic" if language == "ar" else "English"
    messages.insert(0, {
        "role": "system",
        "content": (
            "You are VeriMind’s general assistant. Respond in " + reply_language + ". "
            "For clinical triage, ask the user to identify their case as fictional in the chat."
        ),
    })
    return model, messages


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def json_response(self, status, data):
        body = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    def local_host(self):
        port = self.server.server_port
        return self.headers.get("Host", "").lower() in {f"127.0.0.1:{port}", f"localhost:{port}"}

    def public_config(self):
        config = self.server.model_config
        return {
            "configured": config is not None,
            **(
                {
                    "baseUrl": config[0],
                    "model": config[2],
                    "hasKey": bool(config[1]),
                    "keyMask": mask_key(config[1]),
                }
                if config
                else {}
            ),
        }

    def get_asset_or_status(self):
        if not self.local_host():
            self.send_error(403)
            return False
        path = urllib.parse.urlsplit(self.path).path
        if path == "/api/external/status":
            self.json_response(200, self.public_config())
            return False
        if path == "/api/research/study":
            study = self.server.study
            self.json_response(200, study.overview() if study else {"ready": False})
            return False
        if path not in ASSETS:
            self.send_error(404)
            return False
        return True

    def do_GET(self):
        if self.get_asset_or_status():
            super().do_GET()

    def do_HEAD(self):
        if self.get_asset_or_status():
            super().do_HEAD()

    def do_DELETE(self):
        if self.path != "/api/external/config":
            self.json_response(404, {"error": "not_found"})
            return
        if not self.local_host() or self.headers.get("Origin") != f"http://{self.headers.get('Host')}":
            self.json_response(403, {"error": "origin"})
            return
        self.server.model_config = None
        clear_external_config()
        self.json_response(200, self.public_config())

    def do_POST(self):
        research_routes = {
            "/api/research/classify": "classify",
            "/api/research/experiment": "experiment",
        }
        if self.path not in ("/api/external/chat", "/api/external/config", *research_routes):
            self.json_response(404, {"error": "not_found"})
            return
        if not self.local_host() or self.headers.get("Origin") != f"http://{self.headers.get('Host')}":
            self.json_response(403, {"error": "origin"})
            return
        if self.headers.get_content_type() != "application/json":
            self.json_response(415, {"error": "invalid_request"})
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if not 0 < length <= MAX_BODY:
                raise ValueError("Invalid length.")
            self.connection.settimeout(10)
            payload = json.loads(self.rfile.read(length))
            if not isinstance(payload, dict):
                raise ValueError("Expected an object.")
        except (ValueError, OSError):
            self.json_response(400, {"error": "invalid_request"})
            return

        if self.path in research_routes:
            study = self.server.study
            if not study:
                self.json_response(503, {"error": "study_unavailable"})
                return
            try:
                result = getattr(study, research_routes[self.path])(payload)
            except ResearchError as error:
                self.json_response(error.status, {"error": error.code})
            else:
                self.json_response(200, result)
            return

        if self.path == "/api/external/config":
            try:
                model = payload.get("model")
                if not isinstance(model, str) or not model.strip():
                    raise ValueError("invalid_model")
                self.server.model_config = validate_config(
                    payload.get("baseUrl"), payload.get("apiKey", ""), model, self.server.model_config,
                )
                save_external_config(self.server.model_config)
            except ValueError as error:
                self.json_response(400, {"error": str(error)})
                return
            self.json_response(200, self.public_config())
            return

        config = self.server.model_config
        if not config:
            self.json_response(503, {"error": "not_configured"})
            return
        try:
            model, messages = request_messages(payload)
        except ValueError:
            self.json_response(400, {"error": "invalid_request"})
            return
        base, key, _ = config
        headers = {"Content-Type": "application/json", "Accept": "application/json"}
        if key:
            headers["Authorization"] = "Bearer " + key
        request = urllib.request.Request(
            base + "/chat/completions",
            data=json.dumps({"model": model, "messages": messages, "stream": False}).encode("utf-8"),
            headers=headers,
            method="POST",
        )
        try:
            with OPENER.open(request, timeout=60) as response:
                raw = response.read(MAX_REPLY + 1)
            if len(raw) > MAX_REPLY:
                raise ValueError("Reply too large.")
            reply = json.loads(raw)["choices"][0]["message"]["content"]
            if not isinstance(reply, str) or not reply.strip():
                raise ValueError("Missing reply.")
        except urllib.error.HTTPError as error:
            code = {401: "auth", 403: "auth", 404: "unknown_model", 429: "rate_limit"}.get(error.code, "upstream")
            error.close()
            self.json_response(502, {"error": code})
            return
        except urllib.error.URLError as error:
            self.json_response(504 if isinstance(error.reason, TimeoutError) else 502, {
                "error": "timeout" if isinstance(error.reason, TimeoutError) else "upstream",
            })
            return
        except TimeoutError:
            self.json_response(504, {"error": "timeout"})
            return
        except (ValueError, KeyError, IndexError, TypeError, OSError, http.client.HTTPException):
            self.json_response(502, {"error": "upstream"})
            return
        self.json_response(200, {"reply": reply.strip()})


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8000)
    args = parser.parse_args()
    try:
        config = model_config()
    except ValueError as error:
        parser.error(str(error))
    with ThreadingHTTPServer(("127.0.0.1", args.port), Handler) as server:
        server.model_config = config
        try:
            server.study = Study()
        except (OSError, ValueError, KeyError, TypeError) as error:
            server.study = None
            print(f"Research replay unavailable ({type(error).__name__}).", flush=True)
        print(f"VeriMind is running at http://127.0.0.1:{server.server_port}/", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
