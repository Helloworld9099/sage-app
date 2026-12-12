/* SAGE learner profile (window.SageProfile).
   Holds what the introduction learned (which phone, how the learner uses it,
   what they'd like to learn, the first practice they finished) and where the
   introduction is up to, so closing SAGE halfway resumes in the same place.
   Nothing here is personal: no name, no email, no contacts, no location.

   Loaded synchronously in <head>: it decides before the hub paints whether a
   first-time learner should meet Sage, so the path never flashes first.
   Existing learners with saved lessons are never sent through it.

   The personal plan is deliberately simple local logic: a starting order of
   lessons per comfort level, interleaved with the chosen interest, that moves
   on to the next level as lessons are finished, and follows the learner when
   they choose their own way. Nothing is locked; it only picks "next".
   The pure helpers also run in Node for tests. */
(function (root) {
  'use strict';
  const KEYS = {onboarding: 'sage-onboarding-v1', profile: 'sage-profile-v1', history: 'sage-progress-history-v1'};
  const DEVICES = ['iphone', 'android'];
  const COMFORT = ['calls', 'apps', 'comfortable'];
  const INTEREST = ['everyday', 'photos', 'safety', 'everything'];
  const STEPS = ['welcome', 'returning', 'device', 'comfort', 'interest', 'intro', 'lesson', 'celebrate', 'backup'];
  const WARMUPS = {calls: 'textsize', apps: 'flashlight', comfortable: 'scam'};

  /* ---------- Storage (falls back to this visit only) ---------- */
  const memory = new Map();
  const ls = () => { try { return root.localStorage || null; } catch { return null; } };
  function readRaw(key) { try { const v = ls()?.getItem(key); return v ?? memory.get(key) ?? null; } catch { return memory.get(key) ?? null; } }
  function writeRaw(key, value) {
    memory.set(key, value);
    try { if (value === null) ls()?.removeItem(key); else ls()?.setItem(key, value); } catch { /* kept for this visit */ }
  }
  const readJSON = key => { try { return JSON.parse(readRaw(key) || 'null'); } catch { return null; } };
  const oneOf = (v, list) => list.includes(v) ? v : null;
  const num = v => Number.isSafeInteger(v) && v >= 0 ? v : 0;

  /* ---------- Profile ---------- */
  function cleanProfile(p) {
    p = p && typeof p === 'object' ? p : {};
    const w = p.warmup && typeof p.warmup === 'object' ? p.warmup : null;
    return {
      device: oneOf(p.device, DEVICES), deviceSource: oneOf(p.deviceSource, ['detected', 'chosen', 'helped']),
      comfort: oneOf(p.comfort, COMFORT), interest: oneOf(p.interest, INTEREST),
      warmup: w && oneOf(w.id, Object.values(WARMUPS)) ? {id: w.id, doneAt: num(w.doneAt)} : null,
      updatedAt: num(p.updatedAt)
    };
  }
  const profile = () => cleanProfile(readJSON(KEYS.profile));
  function saveProfile(patch) {
    const next = cleanProfile({...profile(), ...patch, updatedAt: Date.now()});
    writeRaw(KEYS.profile, JSON.stringify(next));
    root.dispatchEvent?.(new (root.CustomEvent || Event)('sage-profile-change', {detail: next}));
    return next;
  }

  /* ---------- Introduction progress ---------- */
  function cleanOnboarding(o) {
    o = o && typeof o === 'object' ? o : {};
    return {status: oneOf(o.status, ['active', 'done', 'skipped']) || 'new', step: oneOf(o.step, STEPS) || 'welcome',
      reason: typeof o.reason === 'string' ? o.reason.slice(0, 20) : '', startedAt: num(o.startedAt), updatedAt: num(o.updatedAt), completedAt: num(o.completedAt)};
  }
  const onboarding = () => cleanOnboarding(readJSON(KEYS.onboarding));
  function saveOnboarding(patch) {
    const prior = onboarding();
    const next = cleanOnboarding({...prior, ...patch, startedAt: prior.startedAt || Date.now(), updatedAt: Date.now()});
    writeRaw(KEYS.onboarding, JSON.stringify(next));
    return next;
  }

  /* An existing learner is anyone with lessons saved by any earlier SAGE. */
  function hasLessonProgress(store = ls()) {
    if (!store) return false;
    try {
      for (let i = 0; i < store.length; i += 1) {
        const k = store.key(i) || '';
        if (/^practice-phone-lesson-progress-v2:(done|active):\d+$/.test(k)) return true;
        if (k.startsWith('sage-android-progress-v1:') || k.startsWith('sage-ui-v1:intro:')) return true;
      }
      const legacy = JSON.parse(store.getItem('practice-phone-skills-complete-v1') || '[]');
      if (Array.isArray(legacy) && legacy.length) return true;
      if (store.getItem('practice-phone-active-skill-v1')) return true;
      const hist = JSON.parse(store.getItem(KEYS.history) || '[]');
      return Array.isArray(hist) && hist.length > 0;
    } catch { return false; }
  }

  /* Should this page open with the introduction? Launch links that start a
     lesson directly (?practice=, ?start=) never get interrupted. */
  function needsOnboarding({search = root.location?.search || '', store = ls()} = {}) {
    const ob = onboarding();
    if (ob.status === 'done' || ob.status === 'skipped') return false;
    if (/[?&](practice|start)=/.test(search)) return false;
    if (ob.status === 'active') return true;
    if (hasLessonProgress(store)) { saveOnboarding({status: 'skipped', reason: 'existing'}); return false; }
    return true;
  }

  /* ---------- Which phone? A recommendation, never a lock. ---------- */
  function detectDevice(env = {}) {
    const nav = root.navigator || {};
    const ua = env.ua ?? nav.userAgent ?? '';
    const touch = env.maxTouchPoints ?? nav.maxTouchPoints ?? 0;
    const platform = env.platform ?? root.Capacitor?.getPlatform?.() ?? 'web';
    const scr = env.screen ?? root.screen ?? {};
    const shortSide = Math.min(scr.width || 0, scr.height || 0) || 0;
    const tabletSize = shortSide >= 600;
    const iPad = /iPad/.test(ua) || (/Macintosh/.test(ua) && touch > 1);
    if (platform === 'ios' || /iPhone|iPod|iPad/.test(ua) || iPad) {
      const tablet = iPad || (platform === 'ios' && tabletSize);
      return {device: 'iphone', tablet, confident: !tablet};
    }
    if (platform === 'android' || /Android/.test(ua)) {
      const tablet = platform === 'android' ? tabletSize : !/Mobile/.test(ua);
      return {device: 'android', tablet, confident: !tablet};
    }
    return {device: null, tablet: false, confident: false};
  }

  /* ---------- The personal starting plan ---------- */
  const PLANS = {
    iphone: {
      calls: ['i12', 'i1', 'i2', 'i23', 'i22', 'i31', 'i20', 'i11', 'i3', 'i21'],
      apps: ['i3', 'i41', 'i48', 'i4', 'i66', 'i67', 'i33', 'i37', 'i91', 'i7'],
      comfortable: ['i71', 'i65', 'i74', 'i76', 'i77', 'i98', 'i96', 'i9', 'i99', 'i29'],
      photos: ['i41', 'i48', 'i47', 'i34', 'i30'],
      safety: ['i71', 'i79', 'i72', 'i74', 'i65'],
      everything: ['i12', 'i41', 'i71', 'i3', 'i51']
    },
    android: {
      calls: ['afind-app', 'asave-contact', 'asend-photo', 'aflashlight', 'atimer'],
      apps: ['asend-photo', 'afind-app', 'atabs', 'amail', 'adirections'],
      comfortable: ['ainstall', 'afile', 'atabs', 'amail', 'anote'],
      photos: ['asend-photo', 'asave-contact'],
      safety: ['averify-package-text', 'areport-suspicious-message', 'averify-family-money', 'aprotect-verification-code', 'averify-bank-alert', 'aclose-fake-support', 'acancel-unexpected-payment', 'ashare-one-practice-photo', 'alimit-location-in-maps', 'areview-microphone-permission', 'ainstall', 'atabs'],
      everything: ['afind-app', 'asend-photo', 'ainstall']
    }
  };
  const NEXT_LEVEL = {calls: ['calls', 'apps', 'comfortable'], apps: ['apps', 'comfortable', 'calls'], comfortable: ['comfortable', 'apps', 'calls']};
  function parts(p, device) {
    const set = PLANS[device === 'android' ? 'android' : 'iphone'];
    if (!p || !p.comfort) return {focus: [], later: []};
    const levels = NEXT_LEVEL[p.comfort].map(k => set[k]);
    const extra = p.interest && p.interest !== 'everyday' ? set[p.interest] : [];
    const focus = [];
    for (let i = 0; i < Math.max(levels[0].length, extra.length); i += 1) {
      if (levels[0][i]) focus.push(levels[0][i]);
      if (extra[i]) focus.push(extra[i]);
    }
    return {focus: [...new Set(focus)], later: [...levels[1], ...levels[2]]};
  }
  function plan(p, device) { const {focus, later} = parts(p, device); return [...new Set([...focus, ...later])]; }
  /* Next lesson for this learner. `lessons` are catalog entries with key,
     id, topic; `stateOf(l)` returns new/started/done. History follows the
     learner: if they last finished something off-plan, keep going there. */
  function recommend({lessons = [], stateOf, profile: p = profile(), device = 'iphone', history = []} = {}) {
    if (!p || !p.comfort || typeof stateOf !== 'function') return null;
    const byKey = new Map(lessons.map(l => [l.key, l]));
    const open = l => l && stateOf(l) === 'new';
    const order = plan(p, device);
    const mine = new Set(parts(p, device).focus);
    const last = history.filter(h => h && h.d === device).sort((a, b) => b.at - a.at)[0];
    const lastLesson = last && lessons.find(l => String(l.id) === String(last.id));
    if (lastLesson && !mine.has(lastLesson.key)) {
      const sameUnit = lessons.filter(l => l.topic === lastLesson.topic && l.kind !== 'intro');
      const next = sameUnit.slice(sameUnit.indexOf(lastLesson) + 1).concat(sameUnit).find(open);
      if (next) return next;
    }
    for (const key of order) if (open(byKey.get(key))) return byKey.get(key);
    return null;
  }
  const readHistory = () => { const h = readJSON(KEYS.history); return Array.isArray(h) ? h.filter(x => x && typeof x.at === 'number') : []; };

  /* ---------- Early boot (browser only) ---------- */
  const doc = root.document;
  let pending = false;
  if (doc && doc.documentElement && doc.querySelector?.('meta[name="sage-hub"]')) {
    pending = needsOnboarding();
    if (pending) doc.documentElement.classList.add('sg-ob-pending');
  }

  const api = {KEYS, DEVICES, COMFORT, INTEREST, STEPS, WARMUPS, PLANS, profile, saveProfile, cleanProfile, onboarding, saveOnboarding, cleanOnboarding,
    hasLessonProgress, needsOnboarding, detectDevice, plan, recommend, readHistory, pending: () => pending};
  root.SageProfile = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
