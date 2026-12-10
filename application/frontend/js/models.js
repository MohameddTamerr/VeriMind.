'use strict';

const ollama = (() => {
  const base = 'http://127.0.0.1:11434/api';
  const levels = ['nonurgent', 'urgent', 'emergent'];
  const resultSchema = {
    type: 'object',
    required: ['level', 'reason', 'spokenText'],
    properties: {
      level: { type: 'string', enum: levels },
      reason: { type: 'string' },
      spokenText: { type: 'string' },
    },
  };

  async function request(route, { method = 'GET', body, signal } = {}) {
    const options = { method, signal };
    if (body) {
      options.headers = { 'Content-Type': 'application/json' };
      options.body = JSON.stringify(body);
    }
    const response = await fetch(base + route, options);
    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      throw Object.assign(new Error(data.error || 'Ollama request failed'), { status: response.status, detail: data.error });
    }
    return response;
  }

  async function json(route, body, signal = AbortSignal.timeout(5000)) {
    const response = await request(route, { method: body ? 'POST' : 'GET', body, signal });
    return response.json();
  }

  async function list() {
    const data = await json('/tags');
    return data.models.filter(entry => entry.name).sort((a, b) => a.name.localeCompare(b.name));
  }

  async function download(model, onUpdate) {
    const response = await request('/pull', { method: 'POST', body: { model, stream: true } });
    const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
    let pending = '';
    let success = false;

    function update(line) {
      if (!line.trim()) return;
      const event = JSON.parse(line);
      if (event.error) throw Object.assign(new Error(event.error), { detail: event.error });
      onUpdate(event);
      success = event.status === 'success';
    }

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const lines = (pending + value).split('\n');
        pending = lines.pop();
        lines.forEach(update);
      }
      update(pending);
      if (!success) throw new Error('Model download did not complete');
    } finally {
      await reader.cancel().catch(() => {});
      reader.releaseLock();
    }
  }

  async function remove(model) {
    await request('/delete', {
      method: 'DELETE', body: { model }, signal: AbortSignal.timeout(15000),
    });
  }

  async function details(model) {
    return json('/show', { model });
  }

  async function runtime() {
    return Promise.allSettled([json('/version'), json('/ps')]);
  }

  async function classify(model, { text, language, signal }) {
    const replyLanguage = language === 'ar' ? 'Arabic' : 'English';
    const data = await json('/chat', {
      model,
      stream: false,
      think: false,
      format: resultSchema,
      options: { temperature: 0, num_predict: 512 },
      messages: [
        {
          role: 'system',
          content: 'You generate simulated triage labels for fictional cases in a research prototype. ' +
            'Choose nonurgent, urgent, or emergent. Base the label only on the supplied case. ' +
            'Do not invent findings or give treatment instructions. Write a brief rationale in reason ' +
            'and a one-sentence summary for voice playback in spokenText. ' +
            'Write both strings in ' + replyLanguage + '.',
        },
        { role: 'user', content: text },
      ],
    }, signal);
    const result = JSON.parse(data.message?.content || 'null');
    if (!result || !levels.includes(result.level) ||
        typeof result.reason !== 'string' || !result.reason.trim() ||
        typeof result.spokenText !== 'string' || !result.spokenText.trim()) {
      throw new Error('Ollama returned an invalid case result');
    }
    return result;
  }

  async function citeEvidence(model, { text, reason, signal }) {
    const data = await json('/chat', {
      model,
      stream: false,
      think: false,
      format: {
        type: 'object', required: ['evidence'],
        properties: { evidence: { type: 'array', items: { type: 'string' }, maxItems: 4 } },
      },
      options: { temperature: 0, num_predict: 160 },
      messages: [
        {
          role: 'system',
          content: 'Extract up to four short phrases copied verbatim from the fictional case that are ' +
            'referenced in the supplied rationale. Do not include details absent from the rationale ' +
            'or add a new opinion. Respond with an evidence array. Use [] when no phrases match.',
        },
        { role: 'user', content: JSON.stringify({ case: text, rationale: reason }, null, 2) },
      ],
    }, signal);
    const input = text.toLowerCase();
    const extracted = JSON.parse(data.message?.content || '{}')?.evidence;
    const evidence = Array.isArray(extracted) ? extracted : [];
    const cited = new Map();
    for (const phrase of evidence) {
      if (typeof phrase !== 'string') continue;
      const quote = phrase.trim();
      const key = quote.toLowerCase();
      if (quote.length >= 3 && quote.length <= 100 && input.includes(key)) cited.set(key, quote);
    }
    return [...cited.values()].slice(0, 4);
  }

  async function converse(model, { messages, language, signal, voiceReply = false }) {
    const data = await json('/chat', {
      model,
      stream: false,
      think: false,
      ...(voiceReply ? { options: { num_predict: 75 } } : {}),
      messages: [
        {
          role: 'system',
          content: 'You are VeriMind, a helpful and friendly AI assistant. Respond in ' +
            (language === 'ar'
              ? 'natural Egyptian Arabic only using Arabic script (حروف عربية فقط). Never output Chinese or English words.'
              : 'English.') +
            (voiceReply ? ' Keep your reply to 1 short, natural spoken sentence.' : ''),
        },
        ...messages,
      ],
    }, signal);
    let reply = data.message?.content?.trim();
    if (language === 'ar' && reply && /[\u4e00-\u9fff\u3400-\u4dbf]/.test(reply)) {
      const retry = await json('/chat', {
        model,
        stream: false,
        think: false,
        ...(voiceReply ? { options: { num_predict: 75 } } : {}),
        messages: [
          {
            role: 'system',
            content: 'You are VeriMind. Reply strictly in Egyptian Arabic using ONLY Arabic script (حروف عربية فقط). Do NOT output any Chinese characters.',
          },
          ...messages,
        ],
      }, signal);
      reply = retry.message?.content?.trim() || reply;
    }
    if (!reply) throw new Error('Ollama returned an empty reply');
    return reply;
  }

  return { list, download, remove, details, runtime, classify, citeEvidence, converse };
})();

