'use strict';

const hubCopy = {
  models: ['Model Hub', 'مركز النماذج'],
  modelsIntro: ['Manage local models, voice settings, and Ollama.', 'إدارة النماذج المحلية وإعدادات الصوت وOllama.'],
  installed: ['Installed', 'المثبّتة'],
  discover: ['Discover', 'استكشاف'],
  voiceTab: ['Voice', 'الصوت'],
  runtime: ['Runtime', 'بيئة التشغيل'],
  refreshModels: ['Refresh', 'تحديث'],
  reconnectModels: ['Reconnect', 'إعادة الاتصال'],
  connected: ['Ollama connected', 'Ollama متصل'],
  checking: ['Checking Ollama…', 'جاري التحقق من Ollama…'],
  disconnected: ['Ollama disconnected', 'Ollama غير متصل'],
  localEndpoint: ['Local runtime · {value}', 'التشغيل المحلي · {value}'],
  modelsOffline: ['Start Ollama on this computer, then reconnect.', 'شغّل Ollama على هذا الجهاز، ثم أعد الاتصال.'],
  allRoles: ['All roles', 'كل الأدوار'],
  unassigned: ['Unassigned', 'بدون دور'],
  studyAdapter: ['Official adapter', 'المشغّل الرسمي'],
  researchOffline: ['Official adapter is unconfigured', 'مشغّل الأبحاث الرسمي غير مُعدّ'],
  rolesTitle: ['Model Roles', 'أدوار النماذج'],
  rolesIntro: ['Choose what powers each part of VeriMind.', 'اختار المشغّل لكل جزء في VeriMind.'],
  researchRole: ['Research Model', 'نموذج الأبحاث'],
  researchRoleHint: ['Fictional case triage', 'فرز الحالات الافتراضية'],
  researchCase: ['Research case', 'حالة بحثية'],
  conversation: ['Conversation', 'محادثة'],
  conversationRole: ['Conversation Model', 'نموذج المحادثة'],
  conversationRoleHint: ['General Assistant replies', 'ردود المساعد العامة'],
  speechRole: ['Speech Recognition', 'التعرّف على الكلام'],
  speechRoleHint: ['Speech to text', 'تحويل الكلام إلى نص'],
  synthesisRole: ['Voice Synthesis', 'توليد الصوت'],
  synthesisRoleHint: ['Text to speech', 'تحويل النص إلى كلام'],
  browserRecognition: ['Browser speech recognition', 'التعرّف على الكلام عبر المتصفح'],
  systemVoice: ['System voice', 'صوت النظام'],
  noVoiceService: ['Unavailable in this browser', 'غير متاح في هذا المتصفح'],
  noLanguageVoice: ['No matching voice found', 'لا يوجد صوت مطابق'],
  voiceServiceNote: ['Voice availability depends on the browser and device.', 'الأصوات المتاحة بتختلف حسب المتصفح والجهاز.'],
  recognitionNote: ['Uses the browser’s microphone transcription.', 'يستخدم خدمة المتصفح لتحويل كلام الميكروفون إلى نص.'],
  inputLanguage: ['Input language', 'لغة الإدخال'],
  interfaceLanguage: ['Match interface language', 'نفس لغة الواجهة'],
  detectLanguage: ['Detect automatically', 'كشف اللغة تلقائيًا'],
  autoUnavailable: ['Automatic detection and mixed-language transcription require a multilingual speech service.', 'الكشف التلقائي والتفريغ بلغتين يحتاجوا خدمة صوت متعددة اللغات.'],
  english: ['English', 'الإنجليزية'],
  arabic: ['Arabic', 'العربية'],
  egyptianArabic: ['Egyptian Arabic', 'العربية المصرية'],
  voicePreview: ['Preview', 'استماع'],
  playbackError: ['Voice playback failed. Check the selected voice on your device.', 'تعذّر تشغيل الصوت. راجع الصوت المختار على جهازك.'],
  speakingSpeed: ['Speaking speed', 'سرعة الكلام'],
  autoplay: ['Automatically read replies', 'قراءة الردود تلقائيًا'],
  chatAutoplay: ['Auto-read', 'قراءة تلقائية'],
  robotReplay: ['Replay reply', 'اسمع الرد تاني'],
  robotStop: ['Stop reading', 'وقّف القراءة'],
  playbackBlocked: ['Tap Replay reply to play the audio.', 'دوس على اسمع الرد تاني عشان تشغّل الصوت.'],
  character: ['Character', 'الشخصية'],
  lipAnimation: ['Speaking mouth animation', 'حركة الفم عند الكلام'],
  lipNote: ['Follows playback timing.', 'تتزامن مع وقت تشغيل الصوت.'],
  reactions: ['Character reactions', 'تعبيرات الشخصية'],
  modelTag: ['Install a custom model', 'تثبيت نموذج مخصص'],
  customHint: ['Enter a model name from the Ollama library.', 'اكتب اسم نموذج من مكتبة Ollama.'],
  externalApi: ['External API', 'واجهة API خارجية'],
  externalUrl: ['API base URL', 'عنوان الـAPI'],
  externalKey: ['API key', 'مفتاح الـAPI'],
  externalModelId: ['Provider model ID', 'اسم النموذج عند مزوّد الخدمة'],
  useExternalModel: ['Save & use model', 'احفظ واستخدم النموذج'],
  externalChecking: ['Checking the local gateway…', 'جاري التحقق من السيرفر المحلي…'],
  externalGateway: ['Open VeriMind through its local server to connect an API.', 'افتح VeriMind من السيرفر المحلي عشان تربط الـAPI.'],
  openLocalGateway: ['Open local VeriMind', 'افتح VeriMind المحلي'],
  externalConfigure: ['Enter the provider details here. The key stays in the local server’s memory until it stops.', 'ادخل بيانات الخدمة هنا. المفتاح هيفضل في ذاكرة السيرفر المحلي لحد ما السيرفر يقف.'],
  externalKeepKey: ['Leave blank to keep the key for this URL', 'سيبها فاضية عشان تحتفظ بالمفتاح لنفس العنوان'],
  externalSaving: ['Saving provider settings…', 'جاري حفظ إعدادات الخدمة…'],
  externalInvalidUrl: ['Enter a valid HTTPS base URL without credentials or query parameters.', 'اكتب عنوان HTTPS صحيح من غير بيانات دخول أو معاملات في العنوان.'],
  externalMissingKey: ['Enter an API key for this provider URL.', 'اكتب مفتاح الـAPI الخاص بعنوان الخدمة ده.'],
  externalInvalidKey: ['Enter the API key as provided, without spaces or line breaks.', 'اكتب المفتاح زي ما الخدمة ادّتهولك، من غير مسافات أو سطور جديدة.'],
  externalInvalidModel: ['Enter the exact model ID from your provider.', 'اكتب اسم الموديل بالظبط زي ما هو عند الخدمة.'],
  externalSaveError: ['Could not save the provider settings. Check the local app and try again.', 'إعدادات الخدمة ما اتحفظتش. راجع السيرفر المحلي وجرّب تاني.'],
  externalConfigured: ['Provider configured. When selected, conversation text is sent to this service.', 'الخدمة متظبطة. لو اخترت الموديل ده، نص المحادثة هيتبعت للخدمة دي.'],
  externalConnected: ['Connected', 'متصل'],
  externalEdit: ['Edit', 'تعديل'],
  externalCancelEdit: ['Cancel', 'إلغاء'],
  externalDelete: ['Delete key', 'حذف المفتاح'],
  externalAddAnother: ['+ Add another API key', '+ إضافة مفتاح API آخر'],
  externalDeleted: ['API key and connection removed.', 'تم حذف مفتاح الـAPI والإعدادات.'],
  externalNoKey: ['No key (local)', 'بدون مفتاح (محلي)'],
  chatModelChoose: ['Choose model', 'اختر نموذجاً'],
  chatModelApiGroup: ['External API', 'واجهة API خارجية'],
  chatModelLocalGroup: ['Local LLM', 'نموذج محلي'],
  chatModelApiBadge: ['API', 'API'],
  chatModelLocalBadge: ['Local', 'محلي'],
  chatModelManage: ['Manage models in Model Hub…', 'إدارة النماذج في مركز النماذج…'],
  chatModelNone: ['No models available yet', 'لا توجد نماذج متاحة بعد'],
  externalMode: ['External API · {model}', 'واجهة API خارجية · {model}'],
  externalAuth: ['The provider rejected the API key. Check the key on the local server.', 'الخدمة رفضت مفتاح الـAPI. راجع المفتاح على السيرفر المحلي.'],
  externalUnknownModel: ['The provider could not find {model}. Check the model ID in Model Hub.', 'الخدمة ملقتش {model}. راجع اسم النموذج في مركز النماذج.'],
  externalRateLimit: ['The provider hit a rate or quota limit. Check your account or try again later.', 'الخدمة وصلت لحد الطلبات أو الرصيد. راجع حسابك أو جرّب بعد شوية.'],
  externalTimeout: ['The external provider took too long to respond. Try again.', 'الخدمة الخارجية اتأخرت في الرد. جرّب تاني.'],
  externalRequest: ['This conversation could not be sent. Try a shorter message or start a new session.', 'المحادثة دي ما اتبعتتش. جرّب رسالة أقصر أو ابدأ جلسة جديدة.'],
  externalProviderError: ['The external provider did not return a usable reply.', 'الخدمة الخارجية مرجعتش رد صالح للاستخدام.'],
  searchModels: ['Search models', 'ابحث عن نموذج'],
  downloads: ['Downloads', 'التنزيلات'],
  downloadModel: ['Download', 'تنزيل'],
  details: ['Details', 'التفاصيل'],
  activate: ['Activate', 'تفعيل'],
  activateConversation: ['Activate for conversation', 'تفعيل للمحادثة'],
  activateResearch: ['Activate for research preview', 'تفعيل للمعاينة البحثية'],
  active: ['Active', 'نشط'],
  notInstalled: ['Not installed', 'غير مثبّت'],
  size: ['Size', 'الحجم'],
  parameters: ['Parameters', 'المعاملات'],
  quantization: ['Quantization', 'التكميم'],
  languages: ['Languages', 'اللغات'],
  unknown: ['Not reported', 'غير متوفر'],
  cachedModels: ['Last available list. Reconnect to refresh.', 'آخر قائمة متاحة. أعد الاتصال لتحديثها.'],
  noModelsTitle: ['No installed models', 'لا توجد نماذج مثبّتة'],
  noModelsDetail: ['Browse Discover or enter an Ollama model name to get started.', 'استكشف النماذج أو اكتب اسم نموذج Ollama للبدء.'],
  noMatches: ['No matching models', 'لا توجد نماذج مطابقة'],
  clearFilters: ['Clear search and filters', 'مسح البحث والفلاتر'],
  installedUnavailable: ['Installed models unavailable', 'النماذج المثبّتة غير متاحة'],
  origin: ['Model card', 'صفحة النموذج'],
  suggestedRole: ['Suggested role', 'الدور المقترح'],
  qwenSmall: ['A compact multilingual text model for local testing.', 'نموذج نصي صغير ومتعدد اللغات للتجربة محليًا.'],
  qwenLarge: ['A multilingual model for general conversation.', 'نموذج متعدد اللغات للمحادثة العامة.'],
  gemma: ['A multilingual text and image model.', 'نموذج متعدد اللغات للنصوص والصور.'],
  qwenSpeech: ['Speech recognition and automatic language detection. Requires a separate speech service.', 'تعرّف على الكلام مع كشف اللغة تلقائيًا. يحتاج خدمة صوت منفصلة.'],
  piperVoice: ['Local text-to-speech with downloadable voices. Requires a separate voice service.', 'تحويل النص لكلام محلي مع أصوات قابلة للتنزيل. يحتاج خدمة صوت منفصلة.'],
  externalProvider: ['Separate service', 'خدمة منفصلة'],
  multilingual: ['Multilingual', 'متعدد اللغات'],
  hardwareTitle: ['Hardware and compatibility', 'الجهاز والتوافق'],
  hardwareUnknown: ['Ollama does not report a compatibility estimate for this model.', 'Ollama لا يوفّر تقديرًا لتوافق هذا النموذج مع الجهاز.'],
  runningHere: ['Ollama reports this model is loaded on this computer.', 'Ollama يبلّغ إن النموذج محمّل حاليًا على الجهاز.'],
  noLoaded: ['No models are currently loaded.', 'لا توجد نماذج محمّلة حاليًا.'],
  loadedModels: ['Loaded models', 'النماذج المحمّلة'],
  ollamaVersion: ['Ollama version', 'إصدار Ollama'],
  logicalCores: ['Logical processors reported by the browser', 'المعالجات المنطقية اللي المتصفح بيبلّغ عنها'],
  loadedSize: ['Loaded size', 'الحجم المحمّل'],
  vram: ['VRAM used', 'ذاكرة الرسوميات المستخدمة'],
  context: ['Context length', 'طول السياق'],
  remove: ['Remove', 'إزالة'],
  removeQuestion: ['Remove {model} from Ollama?', 'إزالة {model} من Ollama؟'],
  removeText: ['This removes the local copy from this computer and clears its VeriMind assignments.', 'ده هيمسح النسخة المحلية من الجهاز ويلغي أدوار النموذج في VeriMind.'],
  modelRemoved: ['Removed {model}.', 'تمت إزالة {model}.'],
  removeFailed: ['Could not remove {model}.', 'تعذّرت إزالة {model}.'],
  modelDownloading: ['Downloading {model}…', 'جاري تنزيل {model}…'],
  modelDownloaded: ['Downloaded {model}.', 'تم تنزيل {model}.'],
  modelDownloadFailed: ['Could not download {model}.', 'تعذّر تنزيل {model}.'],
  downloadingLayer: ['Current layer', 'الطبقة الحالية'],
  remaining: ['remaining', 'متبقٍ'],
  downloadComplete: ['Complete', 'اكتمل'],
  retry: ['Retry', 'إعادة المحاولة'],
  dismiss: ['Dismiss', 'إخفاء'],
  modelMissing: ['Ollama could not find {model}. Open Model Hub to install it or choose another.', 'Ollama لم يجد {model}. افتح مركز النماذج لتثبيته أو اختار نموذج تاني.'],
  modelReplyFailed: ['{model} did not return a usable reply.', '{model} مرجعش رد صالح للاستخدام.'],
  modelMode: ['Live fictional case · {model}', 'حالة افتراضية مباشرة · {model}'],
  modelResearch: ['XAI experiments use the official research adapter. Select it in Model Hub and submit a new research case.', 'تجارب التفسير بتستخدم مشغّل الأبحاث الرسمي. اختاره من مركز النماذج وابدأ حالة بحثية جديدة.'],
  assigned: ['Model assignment saved.', 'تم حفظ دور النموذج.'],
};

