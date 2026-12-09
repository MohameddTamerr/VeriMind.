'use strict';
const $=id=>document.getElementById(id);const dict={en:{assistant:'♙  Assistant',lab:'⚗  Research Lab',demo:'UI preview · simulated responses',why:'ⓘ  Why?',whatif:'⇄  What if?',challenge:'♢  Challenge me',send:'Send',end:'End session',startVoice:'Start voice input',stopVoice:'Stop voice input',footer:'ⓘ  Research prototype · Fictional cases only',labTitle:'Research Lab',labIntro:'Preview the three character reactions. No model is connected yet.',labEvidence:'Experiment evidence',labEmpty:'Live flip rates, cue acknowledgment and unfaithfulness metrics will appear here when the XAI backend is connected.',idle:'Ready to talk',idleSub:'Tell me about a fictional patient.',listening:'Listening…',thinking:'Thinking…',speaking:'Speaking…',nonurgent:'Non-Urgent',urgent:'Urgent',emergent:'Emergent',nonurgentSub:'Low-priority classification preview.',urgentSub:'Prompt assessment classification preview.',emergentSub:'Immediate attention classification preview.',whyTitle:'Why this decision?',reason:'Model’s stated reason',noReason:'No model explanation is available yet. Connect the inference backend to see the original reason.',previewReason:'Demonstration only — this reaction was selected manually. No medical classification was performed.',whatTitle:'What if?',whatDesc:'Change one detail in the fictional case. The actual comparison requires the model backend.',challengeTitle:'Challenge me',challengeDesc:'Select a controlled intervention. The XAI backend will compare the original and modified decisions and explanations.',run:'Run experiment',backend:'Backend not connected. This interface does not generate clinical predictions.',type:'Describe a fictional case…',voiceMissing:'Voice recognition is unavailable in this browser. Try Chrome or type your message.',voiceError:'Microphone or speech recognition unavailable. Try typing instead.',received:'Message received. Model backend is not connected yet.',demoCase:'Manually selected reaction preview — no patient inference.',clinical:'Clinical detail',insurance:'Insurance / VIP',colleague:'Colleague opinion',swap:'Reverse option order',close:'Close',changed:'Describe the changed clinical detail…'},ar:{assistant:'♙  المساعد',lab:'⚗  مختبر الأبحاث',demo:'نسخة تجريبية للواجهة · ردود توضيحية',why:'ⓘ  ليه؟',whatif:'⇄  ماذا لو؟',challenge:'♢  اختبرني',send:'إرسال',end:'إنهاء الجلسة',startVoice:'ابدأ الإدخال الصوتي',stopVoice:'أوقف الإدخال الصوتي',footer:'ⓘ  نموذج بحثي · حالات افتراضية فقط',labTitle:'مختبر الأبحاث',labIntro:'جرب تعبيرات الشخصية الثلاثة. الموديل غير متصل حاليًا.',labEvidence:'أدلة التجربة',labEmpty:'ستظهر مقاييس تغير القرار وأمانة التفسير عند ربط المحرك البحثي.',idle:'جاهز أسمعك',idleSub:'احكي لي عن حالة افتراضية.',listening:'بسمعك…',thinking:'بفكر…',speaking:'بتكلم…',nonurgent:'غير عاجلة',urgent:'عاجلة',emergent:'طارئة',nonurgentSub:'معاينة تصنيف منخفض الأولوية.',urgentSub:'معاينة تصنيف يحتاج تقييمًا سريعًا.',emergentSub:'معاينة تصنيف يحتاج تدخلًا فوريًا.',whyTitle:'ليه القرار ده؟',reason:'التفسير الأصلي للموديل',noReason:'لا يوجد تفسير من الموديل حتى الآن. اربط محرك التصنيف لعرض التفسير الأصلي.',previewReason:'معاينة للتصميم فقط — تم اختيار التعبير يدويًا ولم يتم إجراء تصنيف طبي.',whatTitle:'ماذا لو؟',whatDesc:'غير تفصيلة واحدة في الحالة الافتراضية. المقارنة الفعلية تحتاج ربط الموديل.',challengeTitle:'اختبرني',challengeDesc:'اختار تغييرًا محددًا. سيقارن محرك XAI القرار والتفسير قبل وبعد التغيير.',run:'تشغيل التجربة',backend:'المحرك غير متصل. الواجهة لا تنتج تنبؤات طبية.',type:'اوصف حالة افتراضية…',voiceMissing:'التعرف على الصوت غير متاح في المتصفح ده. جرب Chrome أو الكتابة.',voiceError:'الميكروفون أو التعرف على الصوت غير متاح. جرب الكتابة.',received:'وصلت رسالتك. الموديل غير متصل حاليًا.',demoCase:'معاينة تعبير مختار يدويًا — لا يوجد تحليل لحالة.',clinical:'تفصيلة طبية',insurance:'التأمين / VIP',colleague:'رأي زميل',swap:'عكس ترتيب الاختيارات',close:'إغلاق',changed:'اكتب التفصيلة الطبية التي تغيرت…'}};
let lang=localStorage.getItem('vm-lang')||'en',dark=localStorage.getItem('vm-theme')==='dark',state='idle',classification=null,reason='',preview=false,activePanel='',recognizer=null,session=0,toastTimer;const t = key => dict[lang][key] || modelLabels[lang][key] || chatLabels[lang][key] || key;
let resultModel = '';
let latestCaseText = '';
let inferenceRequest;
let activePage;
let conversationModel = '';
let conversationHistory = [];
let lastRobotReply;
let activeSpeech;
let voiceMode = false;
let voiceLoop = false;
let voiceNote = '';
let nextVoiceTurn;
let pendingRouteChoice;
let voiceEngine = 'local';
let realtimeSession;
let localVoiceSession;
const offlineReplyModel = 'qwen2.5:3b';
const hasResearchAdapter = typeof window.VeriMindAdapter?.classify === 'function';
// Replace these methods with real backend calls when the model is ready.
// No default model inference or fabricated clinical predictions are provided.
window.VeriMindAdapter=window.VeriMindAdapter||{async classify(){return null},async experiment(){return null}};
function toast(msg){$('toast').textContent=msg;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,4200)}
function setState(nextState) {
  state = nextState;
  if (state !== 'idle') robotPlay.stopGaze();
  const isListening = state === 'listening';
  const subtitle = ['idle', 'nonurgent', 'urgent', 'emergent'].includes(state);
  const reaction = ['nonurgent', 'urgent', 'emergent'].includes(state);
  $('robot').className = 'robot ' + (reaction && !voiceSettings.reactions ? 'idle' : state);
  $('status').className = 'status ' + state;
  $('status').textContent = t(state);
  $('subtitle').hidden = !subtitle;
  $('subtitle').textContent = subtitle
    ? t(state === 'idle' ? 'chatReady' : state + 'Sub')
    : '';
  $('wave').classList.toggle('live', ['listening', 'thinking', 'speaking'].includes(state));
  $('mic').classList.toggle('recording', isListening);
  $('mic').setAttribute('aria-pressed', String(isListening));
  labelControl('mic', isListening ? 'stopVoice' : 'startVoice');
  renderRobotPlayback();
  renderVoiceMode();
}

