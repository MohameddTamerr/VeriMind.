'use strict';

const voiceSettings = (() => {
  const el = id => document.getElementById(id);
  const browserRecognition = () => window.SpeechRecognition || window.webkitSpeechRecognition;
  const customRecognition = () => window.VeriMindSpeechAdapter;
  const synthesis = () => window.speechSynthesis;
  const hasAutomatic = () => typeof customRecognition()?.createRecognition === 'function';
  const preferred = {
    input: localStorage.getItem('vm-voice-input') || '',
    en: localStorage.getItem('vm-voice-en') || '',
    ar: localStorage.getItem('vm-voice-ar') || '',
    rate: Number(localStorage.getItem('vm-voice-rate') ?? 1),
    autoplay: localStorage.getItem('vm-voice-autoplay') === 'true',
    lip: localStorage.getItem('vm-voice-lip') !== 'false',
    reactions: localStorage.getItem('vm-voice-reactions') !== 'false',
  };
  if (!Number.isFinite(preferred.rate) || preferred.rate < 0.5 || preferred.rate > 2) preferred.rate = 1;

  function languageOf(locale) {
    return locale.toLowerCase().split('-')[0];
  }

  function voicesFor(language) {
    return (synthesis()?.getVoices() || []).filter(voice => languageOf(voice.lang) === language);
  }

  function outputVoice(language) {
    const available = voicesFor(language);
    const locale = language === 'ar' ? 'ar-EG' : 'en-US';
    return available.find(voice => voice.voiceURI === preferred[language]) ||
      available.find(voice => voice.lang.toLowerCase() === locale.toLowerCase()) ||
      available[0];
  }

  function capture() {
    const locale = preferred.input || (lang === 'ar' ? 'ar-EG' : 'en-US');
    if (locale === 'auto' && hasAutomatic()) {
      return { recognition: customRecognition().createRecognition({ language: 'auto' }), language: lang, auto: true };
    }
    const Recognition = browserRecognition();
    if (!Recognition) return null;
    const recognition = new Recognition();
    recognition.lang = locale === 'auto' ? (lang === 'ar' ? 'ar-EG' : 'en-US') : locale;
    return { recognition, language: languageOf(recognition.lang), auto: false };
  }

  function render() {
    const canRecognize = Boolean(browserRecognition() || hasAutomatic());
    const canSpeak = Boolean(synthesis());
    const automatic = preferred.input === 'auto' && hasAutomatic();
    el('speechRoleSettings').textContent = t(automatic ? 'detectLanguage' : browserRecognition() ? 'browserRecognition' : 'noVoiceService');
    el('synthesisRoleSettings').textContent = t(canSpeak ? 'systemVoice' : 'noVoiceService');
    el('recognitionStatus').textContent = t(automatic ? 'detectLanguage' : canRecognize ? 'recognitionNote' : 'noVoiceService');
    el('synthesisStatus').textContent = t(canSpeak ? 'voiceServiceNote' : 'noVoiceService');
    el('inputLocale').querySelector('[value=auto]').disabled = !hasAutomatic();
    el('voiceModeLocale').querySelector('[value=auto]').disabled = !hasAutomatic();
    el('autoSpeechNote').hidden = hasAutomatic();
    el('inputLocale').value = preferred.input === 'auto' && !hasAutomatic() ? '' : preferred.input;
    el('voiceModeLocale').value = el('inputLocale').value;

    for (const language of ['en', 'ar']) {
      const suffix = language === 'en' ? 'En' : 'Ar';
      const available = voicesFor(language);
      const selector = el('voice' + suffix);
      selector.replaceChildren(new Option(t(available.length ? 'systemVoice' : 'noLanguageVoice'), ''));
      for (const voice of available) {
        const isEgyptian = voice.lang.toLowerCase() === 'ar-eg';
        selector.add(new Option(voice.name + ' · ' + (isEgyptian ? t('egyptianArabic') : voice.lang), voice.voiceURI));
      }
      selector.value = available.some(voice => voice.voiceURI === preferred[language]) ? preferred[language] : '';
      selector.disabled = !available.length;
      el('preview' + suffix).disabled = !canSpeak || !available.length;
    }
    el('voiceRate').value = preferred.rate;
    el('voiceRate').disabled = !canSpeak;
    el('voiceRateValue').textContent = preferred.rate.toFixed(1) + '×';
    el('voiceAutoplay').checked = preferred.autoplay;
    el('voiceAutoplay').disabled = !canSpeak;
    el('chatAutoplay').checked = preferred.autoplay;
    el('chatAutoplay').disabled = !canSpeak;
    el('chatAutoplayControl').hidden = !canSpeak;
    el('voiceLip').checked = preferred.lip;
    el('voiceReactions').checked = preferred.reactions;
    el('assistant').classList.toggle('no-lip', !preferred.lip);
  }

  function set(key, value) {
    preferred[key] = value;
    localStorage.setItem('vm-voice-' + key, value);
    if (key === 'rate') {
      el('voiceRateValue').textContent = value.toFixed(1) + '×';
    } else {
      render();
      if (key === 'autoplay' && !value) stopSpeech();
      if (key === 'lip' || key === 'reactions') setState(state);
      if (key === 'reactions' && !value) robotPlay.reset();
    }
  }

  function init() {
    for (const [id, key] of [['inputLocale', 'input'], ['voiceEn', 'en'], ['voiceAr', 'ar']]) {
      el(id).onchange = event => set(key, event.target.value);
    }
    for (const [id, key] of [['voiceAutoplay', 'autoplay'], ['chatAutoplay', 'autoplay'], ['voiceLip', 'lip'], ['voiceReactions', 'reactions']]) {
      el(id).onchange = event => set(key, event.target.checked);
    }
    el('voiceRate').oninput = event => set('rate', event.target.valueAsNumber);
    el('previewEn').onclick = () => speak('Hello, this is how VeriMind sounds in English.', undefined, 'en', false);
    el('previewAr').onclick = () => speak('أهلًا، ده صوت فيري مايند بالعربي.', undefined, 'ar', false);
    synthesis()?.addEventListener('voiceschanged', render);
  }

  return {
    init, render, capture, outputVoice, languageOf, setInput: value => set('input', value),
    get rate() { return preferred.rate; },
    get autoplay() { return preferred.autoplay; },
    get reactions() { return preferred.reactions; },
  };
})();

