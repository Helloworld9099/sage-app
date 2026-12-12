/* Meeting Sage: the first-time introduction (window.SageOnboarding).
   One continuous scene rather than a series of pages. Sage stays alive the
   whole way: each screen has a slot for Sage, and changing screens hops the
   character from the old slot to the new one. Things the learner picks travel
   with them: the chosen phone flies into Sage's hand, the practice result
   becomes a golden leaf, and the leaf lands on the learning path.

   The flow: welcome → which phone (skipped when the phone is recognised) →
   how they use it → what they'd like to learn → a real first practice →
   celebration → keep progress safe (only when accounts are set up) → path.
   Every answer is saved as it is given, so closing SAGE resumes in place.
   Screens live in sage-onboarding-screens.js; the practice in
   sage-onboarding-lesson.js; accounts in sage-account.js. */
(() => {
  'use strict';
  const P = window.SageProfile, M = window.SageMascot, FX = window.SageMotion, ART = window.SageOnboardingArt, I = window.SageIcons;
  const hub = document.querySelector('[data-sage-hub]');
  if (!P || !M || !ART || !hub || !window.SageOnboardingScreens) return;
  const pageDevice = hub.dataset.sageHub === 'android' ? 'android' : 'iphone';
  const reduced = () => FX ? FX.reduced() : document.documentElement.classList.contains('pp-reduce-motion');
  const EASE = FX?.EASE || {out: 'ease-out', inout: 'ease-in-out', spring: 'ease-out'};
  const esc = v => String(v ?? '').replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[ch]);
  const account = () => window.SageAccount || null;
  const detected = P.detectDevice();
  let root = null, scene = null, current = null, trail = [], busy = false, timers = [], forceDevice = false, replaying = false;

  /* ---------- Flow ---------- */
  function skipDevice() { const p = P.profile(); return !forceDevice && p.deviceSource === 'detected' && Boolean(p.device); }
  function flow() {
    const f = ['welcome'];
    if (!skipDevice()) f.push('device');
    f.push('comfort', 'interest', 'intro', 'lesson', 'celebrate');
    if (account()?.available() && !account().signedIn()) f.push('backup');
    return f;
  }
  const PIPS = ['device', 'comfort', 'interest', 'lesson'];
  function pips(step) {
    const steps = PIPS.filter(s => flow().includes(s));
    const at = step === 'intro' ? 'lesson' : step;
    const i = steps.indexOf(at);
    if (i < 0) return '';
    const leaf = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 17C3 9 8 3 17 3c0 9-6 14-14 14z"/></svg>';
    return '<ol class="ob-pips" aria-hidden="true">' + steps.map((s, k) => '<li class="' + (k < i ? 'is-done' : k === i ? 'is-now' : '') + '">' + leaf + '</li>').join('') + '</ol>' +
      '<span class="sg-sr">Question ' + (i + 1) + ' of ' + steps.length + '</span>';
  }
  function bar({back = true, step, skip = '', say = true} = {}) {
    return '<div class="ob-bar">' +
      (back ? '<button type="button" class="ob-icon-btn" data-ob="back" aria-label="Back">' + I.icon('back') + '</button>' : '<span class="ob-icon-gap"></span>') +
      pips(step) +
      (skip ? '<button type="button" class="ob-skip" data-ob="skip">' + esc(skip) + '</button>' :
        say && speech ? '<button type="button" class="ob-icon-btn ob-say" data-ob="say" aria-label="Read aloud" aria-pressed="false">' + SPEAKER + '</button>' : '<span class="ob-icon-gap"></span>') +
      '</div>';
  }

  /* ---------- Read aloud (optional; nothing depends on sound) ---------- */
  const speech = 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function' ? window.speechSynthesis : null;
  const SPEAKER = '<svg class="sg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z" fill="currentColor"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
  function say(btn) {
    if (!speech) return;
    if (speech.speaking) { speech.cancel(); btn?.setAttribute('aria-pressed', 'false'); return; }
    const screen = scene.querySelector('.ob-screen');
    const parts = [...screen.querySelectorAll('[data-say]')].map(el => el.dataset.say || el.textContent.trim()).filter(Boolean);
    const u = new SpeechSynthesisUtterance(parts.join('. '));
    u.rate = .9;
    u.onend = u.onerror = () => btn?.setAttribute('aria-pressed', 'false');
    btn?.setAttribute('aria-pressed', 'true');
    speech.speak(u);
  }

  /* ---------- Motion helpers ---------- */
  const later = (fn, ms) => { const t = setTimeout(fn, reduced() ? Math.min(ms, 60) : ms); timers.push(t); return t; };
  const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };
  function rise(screen, dir) {
    if (reduced()) return;
    const items = [...screen.querySelectorAll('[data-in]')];
    for (const el of items) {
      const k = Number(el.dataset.in) || 0;
      const kind = el.dataset.inKind || 'rise';
      const from = kind === 'sprout' ? 'translateY(28px) scale(.86)' : kind === 'pop' ? 'scale(.7)' : 'translateY(' + (dir < 0 ? -14 : 16) + 'px)';
      el.animate([{transform: from, opacity: 0}, {transform: 'none', opacity: 1}], {duration: kind === 'sprout' ? 560 : 380, delay: 40 + k * 70, easing: kind === 'rise' ? EASE.out : EASE.spring, fill: 'backwards'});
    }
  }
  function sink(screen) {
    if (reduced()) return Promise.resolve();
    const items = [...screen.querySelectorAll('[data-in]')].filter(el => !el.closest('[data-sage-slot]'));
    const all = Promise.all(items.map(el => el.animate([{opacity: 1, transform: 'none'}, {opacity: 0, transform: 'translateY(8px)'}], {duration: 140, easing: EASE.in || 'ease-in', fill: 'forwards'}).finished.catch(() => {})));
    // Never let a paused or throttled animation hold the learner up.
    return Promise.race([all, new Promise(resolve => setTimeout(resolve, 200))]);
  }
  /* Move `el` so it appears to travel from `from` (a viewport rect) to where it is now. */
  function travel(el, from, {hop = 0, duration = 560, fade = false} = {}) {
    if (!el || !from || reduced()) return Promise.resolve();
    const to = el.getBoundingClientRect();
    if (!to.width || !from.width) return Promise.resolve();
    const dx = from.left - to.left, dy = from.top - to.top, sx = from.width / to.width, sy = from.height / to.height;
    const start = 'translate(' + dx + 'px,' + dy + 'px) scale(' + sx + ',' + sy + ')';
    const mid = 'translate(' + dx / 2 + 'px,' + (dy / 2 - hop) + 'px) scale(' + (sx + 1) / 2 + ',' + (sy + 1) / 2 + ')';
    el.style.transformOrigin = '0 0';
    const frames = hop ? [{transform: start}, {transform: mid, offset: .5}, {transform: 'none'}] : [{transform: start}, {transform: 'none'}];
    if (fade) { frames[0].opacity = .2; frames[frames.length - 1].opacity = 1; }
    return el.animate(frames, {duration, easing: EASE.inout, fill: 'backwards'}).finished.catch(() => {}).then(() => { el.style.transformOrigin = ''; });
  }
  /* A copy of `src` flies from its rect to `to` (a rect), then is removed. */
  function fly(srcHtml, from, to, {duration = 700, lift = 60, shrink = 1, fadeOut = true, hold = 0} = {}) {
    if (!from || !to || reduced() || !FX) return Promise.resolve();
    const L = FX.layer(), el = document.createElement('div');
    el.className = 'ob-flyer';
    el.innerHTML = srcHtml;
    el.style.cssText = 'left:' + from.left + 'px;top:' + from.top + 'px;width:' + from.width + 'px;height:' + from.height + 'px';
    L.append(el);
    const dx = to.left + to.width / 2 - (from.left + from.width / 2), dy = to.top + to.height / 2 - (from.top + from.height / 2);
    const k = (to.width / from.width) * shrink;
    return el.animate([
      {transform: 'none', opacity: 1},
      {transform: 'translate(' + dx * .45 + 'px,' + (dy * .45 - lift) + 'px) scale(' + (1 + k) / 2 + ') rotate(-8deg)', opacity: 1, offset: .5},
      {transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + k + ')', opacity: fadeOut ? .2 : 1}
    ], {duration, easing: EASE.inout, fill: 'forwards'}).finished.catch(() => {})
      .then(() => hold ? el.animate([{opacity: 1}, {opacity: 0}], {duration: 260, delay: hold, fill: 'forwards'}).finished.catch(() => {}) : null)
      .then(() => el.remove());
  }
  const rectOf = el => { const r = el?.getBoundingClientRect(); return r && r.width ? {left: r.left, top: r.top, width: r.width, height: r.height} : null; };
  /* Where a part of Sage's own drawing sits on screen (viewBox 120 × 140). */
  function partRect(sageEl, [x, y, w, h]) {
    const r = sageEl?.getBoundingClientRect();
    if (!r || !r.width) return null;
    return {left: r.left + r.width * x / 120, top: r.top + r.height * y / 140, width: r.width * w / 120, height: r.height * h / 140};
  }

  /* ---------- Rendering ---------- */
  function sage(mood, size, extra = {}) { return M.svg({mood, size, prop: P.profile().device || pageDevice, ...extra}); }
  const ctx = {P, M, FX, ART, I, esc, reduced, later, travel, fly, rectOf, partRect, bar, say, sage, pageDevice, detected, account, EASE,
    go: (step, opts) => go(step, opts), next: opts => next(opts), back: () => back(), finish: opts => finish(opts), flow,
    forceDevice: on => { forceDevice = on; }, profile: () => P.profile(), save};
  // A chosen phone is remembered straight away, so reopening SAGE opens the right practice phone.
  function save(patch) { if (patch.device) { try { localStorage.setItem('sage-practice-device-v1', patch.device); } catch { /* this visit */ } } return P.saveProfile(patch); }
  const SCREENS = window.SageOnboardingScreens(ctx);

  function build() {
    root = document.createElement('div');
    root.id = 'sgOnboarding';
    root.className = 'sg-app sg-ob';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', 'Meet Sage');
    root.innerHTML = '<div class="ob-scene"></div><p class="sg-sr" role="status" aria-live="polite" id="obLive"></p>';
    document.body.append(root);
    scene = root.querySelector('.ob-scene');
    hub.inert = true;
    hub.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.add('sg-ob-open');
    root.addEventListener('click', onClick);
    root.addEventListener('keydown', event => { if (event.key === 'Escape' && (trail.length > 1 || replaying)) { event.preventDefault(); back(); } });
  }
  function onClick(event) {
    const el = event.target.closest('[data-ob]');
    if (!el || !root.contains(el)) return;
    const action = el.dataset.ob;
    if (action === 'back') back();
    else if (action === 'say') say(el);
    else SCREENS[current]?.action?.(action, el, event);
  }

  async function go(step, {dir = 1, replace = false} = {}) {
    if (!SCREENS[step]) step = 'welcome';
    if (busy && dir > 0) return;
    busy = true;
    try { await render(step, {dir, replace}); } finally { busy = false; }
  }
  async function render(step, {dir, replace}) {
    clearTimers();
    speech?.cancel();
    const old = scene.querySelector('.ob-screen');
    const fromSage = old?.querySelector('[data-sage-slot] .sg-m');
    const sageFrom = rectOf(fromSage);
    const shared = {};
    for (const el of old?.querySelectorAll('[data-ob-share]') || []) shared[el.dataset.obShare] = {rect: rectOf(el), html: el.outerHTML};
    SCREENS[current]?.leave?.(old);
    if (old) await sink(old);
    if (replace && trail.length) trail[trail.length - 1] = step;
    else if (dir > 0) trail.push(step);
    current = step;
    if (!replaying && (step !== 'welcome' || P.onboarding().status === 'active')) P.saveOnboarding({status: 'active', step: step === 'lesson' ? 'intro' : step});
    scene.innerHTML = SCREENS[step].html();
    const screen = scene.querySelector('.ob-screen');
    screen.dataset.step = step;
    root.dataset.step = step;
    root.scrollTop = 0;
    rise(screen, dir);
    const toSage = screen.querySelector('[data-sage-slot] .sg-m');
    if (toSage && sageFrom) travel(toSage, sageFrom, {hop: 26, duration: 560});
    SCREENS[step].mount?.(screen, {shared, dir, sageFrom});
    const h = screen.querySelector('h1');
    h?.setAttribute('tabindex', '-1');
    h?.focus({preventScroll: true});
  }
  function next(opts = {}) {
    if (replaying && current === 'celebrate') { finish(opts); return; }
    const f = flow(), i = f.indexOf(current);
    const target = opts.to || f[i + 1];
    if (!target) { finish(); return; }
    go(target, opts);
  }
  function back() {
    if (!root) return false;
    if (trail.length < 2) { if (replaying) { land(); return true; } return false; }
    if (SCREENS[current]?.back?.() === true) return true;
    trail.pop();
    let prev = trail[trail.length - 1];
    if (prev === 'lesson') { trail.pop(); prev = trail[trail.length - 1]; }
    go(prev, {dir: -1});
    return true;
  }

  /* ---------- Into the learning path ---------- */
  function finish({from} = {}) {
    clearTimers();
    speech?.cancel();
    const p = P.profile();
    if (!replaying) P.saveOnboarding({status: 'done', completedAt: Date.now()});
    const device = p.device || pageDevice;
    try { localStorage.setItem('sage-practice-device-v1', device); } catch { /* this visit */ }
    window.dispatchEvent(new CustomEvent('sage-onboarding-done', {detail: {device}}));
    if (device !== pageDevice) {
      try { sessionStorage.setItem('sage-ob-landing', '1'); } catch { /* optional */ }
      const go2 = () => location.assign(device === 'android' ? './android.html#learn' : './index.html?device=iphone#learn');
      if (FX && from) FX.launch(from, '#58BE42', go2); else go2();
      return;
    }
    land();
  }
  /* Two beats: the golden leaf lands where the path begins (Sage beside it), then the
     page follows the trail down to the lesson picked for this learner, where Sage waits. */
  function land() {
    const screen = scene?.querySelector('.ob-screen');
    const sageEl = screen?.querySelector('[data-sage-slot] .sg-m');
    const sageFrom = rectOf(sageEl);
    const keep = screen?.querySelector('.sg-m[data-mood="keep"]');
    const leafFrom = rectOf(screen?.querySelector('[data-ob-share="leaf"]')) || (keep ? partRect(keep, [53, 109, 14, 15]) : null);
    const sageHtml = (sageEl?.outerHTML || '').replace(/data-mood="[a-z]+"/, 'data-mood="welcome"');
    document.documentElement.classList.remove('sg-ob-pending', 'sg-ob-open');
    hub.inert = false;
    hub.removeAttribute('aria-hidden');
    if (!/^#(learn|home)?$/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search + '#learn');
    window.SageHub?.render({});
    const here = hub.querySelector('.sg-stop.is-here');
    const sprite = here?.querySelector('.sg-path-mascot');
    const trailhead = hub.querySelector('.sg-trailhead .sg-node');
    const heading = () => hub.querySelector('#' + (pageDevice === 'android' ? 'androidTitle' : 'lessonMenuHeading'))?.focus({preventScroll: true});
    const glide = () => {
      const n = here?.querySelector('.sg-node');
      if (!n) return;
      const r = n.getBoundingClientRect();
      window.scrollTo({top: Math.max(0, r.top + window.scrollY - innerHeight * .42), behavior: reduced() ? 'auto' : 'smooth'});
    };
    let finished = false;
    const done = () => {
      if (finished) return;
      finished = true;
      if (sprite) sprite.style.visibility = '';
      root?.remove(); root = null; current = null; trail = []; replaying = false;
      window.dispatchEvent(new CustomEvent('sage-onboarding-landed'));
    };
    heading();
    if (reduced() || !root) { done(); glide(); return; }
    root.animate([{opacity: 1}, {opacity: 0}], {duration: 420, easing: 'ease', fill: 'forwards'});
    root.style.pointerEvents = 'none';
    setTimeout(done, 4200);
    if (trailhead && leafFrom) {
      window.scrollTo(0, 0);
      trailhead.classList.add('is-waiting');
      const tr = rectOf(trailhead);
      const w = tr.width * 1.1, sageTo = {left: tr.left + tr.width + 10, top: tr.top + tr.height - w * 140 / 120, width: w, height: w * 140 / 120};
      if (sprite) sprite.style.visibility = 'hidden';
      const leaf = fly(ART.goldLeaf(), leafFrom, tr, {duration: 820, lift: 90, shrink: .8}).then(() => { trailhead.classList.remove('is-waiting'); trailhead.classList.add('is-fresh'); FX?.burst(trailhead, 'drop'); });
      const hop = sageFrom ? fly(sageHtml, sageFrom, sageTo, {duration: 760, lift: 40, fadeOut: false, hold: 250}) : Promise.resolve();
      Promise.all([leaf, new Promise(r => setTimeout(r, 1100))]).then(() => {
        glide();
        setTimeout(() => { if (sprite) { sprite.style.visibility = ''; M.set(sprite, 'welcome', {after: 1600, then: 'idle'}); } }, 520);
        hop.then(done);
      });
    } else if (sprite && sageFrom) {
      sprite.style.visibility = 'hidden';
      fly(sageHtml, sageFrom, rectOf(sprite), {duration: 760, lift: 40, fadeOut: false}).then(() => { sprite.style.visibility = ''; M.set(sprite, 'welcome', {after: 1600, then: 'idle'}); done(); });
    } else setTimeout(done, 420);
  }

  /* ---------- Start ---------- */
  function start({step, replay = false} = {}) {
    if (root) return;
    if (replay) { P.saveOnboarding({status: 'active', step: 'welcome'}); forceDevice = false; }
    const p = P.profile();
    if (!p.device && detected.confident) P.saveProfile({device: detected.device, deviceSource: 'detected'});
    build();
    const f = flow();
    // Coming back from a provider's sign-in page lands on the backup screen even if already signed in.
    let at = step && (f.includes(step) || step === 'backup') ? step : step === 'returning' ? 'returning' : 'welcome';
    if (at === 'lesson') at = 'intro';
    trail = at === 'welcome' || at === 'returning' ? [] : f.includes(at) ? f.slice(0, f.indexOf(at)) : f.slice();
    if (at === 'returning') trail = ['welcome'];
    go(at, {dir: 1});
  }
  function replayWarmup() {
    if (root) return;
    replaying = true;
    build();
    trail = [];
    current = null;
    go('lesson', {dir: 1});
  }
  window.SageOnboarding = {start, back: () => (root ? back() || true : false), isOpen: () => Boolean(root), replayWarmup, finish, close: () => { if (root) land(); }};

  if (P.pending()) start({step: P.onboarding().step});
  else {
    document.documentElement.classList.remove('sg-ob-pending');
    let landing = false;
    try { landing = sessionStorage.getItem('sage-ob-landing') === '1'; sessionStorage.removeItem('sage-ob-landing'); } catch { /* optional */ }
    if (landing) requestAnimationFrame(() => window.dispatchEvent(new CustomEvent('sage-onboarding-landed')));
  }
})();