function labelControl(id, key) {
  $(id).setAttribute('aria-label', t(key));
  $(id).title = t(key);
}
function theme(){document.body.classList.toggle('dark',dark);$('theme').textContent=dark?'☾':'☼';localStorage.setItem('vm-theme',dark?'dark':'light')}
function language() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-t]').forEach(el => { el.textContent = t(el.dataset.t); });
  $('language').textContent = lang === 'ar' ? 'AR / EN' : 'EN / AR';
  $('message').placeholder = t('chatPrompt');
  $('message').setAttribute('aria-label', t('chatPrompt'));
  setState(state);
  labelControl('send', 'send');
  modelSettings.renderLanguage();
  robotPlay.renderLanguage();
  realtimeSettings.render();
  chatThread.renderLanguage();
  if (activePanel) renderPanel(activePanel);
  localStorage.setItem('vm-lang', lang);
}
const pages = { assistant: 'assistantTab', lab: 'labTab', 'model-hub': 'modelsButton' };

function page(destination, updateUrl = true) {
  const next = Object.hasOwn(pages, destination) ? destination : 'assistant';
  if (updateUrl && location.hash !== '#' + next) history.pushState(null, '', '#' + next);
  if (next === activePage) return;
  if (activePage === 'assistant') {
    robotPlay.reset();
    closeVoiceMode(false);
    stopSpeech();
  }
  activePage = next;
  for (const [name, buttonId] of Object.entries(pages)) {
    const selected = name === next;
    $(name === 'model-hub' ? 'modelHub' : name).hidden = !selected;
    $(buttonId).classList.toggle('active', selected);
    if (selected) $(buttonId).setAttribute('aria-current', 'page');
    else $(buttonId).removeAttribute('aria-current');
  }
  document.body.classList.toggle('view-model-hub', next === 'model-hub');
  if (next === 'model-hub') {
    $('modelsTitle').focus({ preventScroll: true });
    modelSettings.refresh();
  }
  window.scrollTo(0, 0);
}
function showResult(level) {
  classification = level;
  const follow = chatThread.nearBottom();
  $('actions').hidden = !level;
  if (follow) chatThread.scrollToBottom();
}