const realtimeVoice = (() => {
  const gateway = 'http://127.0.0.1:8769';
  const model = 'qwen3.8-omni-flash-realtime';

  async function request(path, options = {}) {
    const response = await fetch(gateway + path, { cache: 'no-store', ...options });
    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      throw Object.assign(new Error('Realtime gateway request failed'), { code: data.error });
    }
    return response;
  }

  async function status() {
    return (await request('/status', { signal: AbortSignal.timeout(2500) })).json();
  }

  async function configure(workspace, key) {
    return (await request('/config', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ workspace, key }), signal: AbortSignal.timeout(4500),
    })).json();
  }

  function connect(callbacks) {
    const abort = new AbortController();
    let pc;
    let context;
    let mic;
    let channelForSession;
    let configured = false;
    let ready = false;
    let frame;
    let speaker;
    let volume;
    let answer;
    let generationFinished = false;
    let hearingUser = false;
    let lastAudio = 0;
    const openChannels = new Set();

    function close() {
      if (abort.signal.aborted) return;
      abort.abort();
      clearTimeout(timeout);
      cancelAnimationFrame(frame);
      for (const track of mic?.getTracks() || []) track.stop();
      for (const channel of openChannels) channel.close();
      pc?.close();
      context?.close().catch(() => {});
    }

    function fail(code) {
      if (abort.signal.aborted) return;
      close();
      callbacks.error(code);
    }

    function sample(time) {
      if (abort.signal.aborted) return;
      if (answer && speaker && !hearingUser) {
        const samples = speaker.samples;
        speaker.analyser.getByteTimeDomainData(samples);
        let sum = 0;
        for (const sample of samples) sum += ((sample - 128) / 128) ** 2;
        const level = Math.sqrt(sum / samples.length);
        if (level > .012) {
          lastAudio = time;
          callbacks.state('speaking');
        }
        callbacks.mouth(Math.min(1.85, .55 + level * 5.5));
        if (generationFinished && time - lastAudio > 550) {
          answer = undefined;
          callbacks.caption('');
          callbacks.state('listening');
        }
      }
      frame = requestAnimationFrame(sample);
    }

    function initialize() {
      if (configured || !channelForSession || channelForSession.readyState !== 'open' ||
          pc.connectionState !== 'connected' || abort.signal.aborted) return;
      configured = true;
      channelForSession.send(JSON.stringify({
        type: 'session.update',
        session: {
          modalities: ['text', 'audio'],
          audio: { output: { voice: 'Tina' } },
          instructions: 'You are VeriMind. Follow the language of each turn. Answer in Egyptian Arabic when the user speaks Arabic, and English when they speak English. Understand both languages within one utterance. Keep voice replies brief and conversational. Send fictional clinical triage requests to the Research path in the text chat; do not conduct triage in this voice session.',
          input_audio_transcription: { model: 'qwen3-asr-flash-realtime' },
          turn_detection: { type: 'semantic_vad_ec' },
        },
      }));
    }

    async function eventReceived(event, channel, sender) {
      switch (event.type) {
        case 'session.created':
          channelForSession = channel;
          initialize();
          break;
        case 'session.updated':
          if (!configured || ready) return;
          await sender.replaceTrack(mic.getAudioTracks()[0]);
          if (abort.signal.aborted) return;
          ready = true;
          clearTimeout(timeout);
          callbacks.state('listening');
          break;
        case 'input_audio_buffer.speech_started':
          hearingUser = true;
          if (volume) volume.gain.value = 0;
          answer = undefined;
          callbacks.caption('');
          callbacks.state('listening');
          break;
        case 'input_audio_buffer.speech_stopped':
          hearingUser = false;
          callbacks.state('thinking');
          break;
        case 'conversation.item.input_audio_transcription.delta':
          callbacks.draft((event.text || '') + (event.stash || ''));
          break;
        case 'conversation.item.input_audio_transcription.completed':
          callbacks.draft('');
          if (event.transcript?.trim()) callbacks.user(event.transcript);
          break;
        case 'response.created':
          if (hearingUser) return;
          answer = { id: event.response?.id, text: '' };
          generationFinished = false;
          lastAudio = performance.now();
          if (volume) volume.gain.value = 1;
          break;
        case 'response.audio_transcript.delta':
        case 'response.audio_transcript.done':
          if (!answer || event.response_id !== answer.id) return;
          answer.text = event.transcript ?? (answer.text + (event.delta || ''));
          callbacks.caption(answer.text);
          break;
        case 'response.done':
          if (!answer || event.response?.id !== answer.id) return;
          if (event.response.status === 'completed') {
            const outputText = event.response.output?.flatMap(item => item.content || [])
              .map(part => part.transcript || part.text || '').join(' ').trim();
            const text = (outputText || answer.text).trim();
            if (text) callbacks.reply(text);
          }
          generationFinished = true;
          lastAudio = performance.now();
          if (!speaker) {
            answer = undefined;
            callbacks.caption('');
            callbacks.state('listening');
          }
          break;
        case 'error':
          fail('provider');
          break;
      }
    }

    function bind(channel, sender) {
      openChannels.add(channel);
      channel.onopen = initialize;
      channel.onclose = () => { if (channel === channelForSession) fail('connection'); };
      channel.onmessage = ({ data }) => {
        if (abort.signal.aborted) return;
        let event;
        try { event = JSON.parse(data); } catch { return; }
        if (event && typeof event.type === 'string') {
          eventReceived(event, channel, sender).catch(() => fail('connection'));
        }
      };
    }

    function waitForIce() {
      if (pc.iceGatheringState === 'complete') return Promise.resolve();
      return new Promise((resolve, reject) => {
        function change() {
          if (pc.iceGatheringState !== 'complete') return;
          abort.signal.removeEventListener('abort', canceled);
          pc.removeEventListener('icegatheringstatechange', change);
          resolve();
        }
        function canceled() {
          pc.removeEventListener('icegatheringstatechange', change);
          reject(abort.signal.reason);
        }
        abort.signal.addEventListener('abort', canceled, { once: true });
        pc.addEventListener('icegatheringstatechange', change);
        change();
      });
    }

    async function start() {
      if (!navigator.mediaDevices?.getUserMedia || !window.RTCPeerConnection || !window.AudioContext) {
        fail('unsupported');
        return;
      }
      context = new AudioContext();
      await context.resume();
      const profile = await status();
      if (abort.signal.aborted) return;
      if (!profile.configured) {
        fail('unconfigured');
        return;
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      });
      if (abort.signal.aborted) {
        for (const track of stream.getTracks()) track.stop();
        return;
      }
      mic = stream;
      pc = new RTCPeerConnection({ iceServers: [] });
      const { sender } = pc.addTransceiver('audio', { direction: 'sendrecv' });
      pc.ondatachannel = ({ channel }) => bind(channel, sender);
      bind(pc.createDataChannel('oai-events'), sender);
      pc.onconnectionstatechange = () => {
        if (pc.connectionState === 'connected') initialize();
        else if (['failed', 'disconnected', 'closed'].includes(pc.connectionState)) fail('connection');
      };
      pc.ontrack = ({ track }) => {
        if (abort.signal.aborted || track.kind !== 'audio') return;
        const source = context.createMediaStreamSource(new MediaStream([track]));
        const analyser = context.createAnalyser();
        analyser.fftSize = 256;
        volume = context.createGain();
        volume.gain.value = answer && !hearingUser ? 1 : 0;
        source.connect(analyser);
        analyser.connect(volume);
        volume.connect(context.destination);
        speaker = { source, analyser, samples: new Uint8Array(analyser.fftSize) };
      };
      frame = requestAnimationFrame(sample);
      await pc.setLocalDescription(await pc.createOffer());
      await waitForIce();
      const response = await request('/sdp', {
        method: 'POST', headers: { 'Content-Type': 'application/sdp' },
        body: pc.localDescription.sdp, signal: abort.signal,
      });
      const sdp = (await response.text()).trim().replace(/\r?\n/g, '\r\n') + '\r\n';
      if (!abort.signal.aborted) await pc.setRemoteDescription({ type: 'answer', sdp });
    }
    const timeout = setTimeout(() => fail('connection'), 35000);
    return {
      close,
      start: () => start().catch(error => fail(error.code || (error.name === 'NotAllowedError' ? 'mic' : 'connection'))),
    };
  }

  return { model, status, configure, connect };
})();

