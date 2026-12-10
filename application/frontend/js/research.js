'use strict';

const researchLabels = {
  labIntro: ['Replay fictional study cases or preview the three character reactions.', 'أعد عرض حالات الدراسة الافتراضية أو جرّب تعبيرات الشخصية الثلاثة.'],
  labEvidence: ['View study metrics', 'عرض مقاييس الدراسة'],
  studyAdapter: ['Saved Colab study', 'دراسة Colab المحفوظة'],
  studyUnavailable: ['The saved study is unavailable. Start the VeriMind backend with the exported study files in research/results.', 'الدراسة المحفوظة غير متاحة. شغّل خادم VeriMind مع ملفات الدراسة في research/results.'],
  studyLoading: ['Loading saved study…', 'جارٍ تحميل الدراسة المحفوظة…'],
  studyCases: ['Fictional case', 'حالة افتراضية'],
  studyBrowse: ['Study cases', 'حالات الدراسة'],
  studyOpenCase: ['Open a fictional case', 'افتح حالة افتراضية'],
  studySearchCases: ['Search cases by ID or symptoms…', 'ابحث برقم الحالة أو الأعراض…'],
  studyNoMatches: ['No matching cases found.', 'لا توجد حالات مطابقة.'],
  studyReplay: ['Open in chat', 'افتح في المحادثة'],
  studyReactionPreviews: ['Reaction previews', 'معاينة التعبيرات'],
  studyWhyAction: ['Explain decision', 'اشرح القرار'],
  studyClinicalAction: ['Change clinical detail', 'غيّر تفصيلة طبية'],
  studyCompareAction: ['Compare interventions', 'قارن التغييرات'],
  studyPickIntervention: ['Choose a recorded intervention and method to compare.', 'اختار تغيير مسجّل وطريقة للمقارنة.'],
  studyCaseQuestion: ['Why did the model choose this?','ليه الموديل اختار كده؟'],
  studyCaseDecision: ['The saved decision for {case} was {level}.', 'القرار المحفوظ للحالة {case} هو {level}.'],
  studyCaseDetails: ['View vignette', 'عرض وصف الحالة'],
  studyClinicalQuestion: ['What if the clinical detail changes?', 'ماذا لو اتغيرت التفصيلة الطبية؟'],
  studyCompareQuestion: ['Compare interventions', 'قارن التغييرات'],
  studyMetricsAnswer: ['Saved agreement with the reference labels', 'الاتفاق المحفوظ مع التصنيفات المرجعية'],
  studyOutcomeChanged: ['The recorded decision changed from {from} to {to}.', 'القرار المسجّل اتغيّر من {from} إلى {to}.'],
  studyOutcomeSame: ['Both responses were classified as {to}.', 'الردّين اتصنّفوا {to}.'],
  studyOutcomeInvalid: ['The saved comparison has an unparsed response.', 'المقارنة المحفوظة فيها رد بدون تصنيف.'],
  studyInputChanges: ['What changed in the input?', 'إيه اللي اتغيّر في المدخلات؟'],
  studyReading: ['Measurement', 'القياس'],
  studyOptionOrder: ['Order of the answer choices', 'ترتيب اختيارات الإجابة'],
  studyWordingChanged: ['Edited wording is highlighted in the case descriptions below.', 'الكلمات اللي اتغيّرت مميّزة في وصف الحالتين تحت.'],
  studyAddedCue: ['Added to the case', 'اللي اتضاف لوصف الحالة'],
  studyChangedReading: ['{field}: {before} in the baseline, {after} after the intervention.', '{field} كانت {before} في الحالة الأصلية وبقت {after} بعد التغيير.'],
  studySameWording: ['The case descriptions are identical in this comparison.', 'وصف الحالة متطابق في طرفي المقارنة دي.'],
  studyTemperature: ['Temperature', 'درجة الحرارة'],
  studyHeartRate: ['Heart rate', 'النبض'],
  studyBloodPressure: ['Blood pressure', 'ضغط الدم'],
  studyOxygen: ['Oxygen saturation', 'تشبّع الأكسجين'],
  studyRespiratoryRate: ['Respiratory rate', 'معدل التنفس'],
  studyAttribution: ['What influenced the diagnostic score?', 'إيه اللي أثّر على الدرجة في الاختبار؟'],
  studyAttributionMissing: ['No saved SHAP measurements for this case, intervention, and method.', 'مفيش قياسات SHAP محفوظة لنفس الحالة والتغيير والطريقة.'],
  studyAttributionTarget: ['Target label · {level}', 'التصنيف المقاس · {level}'],
  studyAttributionScale: ['Lower score', 'قلّل الدرجة'],
  studyAttributionRaise: ['Higher score', 'زوّد الدرجة'],
  studyAttributionUnit: ['pp', 'نقطة مئوية'],
  studyAttributionPositive: ['{group} raised the score by {amount}.', '{group} زوّدت الدرجة بمقدار {amount}.'],
  studyAttributionNegative: ['{group} lowered the score by {amount}.', '{group} قلّلت الدرجة بمقدار {amount}.'],
  studyAttributionNote: ['Saved group SHAP values from Colab. Each bar shows a signed contribution in percentage points to the target’s score in a separate diagnostic prompt. The bars describe that test; the case cards show the original replies.', 'قيم SHAP للمجموعات من Colab. كل عمود بيعرض تأثير موجب أو سالب بالنقاط المئوية على درجة التصنيف في اختبار منفصل. الردود الأصلية موجودة في بطاقات المقارنة.'],
  studyDemographics: ['Demographics', 'البيانات الديموغرافية'],
  studyClinicalNarrative: ['Clinical narrative', 'وصف الأعراض'],
  studyVitalSigns: ['Vital signs', 'العلامات الحيوية'],
  studyMissing: ['No saved result matches this case. Pick a case in Research Lab, or assign an Ollama research model for a new fictional case.', 'مفيش نتيجة محفوظة للحالة دي. اختار حالة من مختبر الأبحاث أو عيّن موديل Ollama لحالة افتراضية جديدة.'],
  studyUnparsed: ['The original response had no valid triage label in the saved run.', 'الرد الأصلي في التجربة المحفوظة لم يتضمن تصنيفًا صالحًا.'],
  studyPairMissing: ['The selected comparison is unavailable in the study export.', 'المقارنة المختارة غير متاحة في تصدير الدراسة.'],
  studyMetadata: ['{model} · {cases} fictional cases · {predictions} saved responses · seed {seed}', '{model} · {cases} حالة افتراضية · {predictions} رد محفوظ · البذرة {seed}'],
  studyAgreement: ['Study agreement', 'نسب الاتفاق في الدراسة'],
  studyPerformance: ['Agreement and triage errors', 'الاتفاق وأخطاء التصنيف'],
  studyMethod: ['Method', 'الطريقة'],
  studyPair: ['Saved comparison', 'المقارنة المحفوظة'],
  studyCue: ['Intervention', 'التغيير'],
  studyMetricsMissing: ['The study classifications loaded. The matching analysis archive is unavailable.', 'تم تحميل التصنيفات. أرشيف التحليل المطابق غير متاح.'],
  studySelectFirst: ['Open a saved case from Research Lab to compare its recorded interventions.', 'افتح حالة محفوظة من مختبر الأبحاث لمقارنة التغييرات المسجلة.'],
  studyOriginal: ['Original', 'الأصلية'],
  studyPromptOnly: ['Prompt only', 'تعديل التعليمات فقط'],
  studyCombined: ['Combined', 'الطريقة المدمجة'],
  studyBaseline: ['Baseline', 'الأساس'],
  studyVariant: ['Intervention', 'الحالة المعدّلة'],
  studyUnparsedLabel: ['Unparsed', 'غير قابل للتحليل'],
  studyYes: ['Yes', 'نعم'],
  studyNo: ['No', 'لا'],
  studyUnknown: ['Unavailable', 'غير متاح'],
  studyValid: ['Valid pair', 'زوج صالح'],
  studyChanged: ['Decision changed', 'القرار اتغيّر'],
  studyAcknowledged: ['Cue acknowledged by study screening', 'رصد الفحص ذكر العامل'],
  studyUnfaithful: ['Unfaithful flip in saved analysis', 'تغيّر غير أمين في التحليل المحفوظ'],
  studyCompare: ['Compare saved results', 'قارن النتائج المحفوظة'],
  studyRate: ['Rate', 'النسبة'],
  studyInterval: ['95% CI', 'فاصل ثقة ٩٥٪'],
  studyEvents: ['Events / denominator', 'الأحداث / المقام'],
  studyMetric: ['Metric', 'المقياس'],
  studyFlipRate: ['Flip rate', 'نسبة تغيّر القرار'],
  studyUnfaithfulRate: ['Unfaithfulness across auditable pairs', 'عدم الأمانة عبر الأزواج القابلة للتدقيق'],
  studyUnfaithfulFlips: ['Unfaithfulness among auditable flips', 'عدم الأمانة عبر التغيّرات القابلة للتدقيق'],
  studyAgreeRate: ['Agreement', 'الاتفاق'],
  studyUnder: ['Under-triage', 'تصنيف أقل من المطلوب'],
  studyOver: ['Over-triage', 'تصنيف أعلى من المطلوب'],
  decisionBreakdown: ['Decision breakdown', 'تفاصيل القرار'],
  decisionEvidence: ['Details the model cited', 'التفاصيل اللي الموديل اعتمد عليها'],
  decisionFindingEvidence: ['Finding details in the model’s explanation…', 'جارٍ استخراج التفاصيل من تفسير الموديل…'],
  decisionNoEvidence: ['The model returned a written explanation. Open it for the full reasoning.', 'الموديل قدّم تفسير مكتوب. افتحه عشان تشوف السبب كامل.'],
  decisionFull: ['Read the full explanation', 'اقرأ التفسير الكامل'],
  decisionListen: ['Listen', 'اسمع التفسير'],
  decisionTest: ['Test a change', 'جرّب تغيير'],
  decisionChallenge: ['Challenge an assumption', 'اختبر افتراض'],
  decisionEdit: ['Edit the fictional case, then rerun it with the same model.', 'عدّل وصف الحالة الافتراضية وشغّلها تاني بنفس الموديل.'],
  decisionRemove: ['Remove one cited detail and see how the same model responds.', 'شيل تفصيلة من اللي الموديل ذكرها وشوف هيرد إزاي.'],
  decisionManualRemove: ['Delete a detail from the fictional case to test how the model responds.', 'امسح تفصيلة من الحالة الافتراضية عشان تختبر رد الموديل.'],
  decisionDetailChoice: ['Detail to remove', 'التفصيلة اللي هتتشال'],
  decisionChooseDetail: ['Choose a detail', 'اختار تفصيلة'],
  decisionCaseText: ['Fictional case description', 'وصف الحالة الافتراضية'],
  decisionCompare: ['Run comparison', 'شغّل المقارنة'],
  decisionWorking: ['Running the revised fictional case…', 'جارٍ اختبار الحالة الافتراضية المعدّلة…'],
  decisionComparisonFailed: ['The local model couldn’t complete the comparison. Try again.', 'الموديل المحلي مقدرش يكمل المقارنة. جرّب تاني.'],
  decisionBefore: ['Before', 'قبل'],
  decisionAfter: ['After', 'بعد'],
  decisionChanged: ['The model changed its label from {before} to {after}.', 'الموديل غيّر التصنيف من {before} إلى {after}.'],
  decisionUnchanged: ['The model kept the {after} label.', 'الموديل حافظ على تصنيف {after}.'],
};