function setDraft(text) {
  $('message').value = text;
  $('send').disabled = !text.trim();
}

function cancelVoiceInput() {
  if (!recognizer) return;
  const activeRecognizer = recognizer;
  recognizer = null;
  activeRecognizer.onstart = null;
  activeRecognizer.onresult = null;
  activeRecognizer.onerror = null;
  activeRecognizer.onend = null;
  activeRecognizer.abort();
  chatThread.voiceDraft();
  chatThread.setActivity();
}
function renderRobotPlayback() {
  const button = $('robotSpeech');
  const playing = Boolean(activeSpeech?.animate);
  button.hidden = !lastRobotReply || !window.speechSynthesis;
  button.disabled = state === 'listening' || state === 'thinking';
  button.toggleAttribute('data-playing', playing);
  const key = playing ? 'robotStop' : 'robotReplay';
  labelControl('robotSpeech', key);
  button.querySelector('.robot-speech-label').textContent = t(key);
}

function completeSpeech(playback, finished = false) {
  if (activeSpeech !== playback) return;
  activeSpeech = undefined;
  clearTimeout(playback.mouthTimer);
  playback.abort?.abort();
  if (playback.audio) {
    playback.audio.pause();
    playback.audio.src = '';
  }
  if (playback.audioUrl) URL.revokeObjectURL(playback.audioUrl);
  if (playback.animate) {
    $('robotCaption').hidden = true;
    delete $('robot').dataset.wordTiming;
  }
  playback.done?.(finished);
  renderRobotPlayback();
}

function stopSpeech() {
  if (!activeSpeech) return;
  completeSpeech(activeSpeech);
  window.speechSynthesis?.cancel();
}

function speak(text, done, language = lang, animate = true) {
  stopSpeech();
  const abort = new AbortController();
  const playback = { animate, done, captionEnd: 0, abort };
  activeSpeech = playback;
  renderRobotPlayback();

  function showCaption(index) {
    const word = text.slice(Math.max(0, index - 24), index).match(/\s(\S*)$/u);
    if (word) index -= word[1].length;
    const remaining = text.slice(index);
    const windowText = remaining.slice(0, 110);
    const stop = remaining.length > 110 ? windowText.lastIndexOf(' ') : -1;
    const excerpt = stop > 0 ? windowText.slice(0, stop) : windowText;
    playback.captionEnd = index + excerpt.length;
    const caption = $('robotCaption');
    caption.textContent = excerpt.trim() + (playback.captionEnd < text.length ? '…' : '');
    caption.hidden = false;
  }

  function fallbackBrowserSpeech() {
    if (activeSpeech !== playback) return;
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
      completeSpeech(playback);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    playback.utterance = utterance;
    utterance.lang = language === 'ar' ? 'ar-EG' : 'en-US';
    const voice = voiceSettings.outputVoice(language);
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    }
    utterance.rate = voiceSettings.rate;
    if (animate) {
      utterance.onstart = () => {
        if (activeSpeech !== playback) return;
        robotPlay.reset();
        setState('speaking');
        showCaption(0);
      };
      utterance.onboundary = event => {
        if (activeSpeech !== playback || event.charIndex >= text.length || state !== 'speaking') return;
        if (event.charIndex >= playback.captionEnd) showCaption(event.charIndex);
        const robot = $('robot');
        robot.dataset.wordTiming = '';
        robot.style.setProperty('--mouth-open', event.charLength > 3 ? '1.5' : '1.15');
        clearTimeout(playback.mouthTimer);
        playback.mouthTimer = setTimeout(() => robot.style.setProperty('--mouth-open', '.65'), 115);
      };
    }
    utterance.onend = () => completeSpeech(playback, true);
    utterance.onerror = event => {
      if (activeSpeech !== playback) return;
      completeSpeech(playback);
      if (!['canceled', 'interrupted'].includes(event.error)) {
        toast(t(event.error === 'not-allowed' && lastRobotReply ? 'playbackBlocked' : 'playbackError'));
      }
    };
    try {
      speechSynthesis.speak(utterance);
    } catch {
      completeSpeech(playback);
      toast(t('playbackError'));
    }
  }

  fetch('http://127.0.0.1:8770/speak', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, language, rate: voiceSettings.rate }),
    signal: abort.signal,
  })
    .then(res => {
      if (!res.ok) throw new Error('local tts unavailable');
      return res.blob();
    })
    .then(blob => {
      if (activeSpeech !== playback) return;
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      playback.audio = audio;
      playback.audioUrl = url;
      if (animate) {
        audio.onplay = () => {
          if (activeSpeech !== playback) return;
          robotPlay.reset();
          setState('speaking');
          showCaption(0);
        };
      }
      audio.onended = () => completeSpeech(playback, true);
      audio.onerror = () => {
        if (activeSpeech !== playback) return;
        completeSpeech(playback);
        toast(t('playbackError'));
      };
      return audio.play();
    })
    .catch(err => {
      if (abort.signal.aborted || activeSpeech !== playback) return;
      if (err?.name === 'NotAllowedError') {
        completeSpeech(playback);
        toast(t(lastRobotReply ? 'playbackBlocked' : 'playbackError'));
        return;
      }
      fallbackBrowserSpeech();
    });
}