const realtimeSettings = (() => {
  const form = document.getElementById('realtimeConfig');
  const workspace = document.getElementById('realtimeWorkspace');
  const key = document.getElementById('realtimeKey');
  const button = document.getElementById('saveRealtimeConfig');
  const output = document.getElementById('realtimeConfigStatus');
  let available = false;
  let busy = false;
  let message = 'realtimeChecking';
  let checkedAt = 0;

  function render() {
    output.textContent = t(message);
    button.disabled = busy || !available;
  }

  async function refresh() {
    if (busy || Date.now() - checkedAt < 2000) return;
    busy = true;
    message = 'realtimeChecking';
    render();
    try {
      const result = await realtimeVoice.status();
      available = true;
      message = result.configured ? 'realtimeConfigured' : 'realtimeNeedsConfig';
      if (result.configured && !workspace.value) workspace.value = result.workspace;
    } catch {
      available = false;
      message = 'realtimeGateway';
    } finally {
      busy = false;
      checkedAt = Date.now();
      render();
    }
  }

  form.onsubmit = async event => {
    event.preventDefault();
    if (busy || !available) return;
    busy = true;
    render();
    try {
      await realtimeVoice.configure(workspace.value.trim(), key.value);
      key.value = '';
      message = 'realtimeConfigured';
    } catch (error) {
      message = error.code === 'workspace' ? 'realtimeBadWorkspace' :
        error.code === 'key' ? 'realtimeBadKey' : 'realtimeFailed';
    } finally {
      busy = false;
      render();
    }
  };

  return { render, refresh };
})();