const modelLabels = Object.fromEntries(['en', 'ar'].map((language, index) => [
  language, Object.fromEntries(Object.entries(hubCopy).map(([key, pair]) => [key, pair[index]])),
]));

function formatModelLabel(key, model) {
  return t(key).replace('{model}', () => '\u2068' + model + '\u2069');
}

const hubIcons = {
  layers: 'M12 3 2.5 8 12 13l9.5-5L12 3ZM3 12l9 5 9-5M3 16l9 5 9-5',
  terminal: 'm5 7 5 5-5 5m8 0h6',
  compass: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM15.5 8.5l-2 5-5 2 2-5 5-2Z',
  mic: 'M9 9V5a3 3 0 1 1 6 0v4a3 3 0 1 1-6 0ZM5 9a7 7 0 0 0 14 0M12 16v5m-4 0h8',
  settings: 'M4 5h7m4 0h5M4 12h3m4 0h9M4 19h10m4 0h2M11 3v4m-4 3v4m7 3v4',
  search: 'M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm-1.5 4.5L20 20',
  info: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 11v6m0-10h.01',
  flask: 'M9 3h6m-5 0v7l-6 9a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-6-9V3M7 15h10',
  chat: 'M4 16V8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H9l-5 3v-5Z',
  volume: 'M11 4 6 8H3v8h3l5 4V4Zm4 5a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12',
  box: 'm12 3 8 4.5v9L12 21l-8-4.5v-9L12 3ZM4 7.5l8 4.5 8-4.5M12 12v9',
};

