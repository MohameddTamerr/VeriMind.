'use strict';

const chatLabels = {
  en: {
    chatTitle: 'Chat',
    chatEmpty: 'Your conversation will appear here.',
    chatYou: 'You',
    chatAssistant: 'VeriMind',
    chatPreview: 'Research Lab preview',
    chatAutoRouting: 'Automatic chat routing',
    chatPrompt: 'Message VeriMind…',
    chatReady: 'Chat with VeriMind or describe a fictional patient case.',
    chatNoConversation: 'Choose a Conversation Model in Model Hub to get a reply.',
    chatNoResearch: 'Connect a Research Model or the official research adapter in Model Hub.',
    chatRouteQuestion: 'Is this a fictional patient case or a general question?',
    chatRealCase: 'VeriMind uses urgency labels for fictional research cases. If this describes a real injury or symptoms, contact a healthcare professional for an assessment.',
    chatRouteResearch: 'Fictional case',
    chatRouteConversation: 'General chat',
    chatOpenModels: 'Open Model Hub',
    chatExpand: 'Expand chat',
    chatCollapse: 'Collapse chat',
    chatWorking: 'VeriMind is thinking…',
    chatListening: 'Transcribing…',
    voiceMode: 'Voice Mode',
    voiceBackToChat: 'Back to chat',
    voicePause: 'Pause voice',
    voiceResume: 'Resume voice',
    voiceMicStarting: 'Opening the microphone…',
    voiceSessionPaused: 'Voice is paused.',
    voiceSessionNoSpeech: 'Nothing was picked up. Resume when you’re ready.',
    voiceSessionCheckChat: 'Open the chat to see why VeriMind couldn’t reply.',
    voiceEngine: 'Voice engine',
    localVoiceEngine: 'Local voice (free)',
    localVoiceGateway: 'Start python local_voice_server.py to use offline voice.',
    localVoiceFailed: 'Local voice could not process this turn. Resume voice to try again.',
    browserVoiceEngine: 'Browser voice',
    qwenVoiceEngine: 'Qwen Realtime',
    realtimeDescription: 'Live Arabic and English voice with interruption. Your microphone audio is sent to Alibaba Cloud.',
    realtimeWorkspace: 'Singapore workspace ID',
    realtimeSetup: 'Set up Qwen Realtime',
    realtimeSave: 'Save connection',
    realtimeChecking: 'Checking the Realtime gateway…',
    realtimeConfigured: 'Saved. Select Qwen Realtime and press Resume voice in Voice Mode.',
    realtimeNeedsConfig: 'Enter your Alibaba Cloud Model Studio workspace ID and API key.',
    realtimeGateway: 'Start python realtime_server.py to enable Qwen Realtime.',
    realtimeBadWorkspace: 'Check the Singapore workspace ID.',
    realtimeBadKey: 'Check your Alibaba Cloud API key.',
    realtimeConnecting: 'Connecting to Qwen Realtime…',
    realtimeFailed: 'Qwen Realtime could not connect. Check your settings and try again.',
    realtimeQuota: 'Qwen Realtime reached its quota or rate limit.',
  },
  ar: {
    chatTitle: 'الشات',
    chatEmpty: 'رسائلك وردود فيري مايند هتظهر هنا.',
    chatYou: 'إنت',
    chatAssistant: 'فيري مايند',
    chatPreview: 'معاينة مختبر الأبحاث',
    chatAutoRouting: 'اختيار النموذج تلقائيًا',
    chatPrompt: 'اكتب رسالة لفيري مايند…',
    chatReady: 'اتكلم مع فيري مايند أو احكي له عن حالة مريض افتراضية.',
    chatNoConversation: 'اختار نموذج محادثة من مركز النماذج عشان يرد عليك.',
    chatNoResearch: 'وصّل نموذج أبحاث أو مشغّل الأبحاث الرسمي من مركز النماذج.',
    chatRouteQuestion: 'دي حالة مريض افتراضية ولا سؤال عام؟',
    chatRealCase: 'VeriMind بيستخدم تصنيفات الاستعجال للحالات البحثية الافتراضية. لو الإصابة أو الأعراض دي حقيقية، تواصل مع طبيب عشان يقيّم الحالة.',
    chatRouteResearch: 'حالة افتراضية',
    chatRouteConversation: 'محادثة عامة',
    chatOpenModels: 'افتح مركز النماذج',
    chatExpand: 'وسّع الشات',
    chatCollapse: 'صغّر الشات',
    chatWorking: 'فيري مايند بيفكّر…',
    chatListening: 'جاري تحويل الكلام لنص…',
    voiceMode: 'وضع الصوت',
    voiceBackToChat: 'ارجع للشات',
    voicePause: 'وقّف الصوت مؤقتًا',
    voiceResume: 'كمّل بالصوت',
    voiceMicStarting: 'جاري تشغيل المايك…',
    voiceSessionPaused: 'وضع الصوت متوقّف مؤقتًا.',
    voiceSessionNoSpeech: 'المايك ما لقطش كلام. دوس كمّل لما تبقى جاهز.',
    voiceSessionCheckChat: 'ارجع للشات عشان تشوف ليه فيري مايند ما قدرش يرد.',
    voiceEngine: 'مشغّل الصوت',
    localVoiceEngine: 'صوت محلي مجاني',
    localVoiceGateway: 'شغّل python local_voice_server.py عشان تستخدم الصوت المحلي.',
    localVoiceFailed: 'الصوت المحلي ما قدرش يكمل الرد. دوس كمّل بالصوت عشان تجرّب تاني.',
    browserVoiceEngine: 'صوت المتصفح',
    qwenVoiceEngine: 'Qwen Realtime',
    realtimeDescription: 'صوت لحظي بالعربي والإنجليزي مع المقاطعة. صوت المايك بيتبعت لـ Alibaba Cloud.',
    realtimeWorkspace: 'معرّف مساحة عمل سنغافورة',
    realtimeSetup: 'اضبط Qwen Realtime',
    realtimeSave: 'احفظ الاتصال',
    realtimeChecking: 'جاري التحقق من سيرفر الصوت اللحظي…',
    realtimeConfigured: 'اتحفظ. اختار Qwen Realtime ودوس كمّل بالصوت في وضع الصوت.',
    realtimeNeedsConfig: 'اكتب معرّف مساحة العمل ومفتاح الـAPI من Alibaba Cloud Model Studio.',
    realtimeGateway: 'شغّل python realtime_server.py عشان تفعّل Qwen Realtime.',
    realtimeBadWorkspace: 'راجع معرّف مساحة عمل سنغافورة.',
    realtimeBadKey: 'راجع مفتاح Alibaba Cloud API.',
    realtimeConnecting: 'جاري الاتصال بـ Qwen Realtime…',
    realtimeFailed: 'الاتصال بـ Qwen Realtime ما تمش. راجع الإعدادات وجرّب تاني.',
    realtimeQuota: 'Qwen Realtime وصل لحد الطلبات أو الرصيد.',
  },
};

