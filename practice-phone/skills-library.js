/* SAGE lesson player (V3) for the original 100 iPhone exercises.
   Routes: #lesson-N, #resume-N, and #guide-N (real-phone steps, N = 1-104).
   Without a lesson route the page returns to the iPhone hub, so old links to
   lessons.html and lessons.html#progress still land in the right place.

   The screen shows only: Exit, progress, one instruction from Sage, the
   practice scene (the hero), help, and the next action. Each step is drawn as
   an interactive scene (sage-scene-*.js). The learner taps, toggles, drags,
   swipes or types; every control maps to one of the step's original actions
   and is checked by the original rule: the chosen action must equal the
   answer, and typed text must match. */
(() => {
'use strict';
const $ = id => document.getElementById(id);
const C = window.SageCatalog, I = window.SageIcons, UI = window.SageLessonUI;
const K = window.SageSceneKit, ST = window.SageSceneTemplates, DATA = window.SageSceneData || {};
const M = window.SageMascot, FX = window.SageMotion, A = window.SageArt;
const refs = window.SageLessonSets || [];
const lessons = refs.filter(l => Number.isInteger(l.id) && l.id >= 1 && l.id <= 100 && l.steps?.length && l.steps.every(s => s.actions?.includes(s.answer)));
const find = id => lessons.find(l => l.id === id);
const appLessons = window.SageSimulatorLessons?.rounds || [];
const progress = window.SageLessonProgress;
const catalogIds = new Set([...lessons, ...appLessons].map(l => l.id));
const completionIds = () => new Set((progress?.completed() || []).filter(id => catalogIds.has(id)));
const ordered = C ? C.iphoneCatalog(refs, appLessons) : [];
const esc = UI?.esc || (s => String(s));
const icon = name => I ? I.icon(name) : '';
const reduced = () => document.documentElement.classList.contains('pp-reduce-motion') || Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
function normalized(s) { return String(s).normalize('NFKC').toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim(); }

const main = $('skillsLesson'), live = $('skillsLive');
const barFill = $('playerBarFill'), count = $('playerCount'), exit = $('mastCatalog');
let active = null, step = 0, isFinished = false, misses = 0, hintLevel = 0, solved = false, idleTimer = 0, renderToken = 0;

/* Arriving from the path: the colour that grew from the lesson node fades away. */
(() => {
  try {
    const l = JSON.parse(sessionStorage.getItem('sage-ui-v1:launch') || 'null');
    sessionStorage.removeItem('sage-ui-v1:launch');
    if (!l || Date.now() - l.at > 4000 || reduced() || !/^#[0-9a-f]{3,8}$/i.test(String(l.color))) return;
    const veil = document.createElement('div');
    veil.className = 'sg-launch-veil';
    veil.style.background = l.color;
    document.body.append(veil);
    veil.animate([{opacity: 1}, {opacity: 0}], {duration: 420, delay: 60, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards'}).finished.then(() => veil.remove(), () => veil.remove());
  } catch { /* optional */ }
})();

/* ---------- Leaving the player ---------- */
function exitUrl(l) {
  try {
    const saved = JSON.parse(sessionStorage.getItem('sage-ui-v1:return') || 'null');
    if (saved && typeof saved.url === 'string' && /\/(index\.html)?(\?[^#]*)?(#.*)?$/.test(saved.url) && saved.url.startsWith('/') && !saved.url.startsWith('//')) return saved.url;
  } catch { /* fall back */ }
  const topic = l ? (l.id > 100 ? appLessons.find(r => r.id === l.id)?.folder : Math.floor((l.id - 1) / 10)) : null;
  return './index.html?device=iphone#' + (Number.isInteger(topic) ? 'topic-' + (topic + 1) : 'learn');
}
const topicIndex = l => l.id > 100 ? appLessons.find(r => r.id === l.id)?.folder ?? 0 : Math.floor((l.id - 1) / 10);
function nextAfter(id) {
  const i = ordered.findIndex(l => l.id === id);
  return i >= 0 ? ordered[i + 1] || null : null;
}

/* ---------- Read aloud (optional, only when asked) ---------- */
const speech = 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function' ? window.speechSynthesis : null;
function stopSpeaking() {
  if (speech?.speaking || speech?.pending) speech.cancel();
  main.querySelector('.sg-speak')?.setAttribute('aria-pressed', 'false');
}
function speak(text, btn) {
  if (!speech) return;
  if (speech.speaking) { stopSpeaking(); return; }
  const u = new SpeechSynthesisUtterance(text);
  u.rate = .92;
  u.onend = u.onerror = () => btn?.setAttribute('aria-pressed', 'false');
  btn?.setAttribute('aria-pressed', 'true');
  speech.speak(u);
}

/* ---------- Progress meter ---------- */
function setMeter(fraction, label) {
  barFill.style.setProperty('--sg-value', Math.round(Math.max(0, Math.min(1, fraction)) * 100) + '%');
  count.textContent = label;
}
function announce(text) { live.textContent = ''; requestAnimationFrame(() => { live.textContent = text; }); }

/* ---------- Sage, the coach ---------- */
const sprite = () => main.querySelector('.sg-coach-mascot');
function mood(m, after, then = 'idle') { if (M) M.set(sprite(), m, after ? {after, then} : {}); }
function nudgeLater() {
  clearTimeout(idleTimer);
  // After a long pause Sage points at the screen and Show me glows. Never a scolding.
  idleTimer = setTimeout(() => { if (!solved && !isFinished && active) { mood('point', 4200); $('showMe')?.classList.add('is-nudge'); } }, 16000);
}

/* ---------- Scenes ---------- */
function sceneFor(l, s, k) {
  const spec = DATA[l.id]?.[k] || {};
  const T = ST?.T?.[spec.t] ? spec : {t: 'list', style: 'menu', large: false};
  try {
    const ctx = ST.context(l, s, T);
    const out = ST.T[T.t](ctx);
    return {spec, out, fallback: T !== spec, reach: ctx.reach || []};
  } catch (error) {
    console.error('SAGE scene', l.id, k, error);
    const ctx = ST.context(l, s, {t: 'list', style: 'menu', large: false});
    return {spec, out: ST.T.list(ctx), fallback: true};
  }
}
const LIGHT_TEXT = new Set(['wall', 'dark', 'call', 'video', 'camera', 'cc', 'dim-dark']);
function sceneHtml(l, s, k) {
  const {spec, out, fallback, reach} = sceneFor(l, s, k);
  const frame = out.frame || 'screen', tone = out.tone || 'light';
  const body = frame === 'none' ? out.html : '<div class="sk-screen">' + K.statusBar(LIGHT_TEXT.has(tone) ? 'light' : '') + out.html + '</div>';
  const tag = frame === 'none' ? '' : '<span class="sg-practice-tag" aria-hidden="true">' + icon('leaf') + 'Practice</span>';
  return {spec, out, fallback, reach, html: '<div class="sg-scene-box"><div class="sg-scene-glow" aria-hidden="true"></div><div class="sk-scene sk-frame-' + frame + ' sk-tone-' + tone + '" data-template="' + esc(spec.t || 'list') + '">' + (out.hw || '') + body + tag + '</div></div>' + (out.below ? '<div class="sk-below">' + out.below + '</div>' : '')};
}
/* Anything only reachable by a gesture, slider, drag or long-press also gets a
   plain button, so every step works with a keyboard or screen reader. */
function altPanel(area, s, reach = []) {
  const missing = s.actions.map((a, i) => i).filter(i => !reach.includes(i) && !area.querySelector('[data-act="' + i + '"]'));
  if (!missing.length) return;
  const label = s.actions.map((a, i) => i).some(i => missing.includes(i) && /swipe|tap|press|drag|move|hold|adjust/i.test(s.actions[i])) ? 'Use buttons instead' : 'Other ways to do this';
  area.insertAdjacentHTML('beforeend', '<details class="sk-alt"><summary>' + icon('hand') + '<span>' + label + '</span></summary><div class="sk-alt-list">' +
    missing.map(i => '<button type="button" class="sk-chip sk-alt-btn" data-act="' + i + '">' + esc(s.actions[i]) + '</button>').join('') + '</div></details>');
}

/* ---------- Dock: hints, Show me, feedback, Continue ---------- */
function dockIdle(s) {
  const dock = main.querySelector('.sg-dock');
  dock.className = 'sg-dock';
  dock.innerHTML = '<div class="sg-dock-msg" id="dockMsg" hidden></div>' +
    '<div id="sceneHint" class="sg-hint" hidden><span class="sg-hint-ico" aria-hidden="true">' + icon('hint') + '</span><p>' + esc(s.hint) + '</p></div>' +
    '<div class="sg-dock-row"><button type="button" id="hintToggle" class="sg-help-btn" aria-expanded="false" aria-controls="sceneHint">' + icon('hint') + '<span>Hint</span></button>' +
    '<button type="button" id="showMe" class="sg-help-btn">' + icon('hand') + '<span>Show me</span></button></div>';
  $('hintToggle').addEventListener('click', () => setHint($('sceneHint').hidden));
  $('showMe').addEventListener('click', showMe);
}
function setHint(open) {
  const hint = $('sceneHint'), btn = $('hintToggle');
  if (!hint) return;
  hint.hidden = !open;
  btn.setAttribute('aria-expanded', String(open));
  btn.querySelector('span').textContent = open ? 'Hide hint' : 'Hint';
  if (open) { hintLevel = Math.max(hintLevel, 1); mood('teach', 2600); }
}
function message(kind, text) {
  const box = $('dockMsg');
  if (!box) return;
  box.hidden = false;
  box.className = 'sg-dock-msg is-' + kind;
  box.innerHTML = '<span class="sg-dock-ico" aria-hidden="true">' + icon(kind === 'try' ? 'again' : kind === 'info' ? 'hand' : 'check') + '</span><p>' + esc(text) + '</p>';
  box.classList.remove('is-new'); void box.offsetWidth; box.classList.add('is-new');
  announce(text);
}
function showMe() {
  const area = main.querySelector('.sg-scene-area'), s = active.steps[step];
  const shown = K.demo(area, s.actions.indexOf(s.answer));
  hintLevel = 2;
  $('showMe').classList.remove('is-nudge');
  $('showMe').querySelector('span').textContent = 'Show me again';
  mood(shown?.kind === 'tap' ? 'point' : 'demo');
  message('info', shown ? (shown.kind === 'swipe' ? 'Watch the hand, then make the same swipe.' : shown.kind === 'slide' ? 'Drag the slider the way the hand moves.' : shown.kind === 'drop' ? 'Drag the glowing icon to the spot.' : shown.kind === 'hold' ? 'Touch and hold the glowing item.' : 'Tap the glowing control.') : s.hint);
}

const PRAISE = ['Nice work!', 'That’s it!', 'Well done!', 'Exactly right!', 'Great job!'];
function kindOf(el) {
  if (!el) return 'tap';
  if (el.matches('[data-slider]')) return 'slide';
  if (el.getAttribute('role') === 'switch') return 'switch';
  if (el.matches('[data-drop]')) return 'drop';
  if (el.matches('[data-gestures]')) return 'swipe';
  if (el.matches('[data-hold]')) return 'hold';
  if (el.matches('.sk-send')) return 'send';
  if (el.matches('.sk-option')) return 'choice';
  return 'tap';
}
function succeed(el) {
  const l = active, s = l.steps[step], area = main.querySelector('.sg-scene-area'), scene = area.querySelector('.sk-scene');
  solved = true;
  clearTimeout(idleTimer);
  K.clearDemo(area);
  scene?.classList.add('is-solved');
  const kind = kindOf(el);
  if (el) {
    el.classList.add('sk-correct');
    if (el.matches('.sk-app')) el.classList.add('is-opening');
    if (el.matches('[data-gestures]')) el.classList.add('is-swiped');
    if (el.matches('.sk-send')) {
      const text = area.querySelector('[data-entry]')?.value || area.querySelector('.sk-compose-input')?.textContent || '';
      const thread = area.querySelector('.sk-thread');
      if (thread && text.trim()) { thread.insertAdjacentHTML('beforeend', '<p class="sk-bubble is-me is-new">' + esc(text) + '</p><p class="sk-delivered">Delivered</p>'); thread.scrollTop = thread.scrollHeight; }
    }
    if (el.closest('.sk-style-wifi')) el.insertAdjacentHTML('afterbegin', '<span class="sk-connected" aria-hidden="true">' + K.glyph('check') + '</span>');
  }
  for (const input of area.querySelectorAll('[data-entry]')) { input.readOnly = true; input.classList.remove('is-wrong'); }
  // The action's own consequence first, then a small reaction, then progress.
  const origin = kind === 'slide' ? el.querySelector('.sk-thumb') || el : kind === 'send' ? area.querySelector('.sk-bubble.is-new') || el : el || scene;
  FX?.burst(origin, kind);
  const fraction = (step + 1) / l.steps.length, label = 'Step ' + (step + 1) + ' of ' + l.steps.length;
  count.textContent = label;
  // The meter fills when the leaf lands, unless the learner has already moved on.
  const token = renderToken;
  if (FX && !reduced()) FX.flyTo(origin, barFill.parentElement, {onArrive: () => { if (token !== renderToken) return; setMeter(fraction, label); FX.sheen(barFill); }});
  else setMeter(fraction, label);
  mood('celebrate', 2100);
  const last = step + 1 === l.steps.length;
  const dock = main.querySelector('.sg-dock');
  dock.className = 'sg-dock is-ok';
  dock.innerHTML = '<div class="sg-dock-ok"><span class="sg-dock-badge" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span><div class="sg-dock-ok-text"><h2>' + (last ? 'You did it!' : PRAISE[(step + l.id) % PRAISE.length]) + '</h2><p>' + esc(s.feedback || 'That’s right.') + '</p></div></div>' +
    '<button type="button" class="sg-btn sg-btn-block sg-continue" id="continueBtn">' + (last ? '<span>Finish</span>' : '<span>Continue</span>') + '</button>';
  announce((last ? 'You did it! ' : 'Correct. ') + (s.feedback || ''));
  const cont = $('continueBtn');
  cont.addEventListener('click', () => {
    stopSpeaking();
    if (last) { progress?.complete(l.id); isFinished = true; } else step += 1;
    renderScene(true);
    if (!isFinished) $('skillsPrompt')?.focus({preventScroll: true});
  });
  cont.focus({preventScroll: true});
}

function choose(index, el) {
  if (solved || isFinished) return false;
  const l = active, s = l.steps[step], area = main.querySelector('.sg-scene-area');
  const option = s.actions[index];
  if (option === undefined) return false;
  nudgeLater();
  if (option !== s.answer) {
    misses += 1;
    if (misses === 1) { mood('encourage', 1700); message('try', 'Not quite — nothing changed. Try again.'); }
    else if (misses === 2) { mood('think', 2600); setHint(true); message('try', 'Still not it. Here’s a hint.'); }
    else { mood('point', 3000); setHint(true); message('try', 'Try “Show me” to see where to go.'); $('showMe')?.classList.add('is-nudge'); }
    return false;
  }
  const entry = area.querySelector('[data-entry]');
  if (s.entry && entry && normalized(entry.value) !== normalized(s.entry.expected)) {
    misses += 1;
    mood('think', 2400);
    entry.classList.add('is-wrong');
    message('try', 'Check the typing. It should say “' + s.entry.expected + '”.');
    entry.focus();
    return false;
  }
  succeed(el);
  return true;
}

/* ---------- Rendering a step ---------- */
function renderScene(advancing = false) {
  const l = active;
  renderToken += 1;
  stopSpeaking();
  solved = false; misses = 0; hintLevel = 0;
  if (!isFinished && !completionIds().has(l.id)) progress?.save({id: l.id, title: l.title, step, total: l.steps.length});
  if (isFinished) { clearTimeout(idleTimer); renderComplete(); return; }
  const s = l.steps[step];
  setMeter(step / l.steps.length, 'Step ' + (step + 1) + ' of ' + l.steps.length);
  document.title = l.title + ' · Step ' + (step + 1) + ' · SAGE';
  const scene = sceneHtml(l, s, step);
  const ask = scene.spec.ask || s.prompt;
  const why = scene.spec.why || (step === 0 && l.goal.length <= 90 ? l.goal : '');
  const tv = A ? A.unitVars(A.unitStyle('iphone', topicIndex(l))) : '';
  main.innerHTML = '<div class="sg-stage' + (advancing && !reduced() ? ' is-entering' : ' is-opening') + '" style="' + tv + '">' +
    '<section class="sg-coach-line" aria-labelledby="skillsTitle">' +
    '<span class="sg-coach-mascot" aria-hidden="true">' + (M ? M.svg({mood: step === 0 ? 'welcome' : 'teach', size: 64}) : '') + '</span>' +
    '<div class="sg-coach-text"><h1 id="skillsTitle" class="sg-sr" tabindex="-1">' + esc(l.title) + '</h1>' +
    '<p id="skillsPrompt" class="sg-instruction" tabindex="-1">' + esc(ask) + '</p>' + (why ? '<p class="sg-why">' + esc(why) + '</p>' : '') + '</div>' +
    (speech ? '<button type="button" class="sg-speak" aria-pressed="false" aria-label="Read the instruction aloud">' + icon('speaker') + '</button>' : '') + '</section>' +
    '<section class="sg-scene-area" aria-label="Practice screen: ' + esc(String(s.screen).split(' · ').pop()) + '">' + scene.html + '</section>' +
    '<footer class="sg-dock"></footer></div>';
  const area = main.querySelector('.sg-scene-area');
  altPanel(area, s, scene.reach);
  dockIdle(s);
  const api = {choose, soft: text => { message('info', text); mood('teach', 2200); }};
  K.bind(area, api);
  scene.out.bind?.(area, api);
  if (scene.fallback) area.classList.add('is-fallback');
  main.querySelector('.sg-speak')?.addEventListener('click', e => speak(ask + (why ? '. ' + why : ''), e.currentTarget));
  for (const input of area.querySelectorAll('[data-entry]')) {
    input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); area.querySelector('[data-act="' + s.actions.indexOf(s.answer) + '"]:not(.sk-alt-btn), [data-confirm]')?.focus(); } });
    input.addEventListener('focus', () => setTimeout(() => input.scrollIntoView({block: 'center', behavior: reduced() ? 'auto' : 'smooth'}), 250));
  }
  // Sage settles after introducing the step, and watches what the learner does.
  mood(step === 0 ? 'welcome' : 'teach', step === 0 ? 2300 : 2400);
  area.addEventListener('pointerdown', () => { K.clearDemo(area); nudgeLater(); if (!solved && M && sprite()?.querySelector('.sg-m')?.dataset.mood === 'point') mood('idle'); }, {passive: true});
  nudgeLater();
}

let unfollow = null;
function renderComplete() {
  const l = active, next = nextAfter(l.id), n = topicIndex(l);
  const unitLessons = ordered.filter(x => (x.kind === 'drill' || x.kind === 'sim') && x.topic === n);
  const done = completionIds();
  setMeter(1, 'Complete');
  document.title = 'Lesson complete · ' + l.title + ' · SAGE';
  UI.complete(main, {
    lesson: l.title, takeaway: l.takeaway, real: l.realPractice, badge: 'Guided practice', device: 'iphone', lessonId: l.id,
    unit: {n, title: C?.TOPICS[n]?.title || '', done: unitLessons.filter(x => done.has(x.id)).length, total: unitLessons.length, style: A?.unitStyle('iphone', n)},
    actions: [
      {label: 'Continue', href: exitUrl(l)},
      {label: 'Try it on my phone', icon: 'iphone', kind: 'secondary', href: '#guide-' + l.id},
      {label: 'Practice again', icon: 'again', kind: 'ghost', onClick: () => { step = 0; isFinished = false; renderScene(); $('skillsPrompt')?.focus({preventScroll: true}); }},
      ...(next ? [{label: 'Next lesson', icon: 'arrow', kind: 'ghost', href: next.kind === 'sim' ? './index.html?practice=' + encodeURIComponent(next.slug) : '#lesson-' + next.id}] : [])
    ]
  });
}

function renderGuide(id) {
  renderToken += 1;
  const drill = find(id), sim = appLessons.find(r => r.id === id);
  const l = drill || sim;
  if (!l) return false;
  active = null;
  clearTimeout(idleTimer);
  stopSpeaking();
  setMeter(1, '');
  document.title = 'On your phone · ' + l.title + ' · SAGE';
  UI.guide(main, {
    title: l.title, lessonId: id, device: 'iphone', real: l.realPractice, takeaway: l.takeaway,
    actions: [
      {label: 'Continue', href: exitUrl(l)},
      {label: 'Practice again', icon: 'again', kind: 'ghost', href: drill ? '#lesson-' + id : './index.html?practice=' + encodeURIComponent(sim.slug)}
    ]
  });
  $('sgGuideTitle')?.focus({preventScroll: true});
  return true;
}

function route() {
  let match = /^#(lesson|resume)-(\d+)$/.exec(location.hash);
  const l = match && find(Number(match[2]));
  exit.href = exitUrl(l || (match ? {id: Number(match[2])} : null));
  document.body.classList.toggle('is-guide', /^#guide-/.test(location.hash));
  if (l) {
    window.scrollTo(0, 0);
    active = l;
    const saved = match[1] === 'resume' ? progress?.read(l.id) : null;
    step = saved?.id === l.id && saved.total === l.steps.length && saved.step < l.steps.length ? saved.step : 0;
    isFinished = false;
    renderScene();
    $('skillsTitle').focus({preventScroll: true});
    if (M && !unfollow) unfollow = M.follow(document, () => main.querySelector('.sg-coach-mascot'));
    return;
  }
  match = /^#guide-(\d+)$/.exec(location.hash);
  if (match && renderGuide(Number(match[1]))) { window.scrollTo(0, 0); exit.href = exitUrl(find(Number(match[1])) || {id: Number(match[1])}); return; }
  // No lesson here: return to the hub (the former catalog and #progress views live there now).
  location.replace(location.hash === '#progress' ? './index.html?device=iphone#progress' : exitUrl(null));
}
exit.addEventListener('click', () => { stopSpeaking(); exit.href = exitUrl(active); });
window.addEventListener('hashchange', route);
window.addEventListener('pagehide', stopSpeaking);
document.addEventListener('visibilitychange', () => { if (document.hidden) stopSpeaking(); });
route();
})();