function renderHubIcons(root) {
  root.querySelectorAll('[data-icon]').forEach(element => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    const path = document.createElementNS(svg.namespaceURI, 'path');
    path.setAttribute('d', hubIcons[element.dataset.icon]);
    svg.append(path);
    element.replaceChildren(svg);
  });
}

function hubElement(tag, className, content) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (content !== undefined) element.textContent = content;
  return element;
}

function hubButton(label, action, className = '') {
  const button = hubElement('button', className, t(label));
  button.type = 'button';
  button.onclick = action;
  return button;
}

const modelSettings = (() => {
  const catalog = [
    { name: 'qwen2.5:1.5b', parameters: '1.54B', quantization: 'Q4_K_M', originSize: '986 MB', languageKeys: ['arabic', 'english'], note: 'qwenSmall', role: 'research' },
    { name: 'qwen3.5:4b', parameters: '4B', originSize: '4.0 GB', languageKeys: ['multilingual'], note: 'qwenLarge', role: 'conversation' },
    { name: 'gemma3:4b', parameters: '3.88B', quantization: 'Q4_K_M', originSize: '3.4 GB', languageKeys: ['multilingual'], note: 'gemma', role: 'conversation' },
    { name: 'Qwen3-ASR-0.6B', parameters: '0.6B', languageKeys: ['arabic', 'english'], note: 'qwenSpeech', role: 'speech', url: 'https://github.com/QwenLM/Qwen3-ASR' },
    { name: 'Piper', languageKeys: ['arabic', 'english'], note: 'piperVoice', role: 'synthesis', url: 'https://huggingface.co/rhasspy/piper-voices' },
  ];
  const roles = {
    research: localStorage.getItem('vm-research-model') ?? localStorage.getItem('vm-ollama-model') ?? '',
    conversation: localStorage.getItem('vm-conversation-model') || '',
  };
  const tabNames = ['installed', 'discover', 'voice', 'runtime'];
  let activeTab = localStorage.getItem('vm-model-hub-tab');
  if (!tabNames.includes(activeTab)) activeTab = 'installed';
  let connection = 'pending';
  let refreshing = false;
  let refreshQueued = false;
  let inventory;
  let runtime = [];
  let apiConfig;
  let checkingApi = false;
  let savingApi = false;
  let deletingApiId = '';
  let editingExternalId = '';
  let showExternalForm = false;
  let chatMenuOpen = false;
  let apiError;
  let openModel;
  let dialogAction;
  let dialogTrigger;
  const downloads = new Map();
  const removals = new Set();
  const el = id => document.getElementById(id);
  const roleLabel = role => t(role + 'Role');
  const catalogEntry = name => catalog.find(item => item.name === name);

  function bytes(count) {
    if (!Number.isFinite(count) || count < 0) return t('unknown');
    const scale = count >= 1e9 ? [1e9, 'GB'] : count >= 1e6 ? [1e6, 'MB'] : count >= 1e3 ? [1e3, 'KB'] : [1, 'B'];
    return new Intl.NumberFormat(lang, { maximumFractionDigits: 2 }).format(count / scale[0]) + ' ' + scale[1];
  }

  function modelData(entry) {
    const known = catalogEntry(entry.name);
    return [
      ['parameters', entry.details?.parameter_size || known?.parameters],
      ['quantization', entry.details?.quantization_level || known?.quantization],
      ['size', Number.isFinite(entry.size) ? bytes(entry.size) : known?.originSize],
      ['languages', known?.languageKeys.map(t).join(lang === 'ar' ? '، ' : ', ')],
    ];
  }

  function fields(entries, className = 'hub-fields') {
    const list = hubElement('dl', className);
    for (const [key, value] of entries) {
      const row = hubElement('div');
      row.append(hubElement('dt', '', t(key)), hubElement('dd', '', value ?? t('unknown')));
      list.append(row);
    }
    return list;
  }

  function modelRoles(entry, suggested) {
    const assigned = Object.keys(roles).filter(role => roles[role] === entry.name);
    return assigned.length ? assigned : suggested && entry.role ? [entry.role] : [];
  }

  function renderCard(entry, installed) {
    const assigned = installed ? modelRoles(entry) : [];
    const indicated = modelRoles(entry, !installed);
    const card = hubElement('article', 'hub-card hub-model' + (assigned.length ? ' is-active' : ''));
    const header = hubElement('div', 'hub-model-heading');
    const icon = hubElement('span', 'hub-icon hub-model-icon');
    icon.dataset.icon = 'box';
    icon.setAttribute('aria-hidden', 'true');
    const title = hubElement('div', 'hub-model-title');
    const modelName = hubElement('bdi', '', entry.name);
    const heading = hubElement('h2');
    heading.append(modelName);
    const badges = hubElement('div', 'hub-badges');
    for (const role of indicated) badges.append(hubElement('span', 'hub-badge', roleLabel(role)));
    if (!indicated.length) badges.append(hubElement('span', 'hub-badge', t('unassigned')));
    title.append(heading, badges);
    const statusKey = entry.url ? 'externalProvider' : assigned.length ? 'active' : installed ? 'installed' : connection === 'connected' ? 'notInstalled' : 'installedUnavailable';
    const status = hubElement('span', assigned.length ? 'hub-badge hub-active-badge' : 'hub-badge', t(statusKey));
    header.append(icon, title, status);
    card.append(header);
    if (entry.note) card.append(hubElement('p', 'hub-model-note', t(entry.note)));
    card.append(fields(modelData(entry)));
    const actions = hubElement('div', 'hub-model-actions');
    const primary = installed
      ? hubButton('activate', event => showDetails(entry, true, event.currentTarget), 'hub-soft')
      : hubButton('downloadModel', () => startDownload(entry.name), 'hub-primary');
    primary.disabled = !installed && (connection !== 'connected' || downloads.get(entry.name)?.state === 'working');
    if (!entry.url) actions.append(primary);
    actions.append(hubButton('details', event => showDetails(entry, installed, event.currentTarget)));
    if (installed) {
      const remove = hubButton('remove', event => confirmRemove(entry.name, event.currentTarget), 'hub-remove');
      remove.disabled = connection !== 'connected' || removals.has(entry.name) || downloads.get(entry.name)?.state === 'working';
      actions.append(remove);
    }
    card.append(actions);
    renderHubIcons(card);
    return card;
  }

  function stateCard(title, message, action) {
    const view = hubElement('div', 'hub-card hub-empty');
    view.append(hubElement('h2', '', t(title)));
    if (message) view.append(hubElement('p', '', t(message)));
    if (action) view.append(action);
    return view;
  }

  function skeleton() {
    const grid = hubElement('div', 'hub-model-grid');
    for (let index = 0; index < 2; index++) {
      const card = hubElement('div', 'hub-card hub-skeleton');
      card.setAttribute('aria-hidden', 'true');
      card.append(hubElement('i'), hubElement('i'), hubElement('i'));
      grid.append(card);
    }
    return grid;
  }

  function renderList() {
    if (!['installed', 'discover'].includes(activeTab)) return;
    const pane = el(activeTab + 'Pane');
    const installedTab = activeTab === 'installed';
    const loading = installedTab && refreshing && !inventory;
    pane.setAttribute('aria-busy', String(loading));
    if (loading) {
      pane.replaceChildren(skeleton());
      return;
    }
    if (installedTab && !inventory && connection !== 'connected') {
      pane.replaceChildren(stateCard('installedUnavailable', 'modelsOffline'));
      return;
    }
    const entries = installedTab ? inventory || [] : catalog.map(entry => ({
      ...entry, ...inventory?.find(item => item.name === entry.name),
    }));
    if (!entries.length) {
      pane.replaceChildren(stateCard('noModelsTitle', 'noModelsDetail', hubButton('discover', () => selectTab('discover', true), 'hub-soft')));
      return;
    }
    const query = el('modelSearch').value.trim().toLowerCase();
    const filter = el('modelFilter').value;
    const matching = entries.filter(entry => {
      const applicable = modelRoles(entry, !installedTab);
      const searchable = [entry.name, ...applicable.map(roleLabel), ...modelData(entry).map(([, value]) => value)];
      return searchable.join(' ').toLowerCase().includes(query) &&
        (!filter || (filter === 'unassigned' ? !applicable.length : applicable.includes(filter)));
    });
    if (!matching.length) {
      pane.replaceChildren(stateCard('noMatches', '', hubButton('clearFilters', () => {
        el('modelSearch').value = '';
        el('modelFilter').value = '';
        renderList();
        el('modelSearch').focus();
      })));
      return;
    }
    const grid = hubElement('div', 'hub-model-grid');
    for (const entry of matching) grid.append(renderCard(entry, installedTab || inventory?.some(item => item.name === entry.name)));
    pane.replaceChildren(grid);
  }

  function renderConnection() {
    el('hubConnection').dataset.state = connection;
    const status = refreshing ? 'checking' : connection;
    el('connectionTitle').textContent = t(status === 'pending' ? 'checking' : status);
    el('connectionDetail').textContent = status === 'disconnected'
      ? t(inventory ? 'cachedModels' : 'modelsOffline')
      : t('localEndpoint').replace('{value}', '\u2066' + '127.0.0.1:11434' + '\u2069');
    el('refreshModels').disabled = refreshing;
    el('reconnectModels').hidden = connection === 'connected';
    el('reconnectModels').disabled = refreshing;
    el('downloadModel').disabled = connection !== 'connected' || refreshing;
  }

  function renderRuntime() {
    const [version, loaded] = runtime;
    const models = loaded?.value?.models;
    const pane = el('runtimePane');
    const system = hubElement('section', 'hub-card hub-settings');
    system.append(hubElement('h2', '', t('hardwareTitle')), fields([
      ['ollamaVersion', version?.value?.version],
      ['logicalCores', navigator.hardwareConcurrency],
    ]), hubElement('p', '', t('hardwareUnknown')));
    const processes = hubElement('section', 'hub-card hub-settings');
    processes.append(hubElement('h2', '', t('loadedModels')));
    if (!models?.length) {
      processes.append(hubElement('p', '', t(Array.isArray(models) ? 'noLoaded' : 'unknown')));
    }
    for (const entry of models || []) {
      const title = hubElement('h3');
      title.append(hubElement('bdi', '', entry.name));
      processes.append(title, fields([
        ['loadedSize', bytes(entry.size)],
        ['vram', bytes(entry.size_vram)],
        ['context', entry.context_length],
      ]));
    }
    pane.replaceChildren(system, processes);
  }

  function externalProviders() {
    if (!apiConfig?.configured) return [];
    if (Array.isArray(apiConfig.providers) && apiConfig.providers.length) return apiConfig.providers;
    return [{
      id: '',
      baseUrl: apiConfig.baseUrl,
      model: apiConfig.model,
      hasKey: apiConfig.hasKey,
      keyMask: apiConfig.keyMask,
    }];
  }

  function renderAssignments() {
    const providers = externalProviders();
    for (const [role, picked] of Object.entries(roles)) {
      const selector = el(role + 'Model');
      const names = new Set((inventory || []).map(item => item.name));
      if (picked) names.add(picked);
      if (role === 'conversation') {
        for (const provider of providers) {
          if (provider.model) names.add(externalApi.selection(provider.model, provider.id));
        }
      }
      const fallback = t(role === 'research' ? 'studyAdapter' : 'unassigned');
      const choices = [...names].map(name => new Option(
        externalApi.isSelected(name) ? formatModelLabel('externalMode', externalApi.displayName(name)) : name,
        name,
      ));
      selector.replaceChildren(new Option(fallback, ''), ...choices);
      selector.value = picked;
    }
    el('researchRoleStatus').textContent = t(roles.research ? 'researchRoleHint' : researchStudy.ready ? 'studyAdapter' : 'researchOffline');
    renderChatModelPicker();
  }

  function externalHost(baseUrl) {
    try {
      return new URL(baseUrl).host || baseUrl;
    } catch {
      return baseUrl;
    }
  }

  function setChatMenuOpen(open) {
    chatMenuOpen = open;
    const menu = el('chatModelMenu');
    const button = el('chatModelButton');
    if (!menu || !button) return;
    menu.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
  }

  function renderChatModelPicker() {
    const button = el('chatModelButton');
    const badge = el('chatModelBadge');
    const label = el('chatModelLabel');
    const menu = el('chatModelMenu');
    if (!button || !badge || !label || !menu) return;

    const current = roles.conversation;
    if (current) {
      const isExternal = externalApi.isSelected(current);
      badge.hidden = false;
      badge.textContent = t(isExternal ? 'chatModelApiBadge' : 'chatModelLocalBadge');
      badge.dataset.kind = isExternal ? 'api' : 'local';
      label.textContent = externalApi.displayName(current);
    } else {
      badge.hidden = true;
      delete badge.dataset.kind;
      label.textContent = t('chatModelChoose');
    }

    const items = [];
    const providers = externalProviders();
    const hasExternal = providers.length > 0;
    if (hasExternal) {
      items.push(hubElement('div', 'chat-model-group', t('chatModelApiGroup')));
      for (const provider of providers) {
        if (!provider.model) continue;
        const value = externalApi.selection(provider.model, provider.id);
        items.push(chatModelOption({
          value,
          name: provider.model,
          meta: externalHost(provider.baseUrl),
          badge: t('chatModelApiBadge'),
          kind: 'api',
          selected: current === value,
        }));
      }
    }

    const locals = inventory || [];
    if (locals.length) {
      items.push(hubElement('div', 'chat-model-group', t('chatModelLocalGroup')));
      for (const entry of locals) {
        items.push(chatModelOption({
          value: entry.name,
          name: entry.name,
          badge: t('chatModelLocalBadge'),
          kind: 'local',
          selected: current === entry.name,
        }));
      }
    }

    if (!hasExternal && !locals.length) {
      items.push(hubElement('div', 'chat-model-empty', t('chatModelNone')));
    }

    const manage = hubElement('button', 'chat-model-manage', t('chatModelManage'));
    manage.type = 'button';
    manage.onclick = () => {
      setChatMenuOpen(false);
      page('model-hub');
    };
    items.push(manage);
    menu.replaceChildren(...items);
  }

  function chatModelOption({ value, name, meta, badge, kind, selected }) {
    const option = document.createElement('button');
    option.type = 'button';
    option.className = 'chat-model-option' + (selected ? ' selected' : '');
    option.setAttribute('role', 'option');
    option.setAttribute('aria-selected', String(selected));
    const main = hubElement('span', 'chat-model-option-main');
    const title = hubElement('bdi', 'chat-model-option-name', name);
    title.dir = 'ltr';
    main.append(title);
    if (meta) {
      const sub = hubElement('bdi', 'chat-model-option-meta', meta);
      sub.dir = 'ltr';
      main.append(sub);
    }
    const tag = hubElement('span', 'chat-model-badge', badge);
    tag.dataset.kind = kind;
    const check = hubElement('span', 'chat-model-check', selected ? '✓' : '');
    check.setAttribute('aria-hidden', 'true');
    option.append(tag, main, check);
    option.onclick = () => {
      setChatMenuOpen(false);
      if (roles.conversation !== value) assign('conversation', value);
    };
    return option;
  }

  function buildExternalCard(provider) {
    const card = hubElement('div', 'external-saved');
    const head = hubElement('div', 'external-saved-head');
    const badge = hubElement('span', 'external-badge');
    badge.append(hubElement('span', 'hub-dot'), hubElement('span', '', t('externalConnected')));
    const host = hubElement('bdi', 'external-host', externalHost(provider.baseUrl));
    host.dir = 'ltr';
    head.append(badge, host);

    const meta = hubElement('div', 'external-saved-meta');
    const modelRow = document.createElement('div');
    const modelLabel = hubElement('span', 'external-meta-label', t('externalModelId'));
    const modelValue = hubElement('bdi', 'external-meta-value', provider.model || '');
    modelValue.dir = 'ltr';
    modelRow.append(modelLabel, modelValue);

    const keyRow = document.createElement('div');
    const keyLabel = hubElement('span', 'external-meta-label', t('externalKey'));
    const keyValue = hubElement('bdi', 'external-meta-value external-key-mask', provider.hasKey ? (provider.keyMask || '••••••••') : t('externalNoKey'));
    keyValue.dir = 'ltr';
    keyRow.append(keyLabel, keyValue);
    meta.append(modelRow, keyRow);

    const actions = hubElement('div', 'external-saved-actions');
    const editBtn = hubElement('button', '', t('externalEdit'));
    editBtn.type = 'button';
    editBtn.disabled = savingApi || Boolean(deletingApiId);
    editBtn.onclick = () => {
      editingExternalId = provider.id || '';
      showExternalForm = true;
      apiError = undefined;
      el('externalApiUrl').value = provider.baseUrl || '';
      el('externalModelId').value = provider.model || '';
      el('externalApiKey').value = '';
      renderExternal();
      el('externalApiUrl').focus();
    };

    const deleteBtn = hubElement('button', 'external-delete', t('externalDelete'));
    deleteBtn.type = 'button';
    deleteBtn.disabled = savingApi || Boolean(deletingApiId);
    deleteBtn.onclick = () => deleteExternal(provider.id || '');
    actions.append(editBtn, deleteBtn);

    card.append(head, meta, actions);
    return card;
  }

  function renderExternal() {
    const url = el('externalApiUrl');
    const key = el('externalApiKey');
    const providers = externalProviders();
    const configured = providers.length > 0;
    const available = Boolean(apiConfig);
    const formVisible = available && (!configured || showExternalForm);

    const list = el('externalSavedList');
    list.hidden = !configured;
    list.replaceChildren(...providers.map(buildExternalCard));

    el('addExternalModel').hidden = !available || !configured || showExternalForm;
    el('addExternalModel').disabled = savingApi || Boolean(deletingApiId);
    el('externalApiFields').disabled = !available || checkingApi || savingApi || Boolean(deletingApiId);
    el('externalApiFields').hidden = !formVisible;
    el('cancelExternalForm').hidden = !configured || !showExternalForm;
    el('openLocalGateway').hidden = available || checkingApi;

    const editingProvider = editingExternalId ? providers.find(p => p.id === editingExternalId) : null;
    key.placeholder = editingProvider && url.value.trim().replace(/\/+$/, '') === editingProvider.baseUrl
      ? t('externalKeepKey') : '';
    el('externalApiStatus').textContent = t(
      apiError || (savingApi ? 'externalSaving' : checkingApi ? 'externalChecking'
        : configured ? 'externalConfigured'
        : available ? 'externalConfigure' : 'externalGateway'),
    );
  }

  async function refreshExternal() {
    if (savingApi) return;
    apiError = undefined;
    checkingApi = true;
    renderExternal();
    try {
      apiConfig = await externalApi.config();
    } catch {
      apiConfig = undefined;
    } finally {
      checkingApi = false;
      renderExternal();
      renderAssignments();
    }
  }

  async function configureExternal(event) {
    event.preventDefault();
    if (!apiConfig || savingApi || checkingApi) return;
    const model = el('externalModelId').value.trim();
    const url = el('externalApiUrl');
    const key = el('externalApiKey');
    savingApi = true;
    apiError = undefined;
    renderExternal();
    try {
      apiConfig = await externalApi.configure({
        id: editingExternalId || undefined,
        baseUrl: url.value.trim(),
        apiKey: key.value,
        model,
      });
      const savedId = apiConfig.savedId || editingExternalId || '';
      key.value = '';
      url.value = '';
      el('externalModelId').value = '';
      editingExternalId = '';
      showExternalForm = false;
      resetConversationContext();
      assign('conversation', externalApi.selection(model, savedId));
    } catch (error) {
      const labels = {
        invalid_url: 'externalInvalidUrl',
        missing_key: 'externalMissingKey',
        invalid_key: 'externalInvalidKey',
        invalid_model: 'externalInvalidModel',
      };
      apiError = labels[error.code] || 'externalSaveError';
    } finally {
      savingApi = false;
      renderExternal();
    }
  }

  async function deleteExternal(id) {
    if (!apiConfig?.configured || savingApi || deletingApiId) return;
    deletingApiId = id || '*';
    apiError = undefined;
    renderExternal();
    try {
      apiConfig = await externalApi.remove(id);
      if (editingExternalId === id) {
        editingExternalId = '';
        showExternalForm = false;
        el('externalApiUrl').value = '';
        el('externalApiKey').value = '';
        el('externalModelId').value = '';
      }
      const remaining = externalProviders();
      const currentParsed = externalApi.parseSelection(roles.conversation);
      if (externalApi.isSelected(roles.conversation) && (!id || currentParsed.id === id || !remaining.some(p => p.id === currentParsed.id))) {
        const nextProvider = remaining[0];
        const fallback = nextProvider ? externalApi.selection(nextProvider.model, nextProvider.id) : ((inventory || [])[0]?.name || '');
        roles.conversation = fallback;
        localStorage.setItem('vm-conversation-model', fallback);
        resetConversationContext();
      }
      toast(t('externalDeleted'));
    } catch {
      apiError = 'externalSaveError';
    } finally {
      deletingApiId = '';
      renderExternal();
      renderAssignments();
    }
  }

  function selectTab(tab, focus = false) {
    activeTab = tab;
    localStorage.setItem('vm-model-hub-tab', tab);
    for (const key of tabNames) {
      const button = el(key + 'Tab');
      button.tabIndex = key === tab ? 0 : -1;
      button.setAttribute('aria-selected', String(key === tab));
      el(key + 'Pane').hidden = key !== tab;
    }
    el('hubFilters').hidden = !['installed', 'discover'].includes(tab);
    if (tab === 'runtime') renderRuntime();
    if (tab === 'voice') {
      voiceSettings.render();
      realtimeSettings.refresh();
    }
    renderList();
    if (focus) el(tab + 'Tab').focus();
  }

  function assign(role, name) {
    if (role === 'conversation' && roles.conversation !== name) resetConversationContext();
    roles[role] = name;
    localStorage.setItem('vm-' + role + '-model', name);
    if (role === 'conversation' && externalApi.isSelected(name)) {
      localStorage.setItem('vm-external-model', externalApi.displayName(name));
    }
    renderAssignments();
    renderList();
    toast(t('assigned'));
  }

  async function refresh() {
    if (refreshing) {
      refreshQueued = true;
      return;
    }
    refreshing = true;
    const externalCheck = refreshExternal();
    renderConnection();
    renderList();
    try {
      inventory = await ollama.list();
      connection = 'connected';
      runtime = await ollama.runtime();
    } catch {
      connection = 'disconnected';
      runtime = [];
    } finally {
      await externalCheck;
      refreshing = false;
      renderLanguage();
      if (refreshQueued) {
        refreshQueued = false;
        refresh();
      }
    }
  }

  function renderDownload(job, block) {
    const name = hubElement('bdi', '', job.name);
    const label = hubElement('p', 'hub-download-label', t(job.state === 'working' ? 'downloadModel' : job.state === 'done' ? 'downloadComplete' : 'modelDownloadFailed').replace('{model}', ''));
    block.replaceChildren(name, label);
    if (job.state === 'working') {
      const progress = hubElement('progress');
      progress.setAttribute('aria-label', job.name + ' — ' + t('downloadingLayer'));
      if (job.total > 0) {
        progress.max = job.total;
        progress.value = job.completed;
      }
      const detail = [
        job.total > 0 ? t('downloadingLayer') + ' · ' + bytes(job.total - job.completed) + ' ' + t('remaining') : '',
        job.speed > 0 ? bytes(job.speed) + '/s' : '',
        job.total > 0 ? Math.floor(job.completed / job.total * 100) + '%' : job.status,
      ].filter(Boolean);
      block.append(progress, hubElement('small', '', detail.join(' · ')));
    } else {
      if (job.error) block.append(hubElement('small', '', job.error));
      const row = hubElement('div', 'hub-model-actions');
      if (job.state === 'error') {
        const retry = hubButton('retry', () => startDownload(job.name));
        retry.disabled = connection !== 'connected';
        row.append(retry);
      }
      row.append(hubButton('dismiss', () => {
        downloads.delete(job.name);
        block.remove();
        el('hubDownloads').hidden = !downloads.size;
        el('modelTag').focus();
      }));
      block.append(row);
    }
  }

  function renderDownloads() {
    for (const job of downloads.values()) renderDownload(job, job.block);
    el('hubDownloads').hidden = !downloads.size;
  }

  function recordProgress(job, event) {
    job.status = event.status;
    const tracked = event.total > 0 && Number.isFinite(event.completed);
    if (!tracked) {
      job.total = 0;
      job.speed = 0;
      return;
    }
    const now = performance.now();
    const completed = Math.min(event.total, Math.max(0, event.completed));
    if (!job.sample || job.sample.digest !== event.digest || completed < job.sample.bytes) {
      job.sample = { digest: event.digest, bytes: completed, time: now };
      job.speed = 0;
    } else if (now - job.sample.time >= 500) {
      job.speed = (completed - job.sample.bytes) * 1000 / (now - job.sample.time);
      job.sample = { digest: event.digest, bytes: completed, time: now };
    }
    job.total = event.total;
    job.completed = completed;
  }

  async function startDownload(name) {
    if (!name || connection !== 'connected' || downloads.get(name)?.state === 'working') return false;
    const block = downloads.get(name)?.block || hubElement('article', 'hub-download');
    const job = { name, state: 'working', block };
    downloads.set(name, job);
    el('downloadList').append(block);
    renderDownloads();
    renderList();
    toast(formatModelLabel('modelDownloading', name));
    try {
      await ollama.download(name, event => {
        recordProgress(job, event);
        renderDownload(job, block);
      });
      job.state = 'done';
      toast(formatModelLabel('modelDownloaded', name));
      await refresh();
    } catch (error) {
      job.state = 'error';
      job.error = error.detail;
      toast(formatModelLabel('modelDownloadFailed', name));
    } finally {
      renderDownloads();
      renderList();
    }
    return job.state === 'done';
  }

  function openDialog(title, body, trigger, action) {
    el('hubDialogTitle').textContent = title;
    el('hubDialogBody').replaceChildren(body);
    el('hubDialogConfirm').hidden = !action;
    dialogTrigger = trigger;
    dialogAction = action;
    el('hubDialog').returnValue = 'cancel';
    el('hubDialog').showModal();
  }

  async function showDetails(entry, installed, trigger) {
    const content = hubElement('div');
    const source = catalogEntry(entry.name);
    const data = fields(modelData(entry));
    const hardware = hubElement('p', 'hub-setting-note', t(runtime[1]?.value?.models?.some(item => item.name === entry.name) ? 'runningHere' : 'hardwareUnknown'));
    content.append(data, hardware);
    if (source) {
      const link = hubElement('a', '', t('origin'));
      link.href = source.url || 'https://ollama.com/library/' + source.name;
      link.target = '_blank';
      link.rel = 'noreferrer';
      content.append(link);
    }
    if (installed) {
      const row = hubElement('div', 'hub-model-actions');
      for (const role of ['conversation', 'research']) {
        const button = hubButton(role === 'research' ? 'activateResearch' : 'activateConversation', () => {
          assign(role, entry.name);
          el('hubDialog').close();
        }, role === 'conversation' ? 'hub-primary' : '');
        button.disabled = removals.has(entry.name) || roles[role] === entry.name;
        row.append(button);
      }
      content.append(row);
    }
    openDialog(entry.name, content, trigger);
    openModel = entry.name;
    if (installed && connection === 'connected') {
      try {
        const more = await ollama.details(entry.name);
        if (openModel === entry.name && content.isConnected) data.replaceWith(fields(modelData({ ...entry, details: { ...entry.details, ...more.details } })));
      } catch {
        // The installed inventory still provides the card's metadata.
      }
    }
  }

  function confirmRemove(name, trigger) {
    openDialog(formatModelLabel('removeQuestion', name), hubElement('p', '', t('removeText')), trigger, async () => {
      removals.add(name);
      renderList();
      try {
        await ollama.remove(name);
        inventory = inventory?.filter(entry => entry.name !== name);
        for (const role of Object.keys(roles)) {
          if (roles[role] !== name) continue;
          roles[role] = '';
          localStorage.setItem('vm-' + role + '-model', '');
          if (role === 'conversation') resetConversationContext();
        }
        toast(formatModelLabel('modelRemoved', name));
        await refresh();
      } catch (error) {
        toast(error.detail || formatModelLabel('removeFailed', name));
      } finally {
        removals.delete(name);
        renderLanguage();
      }
    });
  }

  function renderLanguage() {
    renderAssignments();
    renderExternal();
    el('modelSearch').placeholder = t('searchModels');
    el('modelSearch').setAttribute('aria-label', t('searchModels'));
    el('modelFilter').setAttribute('aria-label', t('allRoles'));
    el('hubTabs').setAttribute('aria-label', t('models'));
    renderConnection();
    renderDownloads();
    selectTab(activeTab);
    voiceSettings.render();
  }

  function init() {
    renderHubIcons(el('modelHub'));
    for (const role of Object.keys(roles)) {
      el(role + 'Model').onchange = event => assign(role, event.target.value);
    }
    el('refreshModels').onclick = refresh;
    el('reconnectModels').onclick = refresh;
    el('modelSearch').oninput = renderList;
    el('modelFilter').onchange = renderList;
    for (const tab of tabNames) el(tab + 'Tab').onclick = () => selectTab(tab);
    el('hubTabs').onkeydown = event => {
      const index = tabNames.indexOf(activeTab);
      const step = document.documentElement.dir === 'rtl' ? -1 : 1;
      const dest = { ArrowLeft: index - step, ArrowRight: index + step, Home: 0, End: tabNames.length - 1 }[event.key];
      if (dest === undefined) return;
      event.preventDefault();
      selectTab(tabNames[(dest + tabNames.length) % tabNames.length], true);
    };
    for (const role of ['speech', 'synthesis']) el(role + 'RoleSettings').onclick = () => selectTab('voice', true);
    el('externalModelForm').onsubmit = configureExternal;
    el('addExternalModel').onclick = () => {
      editingExternalId = '';
      showExternalForm = true;
      apiError = undefined;
      el('externalApiUrl').value = '';
      el('externalApiKey').value = '';
      el('externalModelId').value = '';
      renderExternal();
      el('externalApiUrl').focus();
    };
    el('cancelExternalForm').onclick = () => {
      editingExternalId = '';
      showExternalForm = false;
      apiError = undefined;
      renderExternal();
    };
    el('chatModelButton').onclick = event => {
      event.stopPropagation();
      setChatMenuOpen(!chatMenuOpen);
    };
    document.addEventListener('click', event => {
      if (chatMenuOpen && !el('chatModelPicker')?.contains(event.target)) {
        setChatMenuOpen(false);
      }
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && chatMenuOpen) {
        setChatMenuOpen(false);
        el('chatModelButton')?.focus();
      }
    });
    el('downloadModelForm').onsubmit = async event => {
      event.preventDefault();
      const input = el('modelTag');
      const name = input.value.trim();
      if (await startDownload(name) && input.value.trim() === name) input.value = '';
    };
    el('hubDialog').onclose = () => {
      const action = dialogAction;
      dialogAction = undefined;
      openModel = undefined;
      const focusTarget = dialogTrigger?.isConnected ? dialogTrigger : el(activeTab + 'Tab');
      focusTarget.focus();
      if (el('hubDialog').returnValue === 'remove') action?.();
    };
  }

  return { init, renderLanguage, refresh, openVoice: () => selectTab('voice', true), getModel: role => roles[role] };
})();
