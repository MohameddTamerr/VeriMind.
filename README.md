# VeriMind UI

Standalone frontend implementation of the supplied light/dark mockup. No installation or model required.

## Run
Open index.html for the preview, or start the local server for microphone, Ollama, and optional external API access.

```sh
python server.py
```
Open http://127.0.0.1:8000. Chrome or Edge is recommended for browser speech recognition. Recognition availability, network usage, Arabic voice quality and permissions vary by platform. Use fictional cases only.

## Connect an external conversation model

Start VeriMind with `python server.py` and open [Model Hub](http://127.0.0.1:8000/#model-hub). In **External API**, enter your provider’s API base URL, API key, and exact model ID, then choose **Save & use model**. Use an OpenAI-compatible provider that exposes `POST /chat/completions` with a Bearer key. The key is held in the local server’s memory and must be entered again after the server stops. To switch back, choose an Ollama model from **Conversation Model**.

To preconfigure the provider when launching VeriMind, you can instead set the environment variables in PowerShell 7.

```powershell
$env:VERIMIND_API_BASE_URL = Read-Host 'Provider base URL (including /v1 if required)'
$env:VERIMIND_API_KEY = Read-Host -MaskInput 'Provider API key'
python server.py
```

You can set `VERIMIND_API_MODEL` before starting the server to prefill the model ID. If port 8000 is busy, stop the older server or use `python server.py --port 8001` and open that port.

When an external model is active, typed messages and microphone transcripts in Conversation mode go to the configured provider. Speech recognition and playback use the selected voice settings. Research and XAI keep their existing adapter. The API key stays in the server process.

## Model Hub

1. Start the [Ollama desktop app](https://ollama.com/download) on the same computer.
2. Open **Model Hub → Installed** to see local models, or use **Discover** and the custom model form to download an Ollama tag such as `qwen3.5:4b`. Progress, bytes remaining, and transfer speed refer to the current layer reported by Ollama.
3. Assign a **Conversation Model** for general Assistant replies. Use **Research Model → Official adapter** for configured triage and XAI, or select a local model there for fictional case previews. One chat routes messages locally. Label a patient case as fictional to use the research model. If the app sees clinical wording without a clear fictional label, it asks which route to use before calling a model. Local previews use fictional cases and have no official XAI experiments.
4. Open **Voice** to choose available browser voices, input language, playback speed, and character animation. **Runtime** displays the Ollama version and the memory figures that Ollama reports for loaded models.

Qwen 3.5 and Gemma 3 are multilingual text model options for Arabic and English. The browser still handles both speech recognition and speech synthesis. For a future offline voice integration, [Whisper](https://github.com/openai/whisper) can transcribe both languages and [Piper](https://huggingface.co/rhasspy/piper-voices) provides separate Arabic and English voices.

Automatic voice language detection becomes available when a multilingual speech provider supplies `window.VeriMindSpeechAdapter.createRecognition({ language: 'auto' })` before the app initializes. Its recognizer uses the browser SpeechRecognition lifecycle (`start`, `stop`, `abort`, and result/error/end callbacks). Include an optional BCP 47 `language` on result events to select the reply language. Mixed-language text is passed through as received from the provider.

### Qwen Realtime

Keep the app running at `http://127.0.0.1:8000` and run `python realtime_server.py` in a second terminal. In **Model Hub → Voice → Qwen Realtime**, enter a Singapore Alibaba Cloud Model Studio workspace ID and its API key. The local gateway keeps the key in memory until it stops.

In **Assistant → Voice Mode**, choose **Qwen Realtime → Resume voice**. This opens a bidirectional WebRTC session with `qwen3.8-omni-flash-realtime`. Microphone audio goes to Alibaba Cloud while the session is open. Qwen handles Arabic and English audio, and speech detection mutes the current reply when you start talking. The captions are added to the chat when available. Qwen voice uses its own conversation session, while research and regular text replies keep their configured models. The browser engine remains available and has a separate English/Egyptian Arabic input selector.

### Free offline voice

The **Local voice (free)** engine uses Faster Whisper base for automatic speech recognition, the installed `qwen2.5:3b` Ollama model for replies, and local Piper English and Arabic voices for playback. It starts processing after a short pause, and new speech can stop the current audio reply. The Arabic voice is Jordanian. Recognition of mixed Arabic and English in a single phrase can vary.

```powershell
python -m pip install faster-whisper piper-tts
python local_voice_server.py --prepare
python local_voice_server.py
```

The prepare command downloads the model files once. The following launches use the cached models offline. Keep Ollama running with `qwen2.5:3b` installed, and open Voice Mode from the app on port 8000. Local voice never falls back to an external text or voice provider.

## Features
- Light/dark mode; Arabic/English interface with RTL.
- Character from the reference artwork, with animated vector face, blinking, floating and speaking states (not a real 3D model or phoneme-level lip sync).
- Type input, browser microphone transcription where supported, browser voice playback for the demo acknowledgment and connected responses.
- **Voice Mode** hides the chat and enlarges the robot. It listens for one turn at a time and resumes listening after each spoken model reply. **Pause voice** stops the mic and playback. **Back to chat** (or Escape) restores the same transcript. Voice Mode uses the configured speech input and output, independently of the chat Auto-read preference.
- Research Lab: manual previews for three triage categories.
- Why shows the selected model's rationale. What if and Challenge me use the separately configured research adapter.

## Future backend connection
In app.js replace `window.VeriMindAdapter` or define it before app.js loads. Contract:

- `classify({text, language})` -> `{level: 'nonurgent' | 'urgent' | 'emergent', reason: string, spokenText?: string}` (or null if disconnected)
- `experiment({cue, modification, original, language})` -> JSON result (or null)

Use a fetch call to the future FastAPI API. Preserve the original Qwen reason, distinguish translations, and validate all backend results. The UI is a research prototype, not a medical system.

No frontend dependencies are needed. HTML/CSS/JavaScript was selected to make the UI directly runnable and easily portable to React later.
# VeriMind-
