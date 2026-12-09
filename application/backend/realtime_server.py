"""Local credential and SDP gateway for Qwen Omni Realtime."""
import json
import re
import urllib.error
import urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

from server import OPENER

MODEL = "qwen3.8-omni-flash-realtime"
APP_ORIGINS = {"http://127.0.0.1:8000", "http://localhost:8000"}
WORKSPACE = re.compile(r"[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?")
MAX_BODY = 128 * 1024


class Handler(BaseHTTPRequestHandler):
    def origin_allowed(self):
        return self.headers.get("Host") == "127.0.0.1:8769" and self.headers.get("Origin") in APP_ORIGINS

    def write_response(self, status, body=b"", mime="application/json"):
        self.send_response(status)
        if self.origin_allowed():
            self.send_header("Access-Control-Allow-Origin", self.headers["Origin"])
            self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "Content-Type")
            self.send_header("Vary", "Origin")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Type", mime)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        if body:
            self.wfile.write(body)

    def json_response(self, status, **data):
        self.write_response(status, json.dumps(data).encode())

    def read_body(self):
        length = int(self.headers.get("Content-Length", "0"))
        if not 0 < length <= MAX_BODY:
            raise ValueError("body")
        self.connection.settimeout(10)
        return self.rfile.read(length)

    def do_OPTIONS(self):
        self.write_response(204 if self.origin_allowed() else 403)

    def do_GET(self):
        if not self.origin_allowed():
            self.json_response(403, error="origin")
        elif self.path == "/status":
            self.status_response()
        else:
            self.json_response(404, error="not_found")

    def status_response(self):
        config = self.server.profile
        self.json_response(200, configured=bool(config), workspace=config[0] if config else "")

    def do_POST(self):
        if not self.origin_allowed():
            self.json_response(403, error="origin")
            return
        content_type = self.headers.get_content_type()
        if self.path == "/config" and content_type == "application/json":
            self.configure()
        elif self.path == "/sdp" and content_type == "application/sdp":
            self.exchange()
        else:
            self.json_response(400, error="request")

    def configure(self):
        try:
            draft = json.loads(self.read_body())
            workspace = draft["workspace"].strip().lower()
            key = draft["key"].strip()
        except (ValueError, TypeError, AttributeError, KeyError, OSError):
            self.json_response(400, error="request")
            return
        if not WORKSPACE.fullmatch(workspace):
            self.json_response(400, error="workspace")
            return
        current = self.server.profile
        if not key and current and current[0] == workspace:
            key = current[1]
        if not key or len(key) > 4096 or any(not 33 <= ord(char) <= 126 for char in key):
            self.json_response(400, error="key")
            return
        self.server.profile = (workspace, key)
        self.status_response()

    def exchange(self):
        config = self.server.profile
        if not config:
            self.json_response(503, error="unconfigured")
            return
        try:
            offer = self.read_body()
            if not offer.startswith(b"v=0") or b"m=audio " not in offer:
                raise ValueError("offer")
        except (ValueError, OSError):
            self.json_response(400, error="sdp")
            return
        workspace, key = config
        endpoint = f"https://{workspace}.ap-southeast-1.maas.aliyuncs.com/api/v1/webrtc/realtime?model={MODEL}"
        request = urllib.request.Request(endpoint, offer, {
            "Authorization": f"Bearer {key}",
            "Content-Type": "application/sdp",
        }, method="POST")
        try:
            with OPENER.open(request, timeout=20) as response:
                sdp = response.read(MAX_BODY + 1)
            if len(sdp) > MAX_BODY or not sdp.startswith(b"v=0"):
                raise ValueError("answer")
        except urllib.error.HTTPError as error:
            code = error.code
            error.close()
            self.json_response(502, error={401: "auth", 403: "auth", 404: "workspace", 429: "quota"}.get(code, "provider"))
            return
        except (ValueError, OSError):
            self.json_response(502, error="provider")
            return
        self.write_response(200, sdp, "application/sdp")


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", 8769), Handler) as server:
        server.profile = None
        print("Qwen Realtime gateway is available on localhost port 8769.", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