const chatThread = (() => {
  const assistant = document.getElementById('assistant');
  const panel = document.getElementById('conversation');
  const handle = document.getElementById('chatHandle');
  const viewport = document.getElementById('chatViewport');
  const messages = document.getElementById('chatMessages');
  const activity = document.getElementById('chatActivity');
  const draft = document.getElementById('voiceDraft');
  const liveVoiceText = document.getElementById('voiceLiveText');
  const empty = document.getElementById('chatEmpty');
  let expanded = false;
  let drag;
  let ignoreClick = false;
  let previewRow;
  let activityKey = '';
  let followLatest = true;
  let routePrompt;

  function label(tag, key) {
    const element = document.createElement(tag);
    element.dataset.t = key;
    element.textContent = t(key);
    return element;
  }

  function nearBottom() {
    return viewport.scrollHeight - viewport.scrollTop - viewport.clientHeight < 48;
  }

  function scrollToBottom() {
    followLatest = true;
    viewport.scrollTop = viewport.scrollHeight;
  }

  viewport.addEventListener('scroll', () => { followLatest = nearBottom(); }, { passive: true });
  const resizeObserver = new ResizeObserver(() => {
    if (followLatest) scrollToBottom();
  });
  resizeObserver.observe(viewport);

  function updateEmpty() {
    const blank = !messages.childElementCount && !activityKey && draft.hidden;
    empty.hidden = !blank;
    viewport.classList.toggle('is-empty', blank);
  }

  function append(role, { text, key, model, level, openModels = false, content }, forceScroll = false) {
    const shouldScroll = forceScroll || nearBottom();
    const row = document.createElement('article');
    row.className = 'chat-message chat-message-' + role;
    if (role !== 'notice') {
      const meta = document.createElement('div');
      meta.className = 'chat-meta';
      meta.append(label('span', { user: 'chatYou', assistant: 'chatAssistant', preview: 'chatPreview' }[role]));
      if (model) {
        const modelLabel = document.createElement('bdi');
        modelLabel.textContent = model;
        meta.append(modelLabel);
      }
      if (level) {
        const badge = label('span', level);
        badge.className = 'chat-result-label ' + level;
        meta.append(badge);
      }
      row.append(meta);
    }
    const bubble = key ? label('p', key) : document.createElement('p');
    bubble.className = 'chat-bubble';
    bubble.dir = 'auto';
    if (!key) bubble.textContent = text;
    row.append(bubble);
    if (content) {
      row.classList.add('chat-message-study');
      row.append(content);
    }
    if (openModels) {
      const link = label('a', 'chatOpenModels');
      link.href = '#model-hub';
      link.onclick = event => {
        event.preventDefault();
        page('model-hub');
      };
      row.append(link);
    }
    messages.append(row);
    updateEmpty();
    if (shouldScroll) scrollToBottom();
    return row;
  }

  function user(text) {
    previewRow = undefined;
    append('user', { text }, true);
  }

  function previewResult() {
    previewRow?.remove();
    previewRow = append('preview', { key: 'demoCase' }, true);
  }

  function setActivity(key = '') {
    const shouldScroll = nearBottom();
    activityKey = key;
    activity.textContent = key ? t(key) : '';
    activity.hidden = !key;
    updateEmpty();
    if (shouldScroll) scrollToBottom();
  }

  function voiceDraft(text = '') {
    const shouldScroll = nearBottom();
    draft.textContent = text;
    draft.hidden = !text.trim();
    liveVoiceText.textContent = text;
    liveVoiceText.hidden = draft.hidden;
    updateEmpty();
    if (shouldScroll) scrollToBottom();
  }

  function renderLanguage() {
    const text = t(expanded ? 'chatCollapse' : 'chatExpand');
    handle.setAttribute('aria-label', text);
    handle.title = text;
    if (activityKey) activity.textContent = t(activityKey);
  }

  function setExpanded(value) {
    const shouldScroll = nearBottom();
    expanded = value;
    assistant.classList.toggle('chat-expanded', value);
    handle.setAttribute('aria-expanded', String(value));
    renderLanguage();
    if (shouldScroll) scrollToBottom();
  }

  function clear() {
    messages.replaceChildren();
    previewRow = undefined;
    routePrompt = undefined;
    setActivity();
    voiceDraft();
  }

  function clearRoutePrompt() {
    if (!routePrompt) return;
    routePrompt.remove();
    routePrompt = undefined;
  }

  function askRoute(chooseRoute) {
    clearRoutePrompt();
    routePrompt = append('notice', { key: 'chatRouteQuestion' });
    const choices = document.createElement('div');
    choices.className = 'chat-route-choices';
    for (const [route, key] of [['research', 'chatRouteResearch'], ['conversation', 'chatRouteConversation']]) {
      const button = label('button', key);
      button.type = 'button';
      button.onclick = () => {
        clearRoutePrompt();
        chooseRoute(route);
      };
      choices.append(button);
    }
    routePrompt.append(choices);
    scrollToBottom();
  }

  handle.onpointerdown = event => {
    if (event.button !== 0 || !event.isPrimary) return;
    ignoreClick = false;
    drag = {
      pointer: event.pointerId,
      startY: event.clientY,
      offset: 0,
      atBottom: nearBottom(),
    };
    handle.setPointerCapture(event.pointerId);
  };

  handle.onpointermove = event => {
    if (event.pointerId !== drag?.pointer) return;
    drag.offset = drag.startY - event.clientY;
    if (!ignoreClick && Math.abs(drag.offset) < 6) return;
    ignoreClick = true;
    panel.classList.add('chat-resizing');
  };

  function finishDrag(event, canceled = false) {
    if (event.pointerId !== drag?.pointer) return;
    const { offset, atBottom } = drag;
    drag = undefined;
    panel.classList.remove('chat-resizing');
    if (!canceled && Math.abs(offset) >= 42) setExpanded(offset > 0);
    if (atBottom) scrollToBottom();
  }

  handle.onpointerup = event => finishDrag(event);
  handle.onpointercancel = event => finishDrag(event, true);
  handle.onlostpointercapture = event => finishDrag(event, true);
  handle.onclick = event => {
    if (!event.detail || !ignoreClick) setExpanded(!expanded);
  };
  handle.onkeydown = event => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    event.preventDefault();
    setExpanded(event.key === 'ArrowUp');
  };

  return {
    user, previewResult, setActivity, voiceDraft, clear, renderLanguage, nearBottom, scrollToBottom,
    reply: (text, model, level, content) => append('assistant', { text, model, level, content }),
    notice: (text, openModels = false) => append('notice', { text, openModels }),
    noModel: role => append('notice', { key: role === 'research' ? 'chatNoResearch' : 'chatNoConversation', openModels: true }),
    askRoute, clearRoutePrompt,
  };
})();