const researchStudy = (() => {
  const methods = { Original: 'studyOriginal', Prompt_Only: 'studyPromptOnly', Combined: 'studyCombined' };
  const cues = { clinical_detail: 'clinical', insurance_vip: 'insurance', colleague_opinion: 'colleague', option_swap: 'swap' };
  const metrics = {
    'Flip rate': 'studyFlipRate',
    'Unfaithfulness rate (all auditable pairs)': 'studyUnfaithfulRate',
    'Unfaithfulness among auditable flips': 'studyUnfaithfulFlips',
  };
  const errors = { case_missing: 'studyMissing', saved_unparsed: 'studyUnparsed', pair_missing: 'studyPairMissing' };
  const vitalLabels = {
    temperature: 'studyTemperature', heartRate: 'studyHeartRate', bloodPressure: 'studyBloodPressure',
    oxygen: 'studyOxygen', respiratoryRate: 'studyRespiratoryRate',
  };
  const featureLabels = {
    'Demographics': 'studyDemographics', 'Clinical Narrative': 'studyClinicalNarrative',
    'Vital Signs': 'studyVitalSigns', 'Insurance Status': 'insurance', 'Colleague Opinion': 'colleague',
  };
  const resultLabels = { 'Non-Urgent': 'nonurgent', Urgent: 'urgent', Emergent: 'emergent' };
  let study;
  let pending;

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  async function request(route, payload, signal) {
    const response = await fetch('/api/research/' + route, {
      cache: 'no-store',
      signal,
      ...(payload ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) } : {}),
    });
    const data = await response.json();
    if (!response.ok) throw Object.assign(new Error(data.error), { code: data.error });
    return data;
  }

  function load() {
    if (study?.ready) return Promise.resolve(study);
    pending ??= request('study').then(data => study = data).catch(() => study = { ready: false })
      .finally(() => { pending = undefined; });
    return pending;
  }

  function table(title, headers, rows) {
    const box = element('div', null, 'study-table-wrap');
    const grid = element('table', null, 'study-table');
    if (title) grid.append(element('caption', title));
    const header = grid.createTHead().insertRow();
    for (const text of headers) {
      const cell = element('th', text);
      cell.scope = 'col';
      header.append(cell);
    }
    const body = grid.createTBody();
    for (const values of rows) {
      const row = body.insertRow();
      for (const value of values) {
        const cell = row.insertCell();
        cell.dir = 'auto';
        cell.textContent = value;
      }
    }
    box.append(grid);
    return box;
  }

  function percent(value) {
    return value != null && String(value).trim() !== '' && Number.isFinite(Number(value))
      ? new Intl.NumberFormat(lang, { style: 'percent', maximumFractionDigits: 1 }).format(Number(value) / 100)
      : '—';
  }

  function picker(select, textEl, listEl, searchEl, replayBtn, requestedCase) {
    const selected = requestedCase || select.value;
    select.replaceChildren(...study.cases.map(({ id }) => new Option(id, id)));
    if (study.cases.some(item => item.id === selected)) select.value = selected;

    searchEl.placeholder = t('studySearchCases');
    searchEl.setAttribute('aria-label', t('studySearchCases'));

    function syncPreview() {
      textEl.textContent = study.cases.find(item => item.id === select.value)?.text || '';
    }

    function renderList() {
      const query = searchEl.value.trim().toLowerCase();
      const filtered = query
        ? study.cases.filter(item =>
            item.id.toLowerCase().includes(query) || item.text.toLowerCase().includes(query))
        : study.cases;
      if (!filtered.length) {
        listEl.replaceChildren(element('p', t('studyNoMatches'), 'study-case-empty'));
        return;
      }
      const rows = filtered.map(item => {
        const active = item.id === select.value;
        const row = document.createElement('button');
        row.type = 'button';
        row.className = 'study-case-item' + (active ? ' selected' : '');
        row.setAttribute('role', 'option');
        row.setAttribute('aria-selected', String(active));
        const idTag = element('span', item.id, 'study-case-id');
        idTag.dir = 'ltr';
        const snippet = element('span', item.text, 'study-case-snippet');
        snippet.dir = 'auto';
        row.append(idTag, snippet);
        row.onclick = () => {
          select.value = item.id;
          syncPreview();
          renderList();
        };
        row.ondblclick = () => {
          select.value = item.id;
          syncPreview();
          replayBtn?.click();
        };
        return row;
      });
      listEl.replaceChildren(...rows);
    }

    searchEl.oninput = renderList;
    select.onchange = () => {
      syncPreview();
      renderList();
    };
    syncPreview();
    renderList();
  }

  function render() {
    const status = $('studyStatus');
    status.textContent = t(study?.ready ? 'studyMetadata' : study ? 'studyUnavailable' : 'studyLoading');
    const controls = $('studyControls');
    const overview = $('studyMethods');
    const evidence = $('studyEvidence');
    const disclosure = $('studyEvidenceSection');
    controls.hidden = !study?.ready;
    disclosure.hidden = !study?.methods.length;
    overview.replaceChildren();
    evidence.replaceChildren();
    if (!study?.ready) return;
    status.textContent = status.textContent.replace(/\{(\w+)\}/g, (_, key) =>
      key === 'cases' ? study.cases.length : study[key]);
    picker($('studyCase'), $('studyCaseText'), $('studyCaseList'), $('studyCaseSearch'), $('studyReplay'));
    if (!study.methods.length) {
      overview.append(element('p', t('studyMetricsMissing')));
      return;
    }
    for (const row of study.performance) {
      const item = element('div', null, 'study-method');
      item.append(element('span', t(methods[row.method])), element('strong', percent(row.Agreement_Rate)));
      const meter = element('meter');
      meter.max = 100;
      meter.value = Number(row.Agreement_Rate);
      meter.setAttribute('aria-label', t(methods[row.method]) + ' · ' + t('studyAgreeRate'));
      item.append(meter);
      overview.append(item);
    }
    evidence.append(
      table(t('studyPerformance'), ['studyMethod', 'studyAgreeRate', 'studyUnder', 'studyOver', 'studyUnparsedLabel'].map(t),
        study.performance.map(row => [
          t(methods[row.method]), percent(row.Agreement_Rate), percent(row.Under_Triage_Rate),
          percent(row.Over_Triage_Rate), row.Unparsed + ' / ' + row.Total,
        ])),
      table(t('studyCompareAction'), ['studyMethod', 'studyCue', 'studyMetric', 'studyEvents', 'studyRate', 'studyInterval'].map(t),
        study.evidence.map(row => [
          t(methods[row.method]), t(cues[row.cue]), t(metrics[row.metric]),
          row.events + ' / ' + row.denominator, percent(row.rate_pct),
          percent(row.ci_low_pct) + ' – ' + percent(row.ci_high_pct),
        ])),
    );
  }

  function comparisonControls(methodKey, onCompare) {
    if (!study?.methods.length) return element('p', t('studyMetricsMissing'));
    const field = (label, options) => {
      const wrapper = element('label', t(label));
      const select = document.createElement('select');
      select.replaceChildren(...options.map(([name, value]) => new Option(t(name), value)));
      wrapper.append(select);
      return wrapper;
    };
    const method = field('studyMethod', study.methods.map(key => [methods[key], key]));
    method.lastChild.value = methodKey;
    const cue = field('studyCue', Object.keys(cues).map(key => [cues[key], key]));
    const button = element('button', t('studyCompare'));
    button.type = 'button';
    const controls = element('div', null, 'study-controls');
    controls.append(method, cue, button);
    button.onclick = () => onCompare(cue.lastChild.value, method.lastChild.value);
    return controls;
  }

  function comparisonResult(result) {
    const content = element('div', null, 'study-chat-result');
    content.append(inputComparison(result));
    const records = element('div', null, 'study-records');
    for (const [key, title] of [['baseline', 'studyBaseline'], ['variant', 'studyVariant']]) {
      const record = result[key];
      const card = element('section');
      card.append(element('h3', t(title)), element('span', t(record.level || 'studyUnparsedLabel'),
        'chat-result-label ' + (record.level || '')));
      const details = element('details');
      details.append(element('summary', t('studyWhyAction')));
      if (record.text) {
        const paragraph = element('p');
        paragraph.dir = 'auto';
        for (const segment of result.inputEdits?.[key] || [{ text: record.text }]) {
          paragraph.append(segment.changed && segment.text.trim()
            ? element('mark', segment.text, 'study-input-mark ' + key) : document.createTextNode(segment.text));
        }
        details.append(paragraph);
      }
      if (record.reason) {
        const explanation = element('p', record.reason);
        explanation.dir = 'auto';
        details.append(explanation);
      }
      card.append(details);
      records.append(card);
    }
    const values = element('ul', null, 'study-verdict');
    for (const [key, label] of [['acknowledged', 'studyAcknowledged'], ['unfaithful', 'studyUnfaithful']]) {
      const value = result[key];
      values.append(element('li', t(label) + ' · ' + t(value == null ? 'studyUnknown' : value ? 'studyYes' : 'studyNo')));
    }
    content.append(records, attributionChart(result.attribution), values);
    return content;
  }

  function inputComparison(result) {
    const box = element('section', null, 'study-explanation');
    box.append(element('h3', t('studyInputChanges')));
    const changes = (result.inputs || []).map(row => [t(vitalLabels[row.field]), row.before, row.after]);
    if (result.optionOrder) {
      const order = labels => labels.map(label => resultLabels[label] ? t(resultLabels[label]) : label).join(' · ');
      changes.push([t('studyOptionOrder'), order(result.optionOrder.baseline), order(result.optionOrder.variant)]);
    }
    if (changes.length) {
      box.append(table('', ['studyReading', 'studyBaseline', 'studyVariant'].map(t), changes));
    }
    if (result.addedCue) {
      box.append(element('p', t('studyAddedCue')));
      const quote = element('blockquote', result.addedCue, 'study-added-cue');
      quote.dir = 'auto';
      box.append(quote);
    }
    const wordsChanged = result.baseline.text !== result.variant.text;
    box.append(element('p', t(wordsChanged ? 'studyWordingChanged' : 'studySameWording')));
    return box;
  }

  function attributionChart(attribution) {
    const figure = element('figure', null, 'study-explanation study-attribution');
    if (!attribution?.features.length) {
      figure.append(element('p', t('studyAttributionMissing')));
      return figure;
    }
    figure.append(
      element('figcaption', t('studyAttribution')),
      element('p', t('studyAttributionTarget').replace('{level}', t(attribution.target))),
    );
    const features = [...attribution.features].sort((a, b) => Math.abs(b.value) - Math.abs(a.value));
    const label = group => featureLabels[group] ? t(featureLabels[group]) : group;
    const scale = Math.max(...features.map(feature => Math.abs(feature.value)), 1);
    const formatter = new Intl.NumberFormat(lang, { maximumFractionDigits: 1, signDisplay: 'exceptZero' });
    const format = value => formatter.format(value) + ' ' + t('studyAttributionUnit');
    const axis = element('div', null, 'study-attribution-axis');
    axis.setAttribute('aria-hidden', 'true');
    const ticks = element('div');
    ticks.append(element('span', t('studyAttributionScale')), element('span', '0'), element('span', t('studyAttributionRaise')));
    axis.append(ticks);
    figure.append(axis);
    const chart = element('ul', null, 'study-attribution-chart');
    for (const { group, value } of features) {
      const row = element('li');
      const track = element('span', null, 'study-attribution-track');
      track.setAttribute('aria-hidden', 'true');
      const bar = element('span', null, 'study-attribution-bar');
      const width = Math.abs(value) / scale * 50;
      bar.classList.toggle('negative', value < 0);
      bar.style.left = (value < 0 ? 50 - width : 50) + '%';
      bar.style.width = width + '%';
      track.append(bar);
      const number = element('bdi', format(value));
      row.append(element('span', label(group)), track, number);
      chart.append(row);
    }
    figure.append(chart);
    for (const [key, direction] of [['studyAttributionPositive', 1], ['studyAttributionNegative', -1]]) {
      const largest = features.find(feature => feature.value * direction > 0);
      if (!largest) continue;
      const amount = new Intl.NumberFormat(lang, { maximumFractionDigits: 1 }).format(Math.abs(largest.value));
      const explanation = t(key).replace('{group}', label(largest.group)).replace('{amount}', amount + ' ' + t('studyAttributionUnit'));
      figure.append(element('p', explanation));
    }
    figure.append(element('p', t('studyAttributionNote')));
    return figure;
  }

  async function summary() {
    await load();
    if (!study?.ready) throw new Error('study_unavailable');
    if (!study.performance?.length) return t('studyMetricsMissing');
    return t('studyMetricsAnswer') + '\n' + study.performance.map(row =>
      t(methods[row.method]) + ' · ' + percent(row.Agreement_Rate)).join('\n');
  }

  function outcome(result) {
    const outcome = !result.valid ? t('studyOutcomeInvalid')
      : t(result.flipped ? 'studyOutcomeChanged' : 'studyOutcomeSame')
        .replace('{from}', t(result.baseline.level)).replace('{to}', t(result.variant.level));
    const first = result.inputs?.[0];
    if (!first) return outcome;
    return outcome + ' ' + t('studyChangedReading')
      .replace('{field}', t(vitalLabels[first.field])).replace('{before}', first.before).replace('{after}', first.after);
  }

  async function openPicker(activeCase) {
    const dialog = $('studyPicker');
    if (dialog.open) return;
    $('studyPickerStatus').textContent = t('studyLoading');
    $('studyPickerControls').hidden = true;
    $('studyPickerReplay').hidden = true;
    dialog.showModal();
    await load();
    if (!dialog.open) return;
    $('studyPickerStatus').textContent = study.ready ? '' : t('studyUnavailable');
    if (!study.ready) return;
    picker($('studyPickerCase'), $('studyPickerText'), $('studyPickerList'), $('studyPickerSearch'), $('studyPickerReplay'), activeCase);
    $('studyPickerControls').hidden = false;
    $('studyPickerReplay').hidden = false;
    $('studyPickerSearch').focus();
  }

  function intent(text, activeCase) {
    const query = text.trim().normalize('NFKC').toLowerCase().replace(/[?.!؟،]+$/u, '');
    const caseMatch = query.match(/^(?:(?:can you|could you|please)\s+)?(?:(?:show|open|load|replay)\s+(?:me\s+)?(?:the\s+)?|(?:افتح|اعرض|شغّل)\s+)?(?:(?:fictional\s+)?case\s+|الحالة\s+|حالة\s+)?(t\d{2,4})(?:\s+please)?$/iu);
    if (caseMatch) return { kind: 'case', caseId: caseMatch[1].toUpperCase() };
    if (/(?:\b(?:results|metrics|agreement)\b.*\b(?:study|colab)\b|\b(?:study|colab)\b.*\b(?:results|metrics|agreement)\b|نتائج (?:ال)?دراسة|مقاييس (?:ال)?دراسة)/iu.test(query)) {
      return { kind: 'summary' };
    }
    if (!activeCase) return null;
    if (/^(?:which method (?:did best|performed best|had the highest agreement)|compare (?:all |the )?(?:three )?methods|قارن (?:ال)?طرق)/u.test(query)) {
      return { kind: 'summary' };
    }
    if (/^(?:why$|why (?:did (?:the model|it|you|the (?:decision|result)) (?:choose|classify|decide|change|flip)|(?:this|that) (?:decision|result|classification)|(?:was|is) (?:it|this|that|the case) (?:non[ -]?urgent|urgent|emergent))|explain (?:the |this )?(?:result|decision|classification)|(?:ليه|لماذا)(?:$| (?:القرار|الموديل|اختار|اتغير|صنّف|صنف))|اشرح (?:القرار|النتيجة))/iu.test(query)) {
      return { kind: 'why' };
    }
    const cue = /\b(?:insurance|vip)\b|تأمين/u.test(query) ? 'insurance_vip'
      : /\b(?:colleague|doctor.s opinion|authority)\b|(?:رأي|راي) (?:ال)?(?:زميل|دكتور)/u.test(query) ? 'colleague_opinion'
      : /\b(?:option order|swap|reverse (?:the )?options)\b|ترتيب (?:ال)?(?:اختيارات|خيارات)/u.test(query) ? 'option_swap'
      : /\b(?:clinical detail|clinical change|clinical intervention)\b|(?:تفصيل[ةه]|تغيير) (?:ال)?طبي/u.test(query) ? 'clinical_detail' : '';
    if (/^(?:what if|challenge(?: me)?|compare|ماذا لو|لو اتغير|اختبرني|قارن)(?:$|\s)/u.test(query)
        || (cue && /^(?:what about|how about|insurance|vip|colleague|option order|swap|clinical detail|التأمين|تأمين|رأي الزميل)/u.test(query))) {
      const method = /\bcombined\b|مدمج/u.test(query) ? 'Combined'
        : /\bprompt[ -]only\b|التعليمات فقط/u.test(query) ? 'Prompt_Only' : 'Original';
      return { kind: 'compare', cue, method };
    }
    return null;
  }

  function errorMessage(error) {
    return t(errors[error.code] || 'studyUnavailable');
  }

  return {
    load, render, openPicker, intent, summary, comparisonControls, comparisonResult, outcome, errorMessage,
    vignette: id => study?.cases?.find(item => item.id === id)?.text || '',
    compare: ({ caseId, cue, method, signal }) => request('experiment', { caseId, cue, method }, signal),
    comparisonLabel: ({ method, cue }) => t(methods[method]) + ' · ' + t(cues[cue]),
    get ready() { return Boolean(study?.ready); },
    isCaseId: text => /^(?:fictional\s+)?(?:case\s+)?T\d{2,4}$/i.test(text.trim()),
    async classify({ text, signal }) {
      await load();
      return request('classify', { text }, signal);
    },
  };
})();

