(() => {
  'use strict';
  const legacyKey = 'practice-phone-active-skill-v1';
  const completionKey = 'practice-phone-skills-complete-v1';
  const prefix = 'practice-phone-lesson-progress-v2:';
  const migratedKey = prefix + 'migrated';
  const activeKey = id => prefix + 'active:' + id;
  const doneKey = id => prefix + 'done:' + id;
  const ids = Array.from({length: 104}, (_, i) => i + 1);
  const validId = id => Number.isInteger(id) && id >= 1 && id <= 104;
  const cache = new Map();
  const pending = new Map();

  // Fall back to in-tab state if storage is unavailable or out of space. The
  // normal path reads current localStorage on every lookup, including other tabs.
  function get(key) {
    if (pending.has(key)) return pending.get(key);
    try {
      const value = window.localStorage.getItem(key);
      cache.set(key, value);
      return value;
    } catch {
      return cache.get(key) ?? null;
    }
  }
  function put(key, value) {
    cache.set(key, value);
    try {
      if (value === null) window.localStorage.removeItem(key);
      else window.localStorage.setItem(key, value);
      pending.delete(key);
    } catch {
      pending.set(key, value);
    }
  }
  function decode(key) {
    try { return JSON.parse(get(key)); } catch { return null; }
  }
  function checkpoint(value) {
    if (!value || !validId(value.id) || typeof value.title !== 'string' ||
        !value.title.trim() || value.title.length > 200 || !Number.isInteger(value.step) ||
        !Number.isInteger(value.total) || value.total < 1 || value.total > 8 ||
        value.step < 0 || value.step >= value.total || (value.id > 100 && value.total !== 2)) return null;
    const {id, title, step, total} = value;
    return {id, title, step, total};
  }
  function migrate() {
    if (get(migratedKey) === '1') return;
    const prior = checkpoint(decode(legacyKey));
    if (prior && !get(activeKey(prior.id))) {
      put(activeKey(prior.id), JSON.stringify({...prior, updatedAt: 0}));
    }
    put(migratedKey, '1');
  }
  function entries() {
    migrate();
    const out = [];
    for (const id of ids) {
      const stored = decode(activeKey(id));
      const entry = checkpoint(stored);
      if (entry && entry.id === id) {
        const updatedAt = Number.isSafeInteger(stored.updatedAt) && stored.updatedAt >= 0 ? stored.updatedAt : 0;
        out.push({entry, updatedAt});
      }
    }
    return out.sort((a, b) => b.updatedAt - a.updatedAt || a.entry.id - b.entry.id);
  }
  function list() { return entries().map(row => row.entry); }
  function read(id) {
    if (id === undefined) return list()[0] || null;
    if (!validId(id)) return null;
    migrate();
    const entry = checkpoint(decode(activeKey(id)));
    return entry?.id === id ? entry : null;
  }
  function completed() {
    const prior = decode(completionKey);
    // Individual markers make completion monotonic even if two tabs write
    // different finishes to the legacy completion array nearly simultaneously.
    const done = new Set(Array.isArray(prior) ? prior.filter(validId) : []);
    for (const id of ids) if (get(doneKey(id)) === '1') done.add(id);
    return [...done];
  }
  function syncLegacy() {
    const latest = read();
    put(legacyKey, latest ? JSON.stringify(latest) : null);
  }
  function notify() { window.dispatchEvent(new Event('sage-progress-change')); }
  // A separate, presentation-only list of completion times recorded from now
  // on, so My progress can show "Recently completed". Older completions have no
  // stored time and are never given one.
  const historyKey = 'sage-progress-history-v1';
  function recordHistory(id) {
    try {
      const prior = JSON.parse(window.localStorage.getItem(historyKey) || '[]');
      const list = (Array.isArray(prior) ? prior : []).filter(h => h && !(h.d === 'iphone' && h.id === id));
      list.unshift({d: 'iphone', id, at: Date.now()});
      window.localStorage.setItem(historyKey, JSON.stringify(list.slice(0, 30)));
    } catch { /* optional */ }
  }

  window.SageLessonProgress = {
    read,
    list,
    completed,
    save(value) {
      const entry = checkpoint(value);
      if (!entry) return;
      const recent = entries()[0]?.updatedAt || 0;
      // Keep a reliable recency order even when two saves land in the same ms.
      const updatedAt = Math.max(Date.now(), Math.min(Number.MAX_SAFE_INTEGER, recent + 1));
      put(activeKey(entry.id), JSON.stringify({...entry, updatedAt}));
      syncLegacy();
      notify();
    },
    clear(id) {
      if (!validId(id)) return;
      migrate();
      put(activeKey(id), null);
      syncLegacy();
      notify();
    },
    complete(id) {
      if (!validId(id)) return;
      migrate();
      put(doneKey(id), '1');
      put(completionKey, JSON.stringify(completed()));
      put(activeKey(id), null);
      recordHistory(id);
      syncLegacy();
      notify();
    }
  };

  window.addEventListener('storage', event => {
    if (event.key === null) {
      cache.clear();
      pending.clear();
      notify();
    } else if (event.key === completionKey || event.key === legacyKey || event.key?.startsWith(prefix)) {
      cache.delete(event.key);
      pending.delete(event.key);
      notify();
    }
  });
  const section = document.getElementById('lessonResume');
  if (!section) return;
  const render = () => {
    const done = new Set(completed());
    const entry = list().find(candidate => !done.has(candidate.id));
    section.hidden = !entry;
    if (!entry) return;
    document.getElementById('lessonResumeTitle').textContent = entry.title;
    const native = entry.id > 100;
    document.getElementById('lessonResumeStep').textContent = native
      ? (entry.step === 0 ? 'Guided practice' : 'Try it yourself')
      : 'Step ' + (entry.step + 1) + ' of ' + entry.total;
    document.getElementById('lessonResumeLink').href = native
      ? './index.html?practice=' + ({101: 'share-contact', 102: 'find-email', 103: 'pin-note', 104: 'send-note-copy'})[entry.id] + '&resume=1'
      : './lessons.html#resume-' + entry.id;
  };
  render();
  window.addEventListener('pageshow', render);
  window.addEventListener('sage-progress-change', render);
})();