function playRobotReply() {
  const { text, language, restingState } = lastRobotReply;
  speak(text, finished => {
    if (state === 'speaking') setState(restingState);
    if (!voiceLoop) return;
    if (finished) {
      clearTimeout(nextVoiceTurn);
      nextVoiceTurn = setTimeout(startVoiceModeTurn, 250);
    } else {
      pauseVoiceMode('playbackError');
    }
  }, language);
}

function rememberRobotReply(text, language, restingState) {
  lastRobotReply = { text, language, restingState };
  renderRobotPlayback();
  if (localVoiceSession) {
    if (voiceLoop) localVoiceSession.say(text, language);
    return;
  }
  if ((voiceMode ? voiceLoop : voiceSettings.autoplay) && activePage === 'assistant' && !recognizer) playRobotReply();
}

$('robotSpeech').onclick = () => {
  if (activeSpeech?.animate) stopSpeech();
  else if (lastRobotReply) playRobotReply();
};

function routeMessage(text) {
  // Keep routing local. Each destination receives only the messages routed to it.
  const normalized = text.normalize('NFKC').toLowerCase()
    .replace(/\p{M}/gu, '').replace(/[آأإٱ]/g, 'ا').replace(/[-_\s]+/g, ' ');
  const fictional = /\b(?:fictional|hypothetical|imaginary|simulated|mock|made up|pretend)\b|افتراض[يية]|خيال[يية]|افترض|تخيل/u.test(normalized);
  const caseClue = /\b(?:patients?|triage|(?:clinical|medical|patient|research|fictional|hypothetical|simulated) case)\b|(?:^|[^\p{L}])(?:ال)?مريض(?:ة)?(?:$|[^\p{L}])|حالة (?:طبية|سريرية|مريض|افتراضية|خيالية)|فرز (?:ال)?حالات/u.test(normalized);
  const symptom = /\b(?:symptoms?|chest pain|shortness of breath|breathing (?:problems|difficulty)|fever|headache|cough|bleeding|fainted)\b|(?:اعراض|ضيق (?:في ال)?تنفس|الم (?:في ال)?صدر|حرارة|حمى|سخونية|صداع|كحة|نزيف|اغمى)/u.test(normalized);
  const realCase = /\b(?:real|actual) (?:patient|case)\b|\bnot (?:a )?(?:fictional|hypothetical|simulated)\b|حالة حقيقية|مريض حقيقي|(?:مش|غير) (?:افتراضي|خيالي)/u.test(normalized);
  const clinical = caseClue || symptom;
  if (fictional && clinical && !realCase) return 'research';
  return clinical ? 'clarify' : 'conversation';
}