const localVoice = (() => {
  const endpoint = 'http://127.0.0.1:8770';
  const sampleRate = 16000;
  const chunkSize = 1024;
  const leadChunks = 5;
  const maxChunks = Math.floor(sampleRate * 25 / chunkSize);
  const worklet = `
    class VeriMindCapture extends AudioWorkletProcessor {
      constructor() { super(); this.buffer = new Float32Array(1024); this.used = 0; }
      process(inputs) {
        const block = inputs[0]?.[0];
        if (!block) return true;
        for (const value of block) {
          this.buffer[this.used++] = value;
          if (this.used === this.buffer.length) {
            this.port.postMessage(this.buffer, [this.buffer.buffer]);
            this.buffer = new Float32Array(1024);
            this.used = 0;
          }
        }
        return true;
      }
    }
    registerProcessor('verimind-capture', VeriMindCapture);
  `;

  function rms(samples) {
    let energy = 0;
    for (const value of samples) energy += value * value;
    return Math.sqrt(energy / samples.length);
  }

  function wave(chunks) {
    const output = new ArrayBuffer(44 + chunks.length * chunkSize * 2);
    const view = new DataView(output);
    for (const [offset, text] of [[0, 'RIFF'], [8, 'WAVEfmt '], [36, 'data']]) {
      for (let i = 0; i < text.length; i++) view.setUint8(offset + i, text.charCodeAt(i));
    }
    for (const [offset, value] of [[4, output.byteLength - 8], [16, 16], [24, sampleRate], [28, sampleRate * 2], [40, output.byteLength - 44]]) {
      view.setUint32(offset, value, true);
    }
    for (const [offset, value] of [[20, 1], [22, 1], [32, 2], [34, 16]]) view.setUint16(offset, value, true);
    let offset = 44;
    for (const chunk of chunks) {
      for (const value of chunk) {
        view.setInt16(offset, Math.round(Math.max(-1, Math.min(1, value)) * 32767), true);
        offset += 2;
      }
    }
    return output;
  }

  async function request(path, options) {
    const response = await fetch(endpoint + path, options);
    if (!response.ok) throw new Error('Local voice request failed');
    return response;
  }

  function connect(callbacks) {
    let closed = false;
    let context;
    let mic;
    let processor;
    let playback;
    let playbackAnalyser;
    let speechRequest;
    let transcription;
    let mouthFrame;
    let lead = [];
    let recording;
    let loud = 0;
    let quiet = 0;

    function stopAudio() {
      speechRequest?.abort();
      speechRequest = undefined;
      if (playback) {
        playback.onended = null;
        playback.stop();
        playback.disconnect();
        playback = undefined;
      }
      playbackAnalyser?.disconnect();
      playbackAnalyser = undefined;
      cancelAnimationFrame(mouthFrame);
    }

    function close() {
      if (closed) return;
      closed = true;
      transcription?.abort();
      stopAudio();
      processor?.disconnect();
      for (const track of mic?.getTracks() || []) track.stop();
      context?.close().catch(() => {});
    }

    async function transcribe(chunks) {
      const controller = new AbortController();
      transcription = controller;
      callbacks.transcribing();
      try {
        const response = await request('/transcribe', {
          method: 'POST', headers: { 'Content-Type': 'audio/wav' },
          body: wave(chunks), signal: controller.signal,
        });
        const turn = await response.json();
        if (closed || transcription !== controller) return;
        if (turn.text) callbacks.turn(turn.text, turn.language);
        else callbacks.listening();
      } catch {
        if (!closed && !controller.signal.aborted) callbacks.error('localVoiceFailed');
      } finally {
        if (transcription === controller) transcription = undefined;
      }
    }

    function capture(chunk) {
      const busy = Boolean(playback || speechRequest);
      const floor = busy ? .055 : .022;
      const isSpeech = rms(chunk) >= floor;
      if (!recording) {
        lead.push(chunk);
        if (lead.length > leadChunks) lead.shift();
        loud = isSpeech ? loud + 1 : 0;
        if (loud < (busy ? 5 : 3)) return;
        transcription?.abort();
        stopAudio();
        recording = lead.slice();
        quiet = 0;
        callbacks.speechStarted();
        return;
      }
      recording.push(chunk);
      quiet = isSpeech ? 0 : quiet + 1;
      if (quiet < 8 && recording.length < maxChunks) return;
      const completed = recording;
      recording = undefined;
      loud = 0;
      lead = [];
      if (completed.length >= 9) transcribe(completed);
      else callbacks.listening();
    }

    async function start() {
      if (!window.AudioContext || !window.AudioWorkletNode || !navigator.mediaDevices?.getUserMedia) {
        callbacks.error('voiceMissing');
        return;
      }
      context = new AudioContext({ sampleRate });
      await context.resume();
      try {
        await request('/status', { signal: AbortSignal.timeout(3000) });
      } catch {
        if (!closed) callbacks.error('localVoiceGateway');
        return;
      }
      if (closed) return;
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      });
      if (closed) {
        stream.getTracks().forEach(track => track.stop());
        return;
      }
      mic = stream;
      const url = URL.createObjectURL(new Blob([worklet], { type: 'text/javascript' }));
      try { await context.audioWorklet.addModule(url); }
      finally { URL.revokeObjectURL(url); }
      if (closed) return;
      processor = new AudioWorkletNode(context, 'verimind-capture', { channelCount: 1 });
      processor.port.onmessage = ({ data }) => { if (!closed) capture(data); };
      context.createMediaStreamSource(mic).connect(processor);
      const silent = context.createGain();
      silent.gain.value = 0;
      processor.connect(silent).connect(context.destination);
      callbacks.listening();
    }

    async function say(text, language) {
      stopAudio();
      if (context?.state === 'suspended') await context.resume().catch(() => {});
      const controller = new AbortController();
      speechRequest = controller;
      try {
        const response = await request('/speak', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text, language, rate: voiceSettings.rate }), signal: controller.signal,
        });
        const buffer = await context.decodeAudioData(await response.arrayBuffer());
        if (closed || speechRequest !== controller) return;
        const source = context.createBufferSource();
        source.buffer = buffer;
        const analyser = context.createAnalyser();
        analyser.fftSize = 256;
        const samples = new Float32Array(analyser.fftSize);
        source.connect(analyser).connect(context.destination);
        playback = source;
        playbackAnalyser = analyser;
        source.onended = () => {
          source.disconnect();
          analyser.disconnect();
          if (playback !== source) return;
          playback = undefined;
          playbackAnalyser = undefined;
          speechRequest = undefined;
          callbacks.listening();
        };
        const showMouth = () => {
          if (playback !== source) return;
          analyser.getFloatTimeDomainData(samples);
          callbacks.mouth(Math.min(1.85, .55 + rms(samples) * 6));
          mouthFrame = requestAnimationFrame(showMouth);
        };
        callbacks.speaking(text);
        source.start();
        showMouth();
      } catch {
        if (!closed && !controller.signal.aborted) callbacks.error('playbackError');
      }
    }

    return {
      start: () => start().catch(error => {
        if (!closed) callbacks.error(error.name === 'NotAllowedError' ? 'voiceError' : 'localVoiceFailed');
      }),
      close, say,
    };
  }

  return { connect };
})();
