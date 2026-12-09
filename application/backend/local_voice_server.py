"""Offline microphone transcription and speech synthesis for VeriMind."""
import argparse
import asyncio
import io
import json
import threading
import wave
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import ctranslate2
import numpy as np
from faster_whisper import WhisperModel
from huggingface_hub import hf_hub_download

try:
    import edge_tts
except ImportError:
    edge_tts = None

try:
    from piper_tts import PiperVoice
except ImportError:
    from piper import PiperVoice

ORIGINS = {"http://127.0.0.1:8000", "http://localhost:8000"}
PORT = 8770
VOICE_REPO = "rhasspy/piper-voices"
VOICE_MODELS = {
    "ar": "ar/ar_JO/kareem/low/ar_JO-kareem-low.onnx",
    "en": "en/en_US/lessac/low/en_US-lessac-low.onnx",
}
EDGE_VOICES = {
    "ar": ["ar-EG-SalmaNeural", "ar-SA-HamedNeural"],
    "en": ["en-US-AndrewNeural", "en-US-AriaNeural"],
}


class VoiceRuntime:
    def __init__(self, download=False):
        use_cuda = ctranslate2.get_cuda_device_count() > 0
        model_size = "small"
        try:
            self.recognizer = WhisperModel(
                model_size,
                device="cuda" if use_cuda else "cpu",
                compute_type="int8_float16" if use_cuda else "int8",
                cpu_threads=4,
                local_files_only=not download,
            )
            if use_cuda and not download:
                segs, _ = self.recognizer.transcribe(
                    np.zeros(8000, dtype=np.float32), task="transcribe", beam_size=1, vad_filter=False,
                )
                list(segs)
        except Exception:
            self.recognizer = WhisperModel(
                "base", device="cpu", compute_type="int8", cpu_threads=4,
                local_files_only=not download,
            )
        self.voices = {}
        for language, file in VOICE_MODELS.items():
            model = hf_hub_download(VOICE_REPO, file, local_files_only=not download)
            config = hf_hub_download(VOICE_REPO, file + ".json", local_files_only=not download)
            self.voices[language] = PiperVoice.load(model, config_path=config)
        self.stt = threading.Lock()
        self.tts = threading.Lock()

    def transcribe(self, audio):
        with self.stt:
            segments, info = self.recognizer.transcribe(
                audio, task="transcribe", beam_size=1,
                initial_prompt="محادثة باللهجة المصرية والإنجليزية.",
                condition_on_previous_text=False, vad_filter=True, multilingual=True,
            )
            text = " ".join(segment.text.strip() for segment in segments).strip()
        language = info.language if info.language in ("ar", "en") else None
        if language is None:
            arabic = sum("\u0600" <= character <= "\u06ff" for character in text)
            english = sum(character.isascii() and character.isalpha() for character in text)
            language = "ar" if arabic > english else "en"
        return {"text": text, "language": language}

    def speak(self, text, language, rate=1.0):
        if edge_tts is not None and language in EDGE_VOICES:
            pct = round((max(0.5, min(2.0, float(rate))) - 1.0) * 100)
            rate_str = f"{pct:+d}%"

            async def _edge_synthesize(voice_name):
                comm = edge_tts.Communicate(text, voice_name, rate=rate_str)
                chunks = bytearray()
                async for msg in comm.stream():
                    if msg["type"] == "audio":
                        chunks.extend(msg["data"])
                return bytes(chunks)

            for voice_name in EDGE_VOICES[language]:
                try:
                    audio_bytes = asyncio.run(asyncio.wait_for(_edge_synthesize(voice_name), timeout=8))
                    if audio_bytes:
                        return audio_bytes, "audio/mpeg"
                except Exception as err:
                    print(f"Edge TTS ({voice_name}) fallback ({type(err).__name__}): {err}", flush=True)

        output = io.BytesIO()
        with self.tts, wave.open(output, "wb") as audio:
            self.voices[language].synthesize_wav(text, audio)
        return output.getvalue(), "audio/wav"


class Handler(BaseHTTPRequestHandler):
    def allowed(self):
        return self.headers.get("Host") == f"127.0.0.1:{PORT}" and self.headers.get("Origin") in ORIGINS

    def output(self, status, content=b"", mime="application/json"):
        self.send_response(status)
        if self.allowed():
            self.send_header("Access-Control-Allow-Origin", self.headers["Origin"])
            self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "Content-Type")
            self.send_header("Vary", "Origin")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Type", mime)
        self.send_header("Content-Length", str(len(content)))
        self.end_headers()
        try:
            if content:
                self.wfile.write(content)
        except (BrokenPipeError, ConnectionResetError):
            # The browser can cancel playback when the user interrupts.
            pass

    def json_output(self, status, **data):
        self.output(status, json.dumps(data, ensure_ascii=False).encode("utf-8"))

    def do_OPTIONS(self):
        self.output(204 if self.allowed() else 403)

    def do_GET(self):
        if not self.allowed():
            self.json_output(403, error="origin")
        elif self.path == "/status":
            self.json_output(200, ready=True, recognition="Whisper base", voices=["ar", "en"])
        else:
            self.json_output(404, error="route")

    def do_POST(self):
        if not self.allowed():
            self.json_output(403, error="origin")
            return
        mime = self.headers.get_content_type()
        try:
            size = int(self.headers.get("Content-Length", "0"))
            limit = 2 * 1024 * 1024 if self.path == "/transcribe" else 32 * 1024
            if not 0 < size <= limit:
                raise ValueError("length")
            self.connection.settimeout(15)
            content = self.rfile.read(size)
            if self.path == "/transcribe" and mime == "audio/wav":
                with wave.open(io.BytesIO(content), "rb") as audio:
                    if audio.getnchannels() != 1 or audio.getframerate() != 16000 or audio.getsampwidth() != 2:
                        raise ValueError("format")
                    frames = audio.readframes(audio.getnframes())
                    if not frames:
                        raise ValueError("empty audio")
                samples = np.frombuffer(frames, dtype="<i2").astype(np.float32) / 32768.0
                self.json_output(200, **self.server.runtime.transcribe(samples))
                return
            if self.path == "/speak" and mime == "application/json":
                data = json.loads(content)
                text, language = data["text"], data["language"]
                rate = data.get("rate", 1.0)
                if not isinstance(text, str) or not text.strip() or len(text) > 1800 or language not in VOICE_MODELS:
                    raise ValueError("speech")
                audio_bytes, audio_mime = self.server.runtime.speak(text, language, rate)
                self.output(200, audio_bytes, audio_mime)
                return
        except (EOFError, ValueError, KeyError, TypeError, wave.Error):
            self.json_output(400, error="input")
            return
        except Exception as error:
            self.log_error("Local voice error: %s", type(error).__name__)
            self.json_output(500, error="voice")
            return
        self.json_output(400, error="route")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--prepare", action="store_true", help="Download missing models and verify they load.")
    args = parser.parse_args()
    runtime = VoiceRuntime(download=args.prepare)
    if args.prepare:
        print("Local Whisper and both Piper voices are ready.", flush=True)
        return
    with ThreadingHTTPServer(("127.0.0.1", PORT), Handler) as server:
        server.runtime = runtime
        print(f"Offline voice ready on http://127.0.0.1:{PORT}/", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