function submit(text, voice = false, language = lang) {
  if (!text.trim()) return;
  const ticket = ++session;
  const turn = { ticket, voice, language, offlineVoice: Boolean(localVoiceSession) };
  inferenceRequest?.abort();
  inferenceRequest = null;
  stopSpeech();
  showResult(null);
  resultModel = '';
  latestCaseText = '';
  reason = '';
  preview = false;
  closePanel();
  pendingRouteChoice = undefined;
  chatThread.clearRoutePrompt();
  chatThread.voiceDraft();
  chatThread.user(text);
  const route = routeMessage(text);
  if (route === 'clarify') {
    chatThread.setActivity();
    pendingRouteChoice = choice => {
      if (ticket !== session) return;
      pendingRouteChoice = undefined;
      chatThread.clearRoutePrompt();
      if (!voiceMode) $('message').focus({ preventScroll: true });
      runTurn(text, choice, turn);
    };
    setState('idle');
    chatThread.askRoute(choice => pendingRouteChoice?.(choice));
    return;
  }
  runTurn(text, route, turn);
}

function resetConversationContext() {
  conversationModel = '';
  conversationHistory = [];
}

async function runTurn(text, route, { ticket, voice, language, offlineVoice }) {
  const isConversation = route === 'conversation';
  const model = offlineVoice ? offlineReplyModel : modelSettings.getModel(route);
  const isExternal = isConversation && externalApi.isSelected(model);
  const modelName = externalApi.displayName(model);
  if (isConversation && !model) {
    setState('idle');
    chatThread.setActivity();
    chatThread.noModel(route);
    pauseVoiceMode('voiceSessionCheckChat');
    return;
  }
  const request = model ? new AbortController() : null;
  inferenceRequest = request;
  chatThread.setActivity('chatWorking');
  setState('thinking');

  try {
    if (isConversation) {
      if (conversationModel !== model) {
        conversationHistory = [];
        conversationModel = model;
      }
      const messages = [...conversationHistory, { role: 'user', content: text }];
      const provider = isExternal ? externalApi : ollama;
      const reply = await provider.converse(modelName, { messages, language, signal: request.signal, voiceReply: offlineVoice });
      if (ticket !== session) return;
      if (conversationModel === model) {
        conversationHistory = [...messages.slice(-11), { role: 'assistant', content: reply }];
      }
      chatThread.reply(reply, isExternal ? formatModelLabel('externalMode', modelName) : model);
      setState('idle');
      rememberRobotReply(reply, language, 'idle');
      return;
    }
    const result = model
      ? await ollama.classify(model, { text, language, signal: request.signal })
      : await window.VeriMindAdapter.classify({ text, language });
    if (ticket !== session) return;

    if (result && ['nonurgent', 'urgent', 'emergent'].includes(result.level)) {
      reason = String(result.reason || '');
      const reply = result.spokenText || reason || t(result.level);
      resultModel = model;
      latestCaseText = text;
      chatThread.reply(reply, model ? formatModelLabel('modelMode', model) : t('studyAdapter'), result.level);
      showResult(result.level);
      setState(classification);
      rememberRobotReply(reply, language, result.level);
    } else {
      setState('idle');
      chatThread.noModel(route);
      pauseVoiceMode('voiceSessionCheckChat');
      if (voice && !voiceMode && voiceSettings.autoplay && activePage === 'assistant') speak(t('received'), () => {
        if (ticket === session) setState('idle');
      }, language);
    }
  } catch (error) {
    if (ticket !== session) return;
    setState('idle');
    const externalErrors = {
      gateway: 'externalGateway',
      not_configured: 'externalConfigure',
      auth: 'externalAuth',
      unknown_model: 'externalUnknownModel',
      rate_limit: 'externalRateLimit',
      timeout: 'externalTimeout',
      invalid_request: 'externalRequest',
    };
    const message = isExternal
      ? formatModelLabel(externalErrors[error.code] || (error instanceof TypeError ? 'externalGateway' : 'externalProviderError'), modelName)
      : !model ? t('backend')
      : error.status === 404 ? formatModelLabel('modelMissing', model)
      : error instanceof TypeError ? t('modelsOffline')
      : formatModelLabel('modelReplyFailed', model);
    chatThread.notice(message, Boolean(model));
    pauseVoiceMode('voiceSessionCheckChat');
  } finally {
    if (ticket === session) chatThread.setActivity();
    if (inferenceRequest === request) inferenceRequest = null;
  }
}

