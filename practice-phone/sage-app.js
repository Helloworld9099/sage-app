/* SAGE hub (V3). The learning path is home: an illustrated, winding trail of
   lessons grouped into units, opening straight onto the next lesson. Help,
   Practice and Progress sit in the bottom bar; Settings is in the header.
   One module serves the iPhone page (index.html) and the Android page
   (android.html). It reads progress through the public progress APIs and
   starts practice through the existing [data-lesson] / [data-android-start]
   controls and lesson links, so simulator code stays in charge of lessons.
   Nothing is locked: every lesson is one tap away on the path, in the lesson
   list (#lessons) and in Help. Progress and Settings views live in
   sage-hub-views.js. */
(() => {
  'use strict';
  const root = document.querySelector('[data-sage-hub]');
  const C = window.SageCatalog, I = window.SageIcons, A = window.SageArt, M = window.SageMascot, FX = window.SageMotion;
  if (!root || !C || !I) return;
  const device = root.dataset.sageHub === 'android' ? 'android' : 'iphone';
  const view = root.querySelector('#sgView');
  const nav = root.querySelector('.sg-nav');
  const icon = I.icon;
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]);
  const headingId = device === 'android' ? 'androidTitle' : 'lessonMenuHeading';
  const deviceName = device === 'android' ? 'Android' : 'iPhone';
  const mascot = (mood, size) => M ? M.svg({mood, size}) : I.sprout({mood, size});
  const reduced = () => FX ? FX.reduced() : false;

  /* ---------- Presentation-only storage (separate, namespaced keys) ---------- */
  const UI = 'sage-ui-v1:';
  const memory = new Map();
  const uiGet = key => { try { const v = localStorage.getItem(UI + key); return v ?? memory.get(key) ?? null; } catch { return memory.get(key) ?? null; } };
  const uiSet = (key, value) => { memory.set(key, value); try { localStorage.setItem(UI + key, value); } catch { /* kept for this visit */ } };
  const storageWorks = (() => { try { localStorage.setItem(UI + 'probe', '1'); localStorage.removeItem(UI + 'probe'); return true; } catch { return false; } })();
  const STREAK = 'active-days';
  const activeDays = () => {
    try {
      const days = JSON.parse(uiGet(STREAK) || '[]');
      return Array.isArray(days) ? days : [];
    } catch { return []; }
  };
  function logActiveDay() {
    if (document.visibilityState === 'hidden') return false;
    const today = C.localDay(), days = activeDays();
    if (days.includes(today)) return false;
    uiSet(STREAK, JSON.stringify([...days, today]));
    return true;
  }
  const getStreak = () => C.streakStats(activeDays());
  const RETURN = UI + 'return';
  const takeReturn = () => { try { const v = JSON.parse(sessionStorage.getItem(RETURN) || 'null'); sessionStorage.removeItem(RETURN); return v; } catch { return null; } };
  const saveReturn = focus => { try { sessionStorage.setItem(RETURN, JSON.stringify({url: location.pathname + location.search + location.hash, scroll: Math.round(window.scrollY), focus})); } catch { /* optional */ } };

  /* ---------- Learner preferences (shared with the iPhone simulator) ---------- */
  const reducedQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  const Access = window.SageAccess;
  const readAccess = () => Access ? Access.read() : {large: false, motion: false};
  const writeAccess = prefs => Access?.write(prefs);

  /* ---------- Model ---------- */
  const lessons = device === 'android'
    ? C.androidCatalog(window.SageAndroidLessonCatalog || [])
    : C.iphoneCatalog(window.SageLessonSets || [], window.SageSimulatorLessons?.rounds || []);
  const intros = device === 'iphone' ? C.introDocs() : [];
  const topics = device === 'android' ? C.ANDROID_UNITS : C.TOPICS;
  const searchDocs = [...intros, ...lessons];
  const everything = [...intros, ...lessons];
  const androidRead = id => {
    if (window.SageAndroidProgress?.get) return window.SageAndroidProgress.get(id);
    try { const v = localStorage.getItem('sage-android-progress-v1:' + id); return ['guided', 'independent', 'completed'].includes(v) ? v : null; } catch { return null; }
  };
  function snapshot() {
    const status = device === 'android' ? C.androidStatus(lessons, androidRead) : C.iphoneStatus(lessons, window.SageLessonProgress);
    if (device === 'android') {
      const last = uiGet('android-last');
      if (last && status.saved.has(last)) { const entry = status.saved.get(last); status.saved.delete(last); status.saved = new Map([[last, entry], ...status.saved]); }
    }
    return {status, summary: C.summarize(lessons, status, topics)};
  }
  const BASICS = {n: -1, title: 'Practice basics', icon: 'sparkle'};
  const UNITS = [...(device === 'iphone' ? [BASICS] : []), ...topics];
  const unitItems = u => u.n === -1 ? intros : lessons.filter(l => l.topic === u.n);
  const unitKey = n => n === -1 ? 'basics' : String(n + 1);
  const styleOf = n => A ? A.unitStyle(device, n) : {face: '#43A830', edge: '#2E7D24', soft: '#E6F6DF', art: 'basics'};
  const uVars = n => A ? A.unitVars(styleOf(n)) : '';
  const topicOf = l => l.topic >= 0 ? topics[l.topic] || topics[0] : BASICS;
  const introDone = mode => uiGet('intro:' + mode) === 'done';
  const byKey = key => everything.find(l => l.key === key);

  /* ---------- Small renderers ---------- */
  const bar = (fraction, color, thin) => '<span class="sg-bar' + (thin ? ' sg-bar-thin' : '') + '" aria-hidden="true"' + (color ? ' style="--sg-bar-color:' + color + '"' : '') + '><span style="--sg-value:' + Math.round(Math.max(0, Math.min(1, fraction)) * 100) + '%"></span></span>';
  function stateOf(l, status) { return l.kind === 'intro' ? (introDone(l.mode) ? 'done' : 'new') : C.lessonState(l, status); }
  function stepText(l, status) {
    const st = stateOf(l, status);
    if (st === 'done') return 'Completed';
    if (st === 'started') {
      const c = status.saved.get(l.id);
      if (l.kind === 'drill') return 'Step ' + (c.step + 1) + ' of ' + c.total;
      return c.step === 1 ? 'On your own' : 'Guided round';
    }
    if (l.kind === 'sim' || l.kind === 'intro') return 'Full practice phone';
    return l.steps + ' steps';
  }
  function stepFraction(l, status) {
    const c = status.saved.get(l.id);
    if (!c) return 0;
    return l.kind === 'drill' ? Math.max(0.08, c.step / c.total) : (c.step === 1 ? 0.6 : 0.2);
  }
  function lessonLabel(l, status, extra = '') {
    const st = stateOf(l, status);
    const state = st === 'done' ? 'Completed' : st === 'started' ? 'In progress, ' + stepText(l, status).toLowerCase() : '';
    return l.title + (state ? '. ' + state : '') + (extra ? '. ' + extra : '') + '.';
  }
  // A lesson control: a link for page-based lessons, a button for in-page practice.
  function control(l, status, cls, inner, label, attrs = '') {
    const st = stateOf(l, status), focus = 'lesson:' + l.key;
    const aria = (label ? ' aria-label="' + esc(label) + '"' : '') + (attrs ? ' ' + attrs : '');
    if (l.kind === 'intro') return '<button type="button" class="' + cls + '" data-lesson="' + esc(l.mode) + '" data-sg-lesson data-sg-focus="' + esc(focus) + '"' + aria + '>' + inner + '</button>';
    if (l.kind === 'android') return '<button type="button" class="' + cls + '" data-android-start="' + esc(l.id) + '" data-sg-lesson data-sg-focus="' + esc(focus) + '"' + aria + '>' + inner + '</button>';
    return '<a class="' + cls + '" href="' + esc(C.lessonHref(l, st === 'started')) + '" data-sg-lesson data-sg-focus="' + esc(focus) + '"' + aria + '>' + inner + '</a>';
  }
  const exploreAttr = device === 'android' ? 'data-android-start="explore"' : 'data-lesson="explore"';
  const chev = '<svg class="sg-icon sg-chev" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
  function topbar(snap, {showSettings = true} = {}) {
    const done = snap.summary.done;
    return '<header class="sg-top"><a class="sg-brand" href="#learn" data-sg-focus="brand" aria-label="SAGE learning path">' + mascot('idle', 38) + '<span class="sg-wordmark" aria-hidden="true">sage</span></a>' +
      (done ? '<a class="sg-chip-btn sg-leafcount" href="#progress" data-sg-focus="top:progress" aria-label="' + done + (done === 1 ? ' lesson' : ' lessons') + ' done. My progress">' + I.nav('learn') + '<span aria-hidden="true">' + done + '</span></a>' : '') +
      '<button type="button" class="sg-chip-btn" id="deviceChoiceGear" data-device-choice-open data-sg-focus="device" aria-haspopup="dialog" aria-label="Practice phone: ' + deviceName + '. Change phone type">' +
      icon(device) + '<span class="sg-device-name">' + deviceName + '</span>' + chev + '</button>' +
      '<button type="button" class="sg-chip-btn is-icon sg-voice-toggle" data-sg-voice-toggle aria-label="Hey Sage voice assistant" aria-haspopup="dialog" aria-expanded="false">' + icon('mic') + '</button>' +
      (showSettings ? '<a class="sg-chip-btn is-icon" href="#settings" data-sg-focus="top:settings" aria-label="Settings">' + I.nav('settings') + '</a>' : '') + '</header>';
  }
  const back = (href, text) => '<a class="sg-back" href="' + href + '" data-sg-focus="back:' + esc(href) + '">' + icon('back') + '<span>' + esc(text) + '</span></a>';
  const h1 = (text, extra = '') => '<h1 id="' + headingId + '" tabindex="-1"' + extra + '>' + esc(text) + '</h1>';
  // A small state dot used in lists and search results.
  function dot(l, status, big) {
    const st = stateOf(l, status);
    return '<span class="sg-dot' + (st === 'done' ? ' is-done' : st === 'started' ? ' is-started' : '') + '" style="' + uVars(l.topic) + '" aria-hidden="true">' + icon(l.icon) + '</span>';
  }
  function stateWord(l, status) {
    const st = stateOf(l, status);
    return st === 'done' ? '<span class="sg-row-state">Done</span>' : st === 'started' ? '<span class="sg-row-state is-started">In progress</span>' : '';
  }
  function row(l, status, opts = {}) {
    return control(l, status, 'sg-row', dot(l, status) + '<span class="sg-row-text"><strong>' + esc(l.title) + '</strong>' + (opts.sub ? '<span class="sg-muted sg-small">' + esc(opts.sub) + '</span>' : '') + '</span>' + stateWord(l, status),
      lessonLabel(l, status));
  }

  /* ---------- The learning path (sage-hub-path.js) ---------- */
  const path = window.SageHubPath({view, nav, device, everything, intros, lessons, topics, UNITS, unitItems, unitKey, styleOf, uVars, stateOf, stepText, stepFraction, lessonLabel,
    control, icon, esc, I, A, M, FX, C, mascot, topbar, headingId, uiGet, uiSet, reduced, snapshot, byKey, introDone});
  const {drawTrails, watchAway, freshlyDone, celebrateFresh, scrollToHere, openPop, closePop} = path;

  /* ---------- Lesson list (#lessons) ---------- */
  let listFilter = 'all', listQuery = '';
  function listView(snap) {
    return topbar(snap) + back('#learn', 'Path') + '<header class="sg-page-head">' + h1('All lessons') + '</header>' +
      '<div class="sg-list-tools"><div class="sg-search">' + icon('search') + '<label class="sg-sr" for="sgListSearch">Search lessons</label><input id="sgListSearch" class="sg-input" type="search" autocomplete="off" placeholder="Search lessons" value="' + esc(listQuery) + '" data-sg-focus="list:search">' +
      '<button type="button" class="sg-search-clear" data-sg-action="list-clear" aria-label="Clear search"' + (listQuery ? '' : ' hidden') + '>' + icon('close') + '</button></div>' +
      '<div class="sg-filters" role="group" aria-label="Filter lessons">' + [['all', 'All'], ['started', 'In progress'], ['done', 'Done']].map(([k, label]) =>
        '<button type="button" class="sg-filter" data-sg-action="filter" data-filter="' + k + '" data-sg-focus="filter:' + k + '" aria-pressed="' + (listFilter === k) + '">' + label + '</button>').join('') + '</div></div>' +
      '<p id="sgListCount" class="sg-count" role="status"></p><div id="sgListResults">' + listResults(snap) + '</div>';
  }
  function listMatches(snap) {
    const q = C.normalize(listQuery);
    return everything.filter(l => {
      const st = stateOf(l, snap.status);
      if (listFilter === 'done' && st !== 'done') return false;
      if (listFilter === 'started' && st !== 'started') return false;
      if (!q) return true;
      const hay = C.normalize([l.title, l.app, l.goal, l.keywords, topicOf(l).title].join(' '));
      return q.split(' ').every(w => hay.includes(w));
    });
  }
  function listResults(snap) {
    const hits = listMatches(snap);
    let html = '';
    for (const u of UNITS) {
      const rows = hits.filter(l => l.topic === u.n);
      if (!rows.length) continue;
      const items = unitItems(u), done = items.filter(l => stateOf(l, snap.status) === 'done').length;
      html += '<section class="sg-list-group" style="' + uVars(u.n) + '"><div class="sg-group-head">' + (A ? A.unit(styleOf(u.n).art, 58) : '') + '<h2>' + esc(u.title) + '</h2><span class="sg-unit-count">' + done + '/' + items.length + '</span></div>' +
        '<ul class="sg-rows">' + rows.map(l => '<li>' + row(l, snap.status) + '</li>').join('') + '</ul></section>';
    }
    if (!hits.length) {
      html = '<div class="sg-empty">' + mascot('think', 84) + '<h2>' + (listQuery ? 'No lesson names match' : listFilter === 'done' ? 'Nothing finished yet' : 'Nothing in progress') + '</h2><div class="sg-btn-row">' +
        (listQuery ? '<a class="sg-btn sg-btn-blue" href="#help/' + encodeURIComponent(listQuery) + '" data-sg-focus="list:help">' + icon('search') + 'Search Help</a>' : '') +
        '<button type="button" class="sg-btn sg-btn-secondary" data-sg-action="list-reset" data-sg-focus="list:reset">Show all</button></div></div>';
    }
    return html;
  }
  function updateListCount() {
    const count = root.querySelectorAll('#sgListResults .sg-row').length;
    root.querySelector('#sgListCount').textContent = listQuery ? count + (count === 1 ? ' lesson matches' : ' lessons match') + ' “' + listQuery + '”.' :
      listFilter === 'started' ? count + ' in progress.' : listFilter === 'done' ? count + ' done.' : '';
  }

  /* ---------- Help ---------- */
  let helpQuery = '', helpMore = false;
  function helpView(snap, route) {
    if (route.q !== undefined && route.q !== helpQuery) { helpQuery = route.q; helpMore = false; }
    return topbar(snap) + '<header class="sg-page-head">' + h1('Help') + '</header>' +
      '<form class="sg-help-form" role="search" data-sg-form="help"><label class="sg-sr" for="sgHelpInput">What’s the problem?</label><div class="sg-search sg-search-lg">' + icon('search') +
      '<input id="sgHelpInput" class="sg-input" type="search" autocomplete="off" enterkeyhint="search" placeholder="My text is too small…" value="' + esc(helpQuery) + '" data-sg-focus="help:input">' +
      '<button type="button" class="sg-search-clear" data-sg-action="help-clear" aria-label="Clear search"' + (helpQuery ? '' : ' hidden') + '>' + icon('close') + '</button></div></form>' +
      '<p id="sgHelpStatus" class="sg-count" role="status" aria-live="polite"></p><div id="sgHelpResults">' + helpResults(snap) + '</div>' +
      '<p class="sg-fine">' + icon('info') + 'SAGE suggests practice. It can’t see or fix your real phone.</p>';
  }
  function problemList(ids, title) {
    const items = ids.map(id => C.PROBLEMS.find(p => p.id === id)).filter(Boolean);
    return '<section class="sg-section sg-problems"><h2 class="sg-sub">' + esc(title) + '</h2><ul class="sg-rows">' + items.map(p =>
      '<li><button type="button" class="sg-row" data-sg-action="problem" data-q="' + esc(p.label) + '" data-sg-focus="problem:' + p.id + '"><span class="sg-problem-ico" aria-hidden="true">' + icon(p.icon) + '</span><span class="sg-row-text"><strong>' + esc(p.label) + '</strong></span>' + icon('next') + '</button></li>').join('') + '</ul></section>';
  }
  function result(l, status, best) {
    const st = stateOf(l, status);
    if (!best) return row(l, status);
    return control(l, status, 'sg-row sg-result-best', dot(l, status, true) + '<span class="sg-row-text"><strong>' + esc(l.title) + '</strong></span>' +
      '<span class="sg-best-go">' + esc(st === 'started' ? 'Resume' : st === 'done' ? 'Again' : 'Start') + '</span>', lessonLabel(l, status), 'style="' + uVars(l.topic) + '"');
  }
  function helpResults(snap) {
    const q = helpQuery.trim();
    if (!q) return problemList(C.COMMON[device].slice(0, 6), 'Common problems') + '<a class="sg-link" href="#lessons" data-sg-focus="help:all">' + I.nav('list') + 'All lessons</a>';
    const found = C.search(searchDocs, q, device);
    if (!found.results.length) {
      return '<div class="sg-empty">' + mascot('think', 84) + '<h2>No lesson for that yet</h2><p class="sg-muted">Try other words, like an app name.</p>' +
        '<div class="sg-btn-row"><a class="sg-btn sg-btn-secondary" href="#lessons" data-sg-focus="help:browse">All lessons</a></div></div>' + problemList(C.COMMON[device].slice(0, 4), 'Or try one of these');
    }
    const strong = found.exact && found.results.length > 0;
    const [first, ...others] = found.results.slice(0, 10);
    const shown = helpMore ? others : others.slice(0, 3);
    return (found.exact ? '' : '<p class="sg-fine is-warn">' + icon('info') + 'No exact match. These are the closest.</p>') +
      (strong ? '<section class="sg-best" aria-label="Best match">' + result(first, snap.status, true) + '</section>' : '') +
      '<ul class="sg-rows sg-results">' + (strong ? shown : [first, ...shown]).map(l => '<li>' + result(l, snap.status, false) + '</li>').join('') + '</ul>' +
      (!helpMore && others.length > 3 ? '<button type="button" class="sg-btn sg-btn-ghost sg-more-btn" data-sg-action="help-more" data-sg-focus="help:more">Show ' + (others.length - 3) + ' more</button>' : '');
  }
  let helpTimer = 0, lastHelpQ = null;
  function updateHelp(fromTyping) {
    const results = root.querySelector('#sgHelpResults');
    if (!results) return;
    results.innerHTML = helpResults(snapshot());
    const q = helpQuery.trim();
    root.querySelector('[data-sg-action="help-clear"]')?.toggleAttribute('hidden', !q);
    const count = q ? results.querySelectorAll('.sg-row').length : 0;
    root.querySelector('#sgHelpStatus').textContent = q ? (count ? count + (count === 1 ? ' lesson' : ' lessons') + ' for “' + q + '”.' : 'No lessons found for “' + q + '”.') : '';
    if (q !== lastHelpQ) FX?.stagger(results.querySelectorAll('.sg-best, .sg-rows > li'), {y: 12, gap: 40});
    lastHelpQ = q;
    if (fromTyping) history.replaceState(history.state, '', q ? '#help/' + encodeURIComponent(q) : '#help');
  }

  /* ---------- Practice (free exploration) ---------- */
  function exploreView(snap) {
    return topbar(snap) + '<section class="sg-explore" aria-labelledby="' + headingId + '"><div class="sg-explore-art" aria-hidden="true">' + (A ? A.practicePhone(device) : '') + mascot('welcome', 86) + '</div>' +
      h1('Practice phone') + '<p class="sg-explore-note">Try anything. Nothing here changes your real phone.</p>' +
      '<button type="button" class="sg-btn" ' + exploreAttr + ' data-sg-lesson data-sg-focus="explore:start">' + icon('play') + '<span>Explore the ' + deviceName + '</span></button></section>';
  }

  /* ---------- Views in sage-hub-views.js ---------- */
  const env = {device, deviceName, lessons, topics, intros, units: UNITS, unitItems, icon, esc, I, A, M, FX, C, h1, topbar, back, bar, uVars, styleOf, row, dot, control, topicOf, stateOf, storageWorks, readAccess, reducedQuery, uiGet, mascot, getStreak};
  const more = window.SageHubViews ? window.SageHubViews(env) : null;

  /* ---------- Router ---------- */
  function parse() {
    let h = location.hash.slice(1);
    try { h = decodeURIComponent(h); } catch { /* keep raw */ }
    let m;
    if (!h || h === 'home' || h === 'learn') return {view: 'learn', nav: 'learn'};
    if (h === 'lessons') return {view: 'lessons', nav: 'learn'};
    if ((m = /^topic-(\d{1,2})$/.exec(h))) return {view: 'learn', unit: Number(m[1]) - 1, nav: 'learn'};
    if (h === 'basics' && device === 'iphone') return {view: 'learn', unit: -1, nav: 'learn'};
    if (h === 'help') return {view: 'help', q: '', nav: 'help'};
    if ((m = /^help\/([\s\S]{0,120})$/.exec(h))) return {view: 'help', q: m[1], nav: 'help'};
    if (h === 'explore') return {view: 'explore', nav: 'explore'};
    if (h === 'progress') return {view: 'progress', nav: 'progress'};
    if (h === 'settings') return {view: 'settings', nav: 'settings'};
    if (h === 'practice') return {view: 'practice'};
    if (device === 'android' && (m = /^guide-([a-z-]{1,30})$/.exec(h))) return {view: 'guide', id: m[1], nav: 'progress'};
    if (device === 'android' && (m = /^start-([a-z-]{1,30})$/.exec(h))) return {view: 'start', id: m[1]};
    return {view: 'learn', nav: 'learn'};
  }
  const TITLES = {learn: 'Learn', lessons: 'All lessons', help: 'Help', explore: 'Practice phone', progress: 'My progress', settings: 'Settings', guide: 'On your phone'};
  const NAV = [['learn', 'Learn'], ['help', 'Help'], ['explore', 'Practice'], ['progress', 'Progress']];
  nav.innerHTML = '<a class="sg-nav-brand" href="#learn" tabindex="-1" aria-hidden="true">' + mascot('idle', 40) + '<span class="sg-wordmark">sage</span></a><ul>' + NAV.map(([key, label]) =>
    '<li><a class="sg-nav-item" href="#' + key + '" data-nav="' + key + '" data-sg-focus="nav:' + key + '">' + I.nav(key === 'explore' ? 'practice' : key) + '<span>' + label + '</span></a></li>').join('') + '</ul>' +
    '<a class="sg-nav-item sg-nav-settings" href="#settings" data-nav="settings" data-sg-focus="nav:settings">' + I.nav('settings') + '<span>Settings</span></a>';

  let current = null, dirty = false, lastView = null;
  const scrolls = new Map();
  function render({focusHeading = false, keepScroll = false, restore = null} = {}) {
    const route = parse();
    if (route.view === 'practice') return;
    if (route.view === 'start') {
      history.replaceState(null, '', '#learn');
      render();
      const target = root.querySelector('[data-android-start="' + CSS.escape(route.id) + '"]');
      if (target) target.click();
      else window.SageAndroidExperience?.open?.(route.id);
      return;
    }
    const snap = snapshot();
    const fresh = route.view === 'learn' ? freshlyDone(snap) : [];
    const active = document.activeElement;
    const focusKey = root.contains(active) ? active.closest('[data-sg-focus]')?.dataset.sgFocus : null;
    const html = route.view === 'lessons' ? listView(snap) : route.view === 'help' ? helpView(snap, route) : route.view === 'explore' ? exploreView(snap) :
      route.view === 'progress' ? more.progressView(snap) : route.view === 'settings' ? more.settingsView(snap) : route.view === 'guide' ? more.guideView(snap, route.id) : path.learnView(snap, {fresh: fresh.length > 0});
    const changed = lastView !== route.view;
    view.innerHTML = '<div class="sg-view sg-view-' + route.view + '">' + html + '</div>';
    view.dataset.view = route.view;
    lastView = route.view;
    if (route.view === 'guide') more.mountGuide(view, snap, route.id);
    for (const a of nav.querySelectorAll('[data-nav]')) {
      if (a.dataset.nav === route.nav) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    }
    document.title = (TITLES[route.view] || 'Learn') + ' · SAGE ' + deviceName + ' practice';
    if (route.view === 'help') updateHelp(false);
    if (route.view === 'lessons') updateListCount();
    if (route.view === 'learn') {
      drawTrails();
      watchAway();
      if (route.unit !== undefined) {
        const unit = view.querySelector('#unit-' + unitKey(route.unit));
        if (unit) { window.scrollTo(0, unit.getBoundingClientRect().top + window.scrollY - 8); if (focusHeading) unit.querySelector('h2')?.focus({preventScroll: true}); }
      } else if (restore !== null) window.scrollTo(0, restore);
      else if (!keepScroll && (focusHeading || changed)) {
        if (scrolls.has(location.hash) && !fresh.length) window.scrollTo(0, scrolls.get(location.hash)); else scrollToHere(false);
      }
      if (fresh.length) { const last = fresh[fresh.length - 1]; const stop = view.querySelector('.sg-stop[data-key="' + CSS.escape(last) + '"]'); if (stop && restore === null) { const r = stop.getBoundingClientRect(); window.scrollTo(0, Math.max(0, r.top + window.scrollY - innerHeight * .38)); } celebrateFresh(fresh); }
      const sprite = view.querySelector('.sg-path-mascot');
      if (sprite && M && !followOff) followOff = M.follow(document, () => view.querySelector('.sg-path-mascot'));
    }
    current = location.hash;
    dirty = false;
    if (focusHeading && !(route.view === 'learn' && route.unit !== undefined)) root.querySelector('#' + headingId)?.focus({preventScroll: true});
    else if (focusKey) root.querySelector('[data-sg-focus="' + CSS.escape(focusKey) + '"]')?.focus({preventScroll: true});
    if (route.view !== 'learn' && !keepScroll && (focusHeading || changed) && restore === null) window.scrollTo(0, scrolls.get(location.hash) || 0);
  }
  let followOff = null;
  const hubVisible = () => !root.hidden && root.offsetParent !== null;

  // Browser Back from a practice session closes it; otherwise hashes switch views.
  function onHistory() {
    if (location.hash === '#practice') return;
    const wasPractice = !hubVisible();
    if (wasPractice) closePractice();
    if (current === location.hash) { if (dirty) render({keepScroll: true}); return; }
    if (!wasPractice) scrolls.set(current, window.scrollY);
    FX ? FX.viewChange(() => render({focusHeading: true})) : render({focusHeading: true});
  }
  window.addEventListener('hashchange', onHistory);
  window.addEventListener('popstate', onHistory);

  /* ---------- Practice sessions opened from the hub ---------- */
  let pushedPractice = false;
  function closePractice() {
    const exit = document.getElementById(device === 'android' ? 'androidReturn' : 'returnToLessons');
    pushedPractice = false;
    if (exit && !hubVisible()) exit.click();
  }
  root.addEventListener('click', event => {
    const target = event.target.closest('[data-sg-lesson]');
    if (!target) return;
    saveReturn(target.dataset.sgFocus || '');
    if (device === 'android' && target.dataset.androidStart && target.dataset.androidStart !== 'explore') uiSet('android-last', target.dataset.androidStart);
    if (target.matches('[data-lesson],[data-android-start]')) {
      // Wait until every click listener (the simulator opens the lesson) has run.
      setTimeout(() => {
        if (!hubVisible() && location.hash !== '#practice') {
          scrolls.set(location.hash, window.scrollY);
          history.pushState({sagePractice: true}, '', location.pathname + location.search + '#practice');
          pushedPractice = true;
        }
      }, 0);
    }
  }, true);
  // When the simulator closes its practice stage, return the URL to the hub view.
  new MutationObserver(() => {
    if (!hubVisible()) return;
    if (pushedPractice && history.state?.sagePractice) { pushedPractice = false; history.back(); }
    else if (location.hash === '#practice') history.replaceState(null, '', '#learn');
    if (dirty) render({keepScroll: true});
  }).observe(root, {attributes: true, attributeFilter: ['hidden']});

  /* ---------- Interaction ---------- */
  root.addEventListener('click', event => {
    const faq = event.target.closest('.sg-faq-toggle');
    if (faq) {
      const expanded = faq.getAttribute('aria-expanded') === 'true';
      faq.setAttribute('aria-expanded', String(!expanded));
      faq.nextElementSibling.setAttribute('aria-hidden', String(expanded));
      return;
    }
    const node = event.target.closest('[data-node]');
    if (node && root.contains(node)) { openPop(node); return; }
    // Lesson anchors use normal navigation. The capture listener above preserves
    // progress, return focus and scroll; no opaque overlay or navigation delay.
    if (!event.target.closest('.sg-pop')) closePop(false);
    const el = event.target.closest('[data-sg-action]');
    if (!el) return;
    const action = el.dataset.sgAction;
    if (action === 'filter') { listFilter = el.dataset.filter; render({keepScroll: true}); }
    if (action === 'list-clear' || action === 'list-reset') { listQuery = ''; if (action === 'list-reset') listFilter = 'all'; render({keepScroll: true}); root.querySelector('#sgListSearch')?.focus(); }
    if (action === 'problem') { helpQuery = el.dataset.q; helpMore = false; const input = root.querySelector('#sgHelpInput'); if (input) input.value = helpQuery; updateHelp(true); input?.focus(); }
    if (action === 'help-clear') { helpQuery = ''; const input = root.querySelector('#sgHelpInput'); input.value = ''; updateHelp(true); input.focus(); }
    if (action === 'help-more') { helpMore = true; updateHelp(false); root.querySelectorAll('#sgHelpResults .sg-results .sg-row')[3]?.focus(); }
    if (action === 'meet-sage') window.SageOnboarding?.start({replay: true});
  });
  document.addEventListener('click', event => { if (hubVisible() && !root.contains(event.target)) closePop(false); });
  root.addEventListener('keydown', event => { if (event.key === 'Escape' && view.querySelector('.sg-pop')) { event.preventDefault(); closePop(true); } });
  // Keyboard users: moving focus away from a lesson and its popover closes the popover.
  root.addEventListener('focusout', event => {
    const li = event.target.closest?.('.sg-stop.is-open');
    if (li && event.relatedTarget && !li.contains(event.relatedTarget)) closePop(false);
  });
  root.addEventListener('input', event => {
    const el = event.target;
    if (el.id === 'sgHelpInput') { helpQuery = el.value.slice(0, 120); helpMore = false; clearTimeout(helpTimer); helpTimer = setTimeout(() => updateHelp(true), 180); }
    if (el.id === 'sgListSearch') {
      listQuery = el.value.slice(0, 120);
      root.querySelector('#sgListResults').innerHTML = listResults(snapshot());
      root.querySelector('[data-sg-action="list-clear"]')?.toggleAttribute('hidden', !listQuery);
      updateListCount();
    }
  });
  root.addEventListener('submit', event => {
    if (event.target.matches('[data-sg-form="help"]')) { event.preventDefault(); clearTimeout(helpTimer); updateHelp(true); root.querySelector('#sgHelpResults .sg-row')?.focus(); }
  });
  root.addEventListener('change', event => {
    const el = event.target.closest('[data-sg-pref]');
    if (!el) return;
    const prefs = readAccess();
    prefs[el.dataset.sgPref] = el.checked;
    writeAccess(prefs);
  });
  // Tapping Learn while already on the path brings the next lesson back into view.
  nav.addEventListener('click', event => {
    const a = event.target.closest('[data-nav="learn"]');
    if (a && parse().view === 'learn' && (location.hash === '#learn' || location.hash === '' || location.hash === '#home')) { event.preventDefault(); scrollToHere(true); }
  });
  window.addEventListener('sage-practice-action', event => {
    const d = event.detail;
    if (d?.type === 'intro-complete' && ['photo', 'photoSolo', 'flashlight'].includes(d.id)) { uiSet('intro:' + d.id, 'done'); dirty = true; }
  });
  const refresh = () => { if (hubVisible() && document.activeElement?.id !== 'sgHelpInput' && document.activeElement?.id !== 'sgListSearch') render({keepScroll: true}); else dirty = true; };
  window.addEventListener('sage-progress-change', refresh);
  const onReturn = () => { if (logActiveDay() && view.dataset.view === 'progress') refresh(); };
  window.addEventListener('pageshow', event => { logActiveDay(); if (event.persisted) refresh(); });
  window.addEventListener('focus', onReturn);
  document.addEventListener('visibilitychange', onReturn);
  document.addEventListener('pointerdown', logActiveDay, {capture: true, passive: true});
  document.addEventListener('keydown', logActiveDay, {capture: true});
  window.addEventListener('storage', event => { if (!event.key || event.key.startsWith('sage-android-progress-v1:') || event.key === 'sage-progress-history-v1' || (event.key === UI + STREAK && view.dataset.view === 'progress')) refresh(); });
  if (document.fonts?.ready) document.fonts.ready.then(path.queueTrails);

  // Keep the deployed homepage clean without affecting lesson or Android deep links.
  const cleanHomeHash = () => {
    if (location.pathname === '/' && !location.search && /^#(?:learn|home)$/.test(location.hash))
      history.replaceState(history.state, '', '/');
  };
  window.addEventListener('hashchange', cleanHomeHash);
  cleanHomeHash();

  /* ---------- First render ---------- */
  logActiveDay();
  const back0 = takeReturn();
  const restoring = back0 && back0.url === location.pathname + location.search + location.hash;
  render({restore: restoring ? back0.scroll || 0 : null});
  if (restoring) {
    requestAnimationFrame(() => {
      const target = back0.focus && root.querySelector('[data-sg-focus="' + CSS.escape(back0.focus) + '"]');
      if (target && !view.querySelector('.is-fresh')) target.focus({preventScroll: true});
    });
  }
  // Android's system Back steps up the hub (a tab → Learn). On the path it
  // stays in SAGE rather than closing the app.
  const PARENT = {help: 'learn', explore: 'learn', progress: 'learn', settings: 'learn', lessons: 'learn', guide: 'progress'};
  function hubBack() {
    const r = parse();
    const parent = r.view === 'learn' && r.unit !== undefined ? 'learn' : PARENT[r.view];
    if (!parent || !hubVisible()) return false;
    location.replace('#' + parent);
    return true;
  }
  function voiceSearch(query) {
    const result = C.search(searchDocs, String(query || '').slice(0, 120), device);
    return {exact: result.exact, lessons: result.results.slice(0, 4).map(l => ({key: l.key, title: l.title}))};
  }
  function voiceStart(key) {
    if (!hubVisible()) return false;
    const lesson = byKey(key);
    if (!lesson) return false;
    const container = document.createElement('div');
    container.hidden = true;
    container.innerHTML = control(lesson, snapshot().status, 'sg-voice-start', '', lesson.title);
    root.append(container);
    container.firstElementChild.click();
    container.remove();
    return true;
  }
  window.SageHub = {render, device, back: hubBack, voiceSearch, voiceStart};
})();