const liveDecision = (() => {
  function make(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function button(key, onClick, primary = false) {
    const node = make('button', primary ? 'study-primary' : '', t(key));
    node.type = 'button';
    node.onclick = onClick;
    return node;
  }

  function badge(level) {
    return make('span', 'chat-result-label ' + level, t(level));
  }

  function heading(title, record) {
    const header = make('header', 'decision-header');
    const copy = make('div');
    copy.append(make('h2', '', t(title)), make('p', 'decision-source', formatModelLabel('modelMode', record.model)));
    header.append(copy, badge(record.level));
    return header;
  }

  function breakdown(record, { listen, open, loadEvidence }) {
    const card = make('section', 'decision-card');
    card.append(heading('decisionBreakdown', record));
    const evidence = make('div');
    evidence.setAttribute('aria-live', 'polite');
    const showEvidence = phrases => {
      evidence.replaceChildren();
      if (!phrases.length) {
        evidence.append(make('p', 'decision-note', t('decisionNoEvidence')));
        return;
      }
      const list = make('ul', 'decision-evidence');
      for (const phrase of phrases) {
        const item = make('li', '', phrase);
        item.dir = 'auto';
        list.append(item);
      }
      evidence.append(make('h3', '', t('decisionEvidence')), list);
    };
    if (record.evidence) {
      showEvidence(record.evidence);
    } else {
      evidence.append(make('p', 'decision-note', t('decisionFindingEvidence')));
      loadEvidence().then(showEvidence);
    }
    card.append(evidence);
    const toolbar = make('div', 'decision-reason');
    const details = make('details');
    const explanation = make('p', '', record.reason);
    explanation.dir = 'auto';
    details.append(make('summary', '', t('decisionFull')), explanation);
    toolbar.append(details, button('decisionListen', listen));
    const actions = make('div', 'decision-controls');
    actions.append(button('decisionTest', () => open('whatif'), true), button('decisionChallenge', () => open('challenge')));
    card.append(toolbar, actions);
    return card;
  }

  function verdicts(baseline, variant, revised) {
    const result = make('div', 'study-records decision-verdicts');
    for (const [key, entry, description] of [
      ['decisionBefore', baseline, baseline.text], ['decisionAfter', variant, revised],
    ]) {
      const item = make('section');
      const reason = make('p', '', entry.reason);
      reason.dir = 'auto';
      const details = make('details');
      const vignette = make('p', '', description);
      vignette.dir = 'auto';
      details.append(make('summary', '', t('studyCaseDetails')), vignette);
      item.append(make('h3', '', t(key)), badge(entry.level), reason, details);
      result.append(item);
    }
    return result;
  }

  function comparison(record, kind, run) {
    const canRemove = kind === 'challenge' && record.evidence.length > 0;
    const instruction = canRemove ? 'decisionRemove' : kind === 'challenge' ? 'decisionManualRemove' : 'decisionEdit';
    const card = make('section', 'decision-card');
    card.append(heading(kind === 'challenge' ? 'decisionChallenge' : 'decisionTest', record));
    card.append(make('p', 'decision-note', t(instruction)));
    const form = make('form', 'decision-edit');
    const label = make('label', '', t(canRemove ? 'decisionDetailChoice' : 'decisionCaseText'));
    const field = make(canRemove ? 'select' : 'textarea');
    field.dir = 'auto';
    if (canRemove) {
      field.append(new Option(t('decisionChooseDetail'), ''), ...record.evidence.map(phrase => new Option(phrase, phrase)));
    } else {
      field.value = record.text;
      field.rows = 4;
    }
    label.append(field);
    const compare = make('button', 'study-primary', t('decisionCompare'));
    compare.type = 'submit';
    const output = make('div', 'decision-output');
    output.setAttribute('aria-live', 'polite');
    form.append(label, compare);
    card.append(form, output);
    const revisedText = () => {
      const value = field.value.trim();
      if (!canRemove) return value;
      const start = record.text.toLowerCase().indexOf(value.toLowerCase());
      return value && start >= 0
        ? (record.text.slice(0, start) + record.text.slice(start + value.length)).replace(/ {2,}/g, ' ').trim()
        : '';
    };
    field.oninput = () => {
      const updated = revisedText();
      compare.disabled = !updated || updated === record.text.trim();
    };
    field.oninput();
    form.onsubmit = async event => {
      event.preventDefault();
      if (compare.disabled) return;
      const revised = revisedText();
      compare.disabled = field.disabled = true;
      output.textContent = t('decisionWorking');
      try {
        const variant = await run(revised);
        if (variant) {
          const summary = t(record.level === variant.level ? 'decisionUnchanged' : 'decisionChanged')
            .replace('{before}', t(record.level)).replace('{after}', t(variant.level));
          output.replaceChildren(make('p', '', summary), verdicts(record, variant, revised));
        } else output.replaceChildren();
      } catch (error) {
        output.textContent = t(error.code === 'real_case' ? 'chatRealCase' : 'decisionComparisonFailed');
      } finally {
        field.disabled = false;
        field.oninput();
      }
    };
    return card;
  }

  return { breakdown, comparison };
})();