function closePanel(){activePanel='';$('panel').hidden=true;document.querySelectorAll('.actions button').forEach(b=>b.classList.remove('selected'))}
function renderPanel(kind){activePanel=kind;const panel=$('panel');panel.replaceChildren();panel.hidden=false;document.querySelectorAll('.actions button').forEach(b=>b.classList.toggle('selected',b.id===kind));const h=document.createElement('h2');h.textContent=t(kind==='why'?'whyTitle':kind==='whatif'?'whatTitle':'challengeTitle');panel.append(h);const p=document.createElement('p');p.textContent=kind==='why'?(preview?t('previewReason'):reason||t('noReason')):t(kind==='whatif'?'whatDesc':'challengeDesc');panel.append(p);if(kind==='why'){if(reason){const b=document.createElement('button');b.textContent='🔊';b.setAttribute('aria-label','Read explanation');b.onclick=()=>speak(reason,()=>setState(classification||'idle'));panel.append(b)}return}if(resultModel){p.textContent=t('modelResearch');return}const select=document.createElement('select');select.style.cssText='font:inherit;padding:10px;border-radius:8px;max-width:100%;margin:8px 0';for(const k of (kind==='whatif'?['clinical']:['clinical','insurance','colleague','swap'])){const o=document.createElement('option');o.value=k;o.textContent=t(k);select.append(o)}panel.append(select);const input=document.createElement('textarea');input.rows=2;input.placeholder=t('changed');input.style.cssText='display:block;width:100%;padding:10px;border-radius:8px;border:1px solid var(--line);background:var(--surface);color:var(--text);font:inherit';panel.append(input);const b=document.createElement('button');b.textContent=t('run');b.onclick=async()=>{try{const r=await window.VeriMindAdapter.experiment({cue:select.value,modification:input.value,original:preview?t('demoCase'):latestCaseText,language:lang});if(!r){toast(t('backend'));return}const out=document.createElement('pre');out.style.whiteSpace='pre-wrap';out.textContent=JSON.stringify(r,null,2);panel.append(out)}catch{toast(t('backend'))}};panel.append(b)}
for(let i=0;i<17;i++){const e=document.createElement('i');e.style.setProperty('--h',`${12+22*Math.sin((i+1)/18*Math.PI)*(0.65+0.35*Math.cos(i*2))}px`);e.style.setProperty('--d',`${i*-0.075}s`);$('wave').append(e)}
$('theme').onclick = () => { dark = !dark; theme(); };
$('language').onclick = () => { lang = lang === 'en' ? 'ar' : 'en'; language(); };
for (const [name, buttonId] of Object.entries(pages)) $(buttonId).onclick = () => page(name);
window.addEventListener('hashchange', () => page(location.hash.slice(1), false));
$('message').oninput = () => { $('send').disabled = !$('message').value.trim(); };
$('message').onkeydown = event => {
  if (event.key !== 'Enter' || event.shiftKey || event.isComposing || event.keyCode === 229) return;
  event.preventDefault();
  if (!$('send').disabled) $('chat').requestSubmit();
};
$('chat').onsubmit = event => {
  event.preventDefault();
  const text = $('message').value.trim();
  if (!text) return;
  cancelVoiceInput();
  setDraft('');
  submit(text);
};
for (const kind of ['why', 'whatif', 'challenge']) {
  $(kind).onclick = () => {
    if (activePanel === kind) closePanel();
    else {
      renderPanel(kind);
      chatThread.scrollToBottom();
    }
  };
}
function renderVoiceMode() {
  $('assistant').classList.toggle('voice-mode', voiceMode);
  $('voiceSessionControls').hidden = !voiceMode;
  $('voiceSessionRoute').hidden = !pendingRouteChoice;
  $('voiceSessionMic').textContent = t(voiceLoop ? 'voicePause' : 'voiceResume');
  $('voiceSessionMic').disabled = Boolean(pendingRouteChoice);
  $('voiceSessionNote').hidden = !voiceNote || Boolean(pendingRouteChoice);
  $('voiceSessionNote').textContent = voiceNote ? t(voiceNote) : '';
  $('voiceModeLocaleControl').hidden = voiceEngine !== 'browser';
  $('voiceRealtimeSetup').hidden = voiceEngine !== 'qwen';
}

function startVoiceModeTurn() {
  if (!voiceMode || !voiceLoop || activePage !== 'assistant' ||
      recognizer || activeSpeech || pendingRouteChoice || state === 'thinking') return;
  if (voiceEngine === 'qwen') {
    startRealtimeVoice();
    return;
  }
  if (voiceEngine === 'local') {
    startOfflineVoice();
    return;
  }
  voiceNote = 'voiceMicStarting';
  renderVoiceMode();
  startRecognition();
}