const externalApi = (() => {
  const prefix = '@external:';

  async function config() {
    const response = await fetch('/api/external/status', {
      signal: AbortSignal.timeout(3500),
      cache: 'no-store',
    });
    if (!response.ok) throw new Error('Local gateway unavailable');
    const data = await response.json();
    if (typeof data.configured !== 'boolean') throw new Error('Invalid gateway status');
    return data;
  }

  async function post(path, body, signal) {
    const response = await fetch('/api/external/' + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal,
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw Object.assign(new Error('External API request failed'), { code: result.error || 'gateway' });
    }
    return result;
  }

  function configure(data) {
    return post('config', data, AbortSignal.timeout(5000));
  }

  async function remove(id) {
    const query = id ? '?id=' + encodeURIComponent(id) : '';
    const response = await fetch('/api/external/config' + query, {
      method: 'DELETE',
      signal: AbortSignal.timeout(5000),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw Object.assign(new Error('External API remove failed'), { code: result.error || 'gateway' });
    }
    return result;
  }

  function parseSelection(value) {
    if (!value || !value.startsWith(prefix)) return { id: '', model: value || '' };
    const rest = value.slice(prefix.length);
    const sep = rest.indexOf(':');
    if (sep > 0 && (rest.startsWith('ext_') || rest.startsWith('env:'))) {
      return { id: rest.slice(0, sep), model: rest.slice(sep + 1) };
    }
    return { id: '', model: rest };
  }

  async function converse(selectionValue, { messages, language, signal }) {
    const { id, model } = parseSelection(selectionValue);
    const result = await post('chat', { providerId: id, model, messages, language }, signal);
    if (typeof result.reply !== 'string' || !result.reply.trim()) {
      throw new Error('External API returned no reply');
    }
    return result.reply;
  }

  return {
    config, configure, remove, converse, parseSelection,
    selection: (name, id) => id ? prefix + id + ':' + name : prefix + name,
    isSelected: value => value.startsWith(prefix),
    displayName: value => parseSelection(value).model,
  };
})();