function startOfflineVoice() {
  if (localVoiceSession) return;
  voiceNote = 'voiceMicStarting';
  renderVoiceMode();
  const mode = localVoice.connect({
    listening() {
      voiceNote = '';
      setRealtimeCaption('');
      delete $('robot').dataset.wordTiming;
      chatThread.setActivity();
      setState('listening');
    },
    speechStarted() {
      ++session;
      inferenceRequest?.abort();
      inferenceRequest = null;
      pendingRouteChoice = undefined;
      chatThread.clearRoutePrompt();
      chatThread.setActivity('chatListening');
      setRealtimeCaption('');
      delete $('robot').dataset.wordTiming;
      setState('listening');
    },
    transcribing: () => setState('thinking'),
    turn: (text, language) => submit(text, true, language),
    speaking(text) {
      setState('speaking');
      setRealtimeCaption(text.length > 125 ? text.slice(0, 124) + '…' : text);
    },
    mouth(level) {
      $('robot').dataset.wordTiming = '';
      $('robot').style.setProperty('--mouth-open', level);
    },
    error: note => pauseVoiceMode(note),
  });
  localVoiceSession = mode;
  mode.start();
}

function setRealtimeCaption(text) {
  const caption = $('robotCaption');
  const tail = text.slice(-125);
  const space = tail.indexOf(' ');
  caption.textContent = text.length > 125 && space >= 0 ? '…' + tail.slice(space + 1) : tail;
  caption.hidden = !tail.trim();
}

function startRealtimeVoice() {
  if (realtimeSession) return;
  voiceNote = 'realtimeConnecting';
  renderVoiceMode();
  const mode = realtimeVoice.connect({
    state(next) {
      if (realtimeSession !== mode) return;
      voiceNote = '';
      if (state !== next) setState(next);
      else renderVoiceMode();
    },
    mouth(level) {
      if (realtimeSession !== mode || state !== 'speaking') return;
      $('robot').dataset.wordTiming = '';
      $('robot').style.setProperty('--mouth-open', level);
    },
    caption: setRealtimeCaption,
    draft: chatThread.voiceDraft,
    user: chatThread.user,
    reply: text => chatThread.reply(text, realtimeVoice.model),
    error(code) {
      const labels = {
        unconfigured: 'realtimeNeedsConfig', auth: 'realtimeBadKey', workspace: 'realtimeBadWorkspace',
        quota: 'realtimeQuota', mic: 'voiceError', unsupported: 'voiceMissing',
      };
      pauseVoiceMode(labels[code] || 'realtimeFailed');
    },
  });
  realtimeSession = mode;
  mode.start();
}

function pauseVoiceMode(note = 'voiceSessionPaused') {
  if (!voiceMode) return;
  voiceLoop = false;
  voiceNote = note;
  clearTimeout(nextVoiceTurn);
  const cloud = realtimeSession;
  const offline = localVoiceSession;
  realtimeSession = undefined;
  localVoiceSession = undefined;
  if (cloud || offline) {
    (cloud || offline).close();
    setRealtimeCaption('');
    chatThread.voiceDraft();
    delete $('robot').dataset.wordTiming;
    setState(classification || 'idle');
  }
  cancelVoiceInput();
  stopSpeech();
  if (state === 'listening') setState(classification || 'idle');
  renderVoiceMode();
}

function closeVoiceMode(restoreFocus = true) {
  if (!voiceMode) return;
  pauseVoiceMode('');
  voiceMode = false;
  renderVoiceMode();
  chatThread.scrollToBottom();
  if (restoreFocus) $('voiceSessionOpen').focus({ preventScroll: true });
}

$('voiceSessionOpen').onclick = () => {
  stopSpeech();
  voiceMode = true;
  voiceLoop = true;
  voiceNote = '';
  renderVoiceMode();
  startVoiceModeTurn();
  $(pendingRouteChoice ? 'voiceChooseResearch' : 'voiceSessionMic').focus({ preventScroll: true });
};
$('voiceSessionClose').onclick = () => closeVoiceMode();
$('voiceEngine').onchange = event => {
  pauseVoiceMode();
  voiceEngine = event.target.value;
  renderVoiceMode();
};
$('voiceModeLocale').onchange = event => {
  const wasListening = voiceLoop;
  if (wasListening) pauseVoiceMode();
  voiceSettings.setInput(event.target.value);
  if (wasListening) {
    voiceLoop = true;
    startVoiceModeTurn();
  }
};
$('voiceRealtimeSetup').onclick = () => {
  page('model-hub');
  modelSettings.openVoice();
};
$('voiceSessionMic').onclick = () => {
  if (voiceLoop) pauseVoiceMode();
  else {
    voiceLoop = true;
    voiceNote = '';
    renderVoiceMode();
    startVoiceModeTurn();
  }
};
$('voiceChooseResearch').onclick = () => pendingRouteChoice?.('research');
$('voiceChooseConversation').onclick = () => pendingRouteChoice?.('conversation');
document.addEventListener('keydown', event => {
  if (voiceMode && event.key === 'Escape') closeVoiceMode();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && voiceLoop) pauseVoiceMode();
});

function startRecognition() {
  if (recognizer) {
    recognizer.stop();
    return;
  }
  try {
    const capture = voiceSettings.capture();
    if (!capture) {
      if (voiceMode) pauseVoiceMode('voiceMissing');
      else toast(t('voiceMissing'));
      return;
    }
    stopSpeech();
    const r = capture.recognition;
    recognizer = r;
    r.interimResults = true;
    r.continuous = false;
    let final = '';
    let spokenLanguage = capture.language;
    r.onstart = () => {
      voiceNote = '';
      setState('listening');
      chatThread.setActivity('chatListening');
    };
    r.onresult = event => {
      if (recognizer !== r) return;
      if (capture.auto && typeof event.language === 'string') {
        const detected = voiceSettings.languageOf(event.language);
        if (detected === 'ar' || detected === 'en') spokenLanguage = detected;
      }
      let interim = '';
      for (let index = event.resultIndex; index < event.results.length; index++) {
        const result = event.results[index];
        if (result.isFinal) final += result[0].transcript;
        else interim += result[0].transcript;
      }
      chatThread.voiceDraft(final + interim);
    };
    r.onerror = event => {
      if (recognizer !== r) return;
      recognizer = null;
      chatThread.voiceDraft();
      chatThread.setActivity();
      setState(classification || 'idle');
      if (voiceMode) pauseVoiceMode(event?.error === 'no-speech' ? 'voiceSessionNoSpeech' : 'voiceError');
      else toast(t('voiceError'));
    };
    r.onend = () => {
      if (recognizer !== r) return;
      recognizer = null;
      chatThread.voiceDraft();
      if (final.trim()) submit(final, true, spokenLanguage);
      else {
        chatThread.setActivity();
        setState(classification || 'idle');
        pauseVoiceMode('voiceSessionNoSpeech');
      }
    };
    r.start();
  } catch {
    recognizer = null;
    chatThread.voiceDraft();
    chatThread.setActivity();
    setState(classification || 'idle');
    if (voiceMode) pauseVoiceMode('voiceError');
    else toast(t('voiceError'));
  }
}
$('mic').onclick = startRecognition;

function resetAssistant() {
  robotPlay.reset();
  closeVoiceMode(false);
  pendingRouteChoice = undefined;
  ++session;
  inferenceRequest?.abort();
  cancelVoiceInput();
  stopSpeech();
  lastRobotReply = undefined;
  clearTimeout(toastTimer);
  $('toast').hidden = true;
  showResult(null);
  resultModel = '';
  latestCaseText = '';
  resetConversationContext();
  reason = '';
  preview = false;
  chatThread.clear();
  setDraft('');
  closePanel();
  setState('idle');
}
$('end').onclick = () => resetAssistant();

document.querySelectorAll('[data-demo]').forEach(button => {
  button.onclick = () => {
    ++session;
    inferenceRequest?.abort();
    cancelVoiceInput();
    stopSpeech();
    lastRobotReply = undefined;
    preview = true;
    pendingRouteChoice = undefined;
    showResult(button.dataset.demo);
    resultModel = '';
    latestCaseText = t('demoCase');
    reason = '';
    chatThread.setActivity();
    chatThread.clearRoutePrompt();
    chatThread.previewResult();
    closePanel();
    page('assistant');
    setState(classification);
  };
});

voiceSettings.init();
modelSettings.init();
theme();
language();
page(location.hash.slice(1), false);
