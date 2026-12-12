/* The first practice (window.SageWarmup): one short, useful skill chosen
   from the learner's answers, on a practice iPhone or Android, with the real
   consequence shown in the scene.
     textsize    "Mostly calls and texts": slide Text Size; the message grows
     flashlight  "Photos, apps and the internet": open Control Center or
                 Quick Settings, tap the flashlight; the dark room lights up
     scam        "Comfortable": judge a text, then report it; it disappears
   Sage gives one instruction at a time and demonstrates with a drawn hand.
   Every gesture has a button alternative; nothing is timed. */
(() => {
  'use strict';
  const M = () => window.SageMascot, FX = () => window.SageMotion;
  const reduced = () => document.documentElement.classList.contains('pp-reduce-motion') || Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  const G = {
    flash: '<path d="M8 3h8v3l-2.5 3.5V20a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1V9.5L8 6z"/>', wifi: '<path d="M3 9a13.5 13.5 0 0 1 18 0M6 12.3a9 9 0 0 1 12 0M9 15.5a4.6 4.6 0 0 1 6 0"/>',
    bt: '<path d="m7 7.5 10 9-5 4.5V3l5 4.5-10 9"/>', plane: '<path d="M21 15.5v-1.8l-7.5-4.6V4a1.5 1.5 0 0 0-3 0v5.1L3 13.7v1.8l7.5-2.3v5l-2 1.5V21l3.5-1 3.5 1v-1.3l-2-1.5v-5z"/>',
    cell: '<path d="M5 19v-3M9.5 19v-6M14 19V9.5M18.5 19V5.5"/>', timer: '<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 2M10 3h4"/>',
    calc: '<rect x="5" y="3.5" width="14" height="17" rx="2.5"/><path d="M8 7.5h8M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/>',
    camera: '<path d="M4 8.5a2 2 0 0 1 2-2h2l1.6-2h4.8l1.6 2h2a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><circle cx="12" cy="12.6" r="3.4"/>',
    moon: '<path d="M14.5 3.5A8.5 8.5 0 1 0 20.5 15 7 7 0 0 1 14.5 3.5z"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
    person: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.8 20c.9-3.7 3.8-5.7 7.2-5.7s6.3 2 7.2 5.7"/>', back: '<path d="M15 5.5 8.5 12l6.5 6.5"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>', hand: '<path d="M8 13V5.8a1.5 1.5 0 0 1 3 0V11m0-1.5V4.5a1.5 1.5 0 0 1 3 0V11m0-4.5a1.5 1.5 0 0 1 3 0V13a7 7 0 0 1-7 7h-.6a6 6 0 0 1-4.8-2.4L4 16a1.6 1.6 0 0 1 2.4-2.1L8 15.3"/>'
  };
  const glyph = (k, cls = '') => '<svg class="wu-g ' + cls + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + G[k] + '</svg>';
  const HAND = '<svg viewBox="0 0 60 72" aria-hidden="true"><path d="M17 5c3.6 0 6 2.6 6 6v19.5l2-.4V24c0-3 2.3-5 5-5s5 2 5 5v4.6c.8-.5 1.8-.8 2.8-.8 2.7 0 4.8 2 4.8 4.8v1.9c.7-.4 1.6-.6 2.5-.6 2.7 0 4.9 2.1 4.9 4.9V50c0 10-7.4 18-18 18h-4.4c-6 0-10.6-2.6-13.9-7.6L5.6 49.4c-1.6-2.4-1-5.6 1.4-7.1 2.2-1.4 5.2-.8 6.7 1.3l3.3 4.6V11c0-3.4 2.4-6 6-6z" transform="translate(-6 -2)" fill="#fff" stroke="#25282B" stroke-width="3" stroke-linejoin="round"/></svg>';
  const SAY = {
    textsize: {first: 'Slide the circle to the right.', done: 'Much easier to read!'},
    flashlight: {iphone: 'Swipe down from the top-right corner.', android: 'Swipe down from the top of the screen.', tap: 'Tap the flashlight.', done: 'There are your glasses!'},
    scam: {first: 'Is this message safe?', again: 'Look again. Is it safe?', report: 'Good eye! Now report it.', confirm: 'Tap to report it.', done: 'Nice catch! It’s gone.'}
  };
  let st = null;

  /* ---------- Scenes ---------- */
  const status = d => '<div class="wu-status"><span>9:41</span>' + (d === 'iphone' ? '<i class="wu-island"></i>' : '<i class="wu-hole"></i>') + '<span class="wu-status-r">' + glyph('cell') + glyph('wifi') + '</span></div>';
  const navbar = d => d === 'android' ? '<div class="wu-nav" aria-hidden="true"><i class="wu-tri"></i><i class="wu-circ"></i><i class="wu-sq"></i></div>' : '<div class="wu-homebar" aria-hidden="true"></div>';
  const avatar = '<span class="wu-avatar">' + glyph('person') + '</span>';
  function scene(kind, d) {
    if (kind === 'textsize') {
      return '<div class="wu-screen wu-msgs">' + status(d) + '<div class="wu-chat-head">' + avatar + '<b>Maya</b></div>' +
        '<div class="wu-chat" style="--wu-text:0"><p class="wu-bubble wu-in" data-share-result>Lunch on Sunday? 🌼</p><p class="wu-bubble wu-in">Bring the garden photos!</p><p class="wu-bubble wu-out">Yes! See you at noon.</p></div>' +
        '<div class="wu-sheet"><p class="wu-sheet-title">Text Size</p><div class="wu-range-row"><span class="wu-a-sm" aria-hidden="true">A</span>' +
        '<input class="wu-range" type="range" min="0" max="100" step="1" value="10" aria-label="Practice text size" data-range>' +
        '<span class="wu-a-lg" aria-hidden="true">A</span></div></div>' + navbar(d) + '</div>';
    }
    if (kind === 'flashlight') {
      const tiles = ['#58BE42', '#27A9E5', '#FFC83D', '#FF8A65', '#8F6BE8', '#19B3A3', '#E2557A', '#FFA23A'];
      const home = '<div class="wu-home">' + tiles.map(c => '<i style="--c:' + c + '"></i>').join('') + '</div>';
      const panel = d === 'iphone'
        ? '<div class="wu-cc" data-panel aria-hidden="true"><div class="wu-cc-grid"><div class="wu-cc-net"><span class="is-on-o">' + glyph('plane') + '</span><span class="is-on-g">' + glyph('cell') + '</span><span class="is-on-b">' + glyph('wifi') + '</span><span class="is-on-b">' + glyph('bt') + '</span></div>' +
          '<div class="wu-cc-slider"><i style="--v:.6"></i>' + glyph('sun') + '</div><div class="wu-cc-slider"><i style="--v:.4"></i>' + glyph('moon') + '</div>' +
          '<button type="button" class="wu-tile wu-flash" data-flash aria-pressed="false" aria-label="Flashlight" tabindex="-1">' + glyph('flash') + '</button>' +
          '<button type="button" class="wu-tile" data-other aria-label="Timer" tabindex="-1">' + glyph('timer') + '</button><button type="button" class="wu-tile" data-other aria-label="Calculator" tabindex="-1">' + glyph('calc') + '</button>' +
          '<button type="button" class="wu-tile" data-other aria-label="Camera" tabindex="-1">' + glyph('camera') + '</button></div></div>'
        : '<div class="wu-qs" data-panel aria-hidden="true"><p class="wu-qs-time">9:41 <small>Wed, Dec 10</small></p><div class="wu-qs-bright"><i></i>' + glyph('sun') + '</div><div class="wu-qs-grid">' +
          '<button type="button" class="wu-pill is-on" data-other tabindex="-1">' + glyph('wifi') + '<span>Internet</span></button><button type="button" class="wu-pill" data-other tabindex="-1">' + glyph('bt') + '<span>Bluetooth</span></button>' +
          '<button type="button" class="wu-pill wu-flash" data-flash aria-pressed="false" tabindex="-1">' + glyph('flash') + '<span>Flashlight</span></button><button type="button" class="wu-pill" data-other tabindex="-1">' + glyph('moon') + '<span>Do Not Disturb</span></button></div></div>';
      return '<div class="wu-screen wu-night" data-swipe>' + status(d) + home + panel + '<span class="wu-corner' + (d === 'android' ? ' is-top' : '') + '" aria-hidden="true"></span>' + navbar(d) + '</div>';
    }
    const ios = d === 'iphone';
    return '<div class="wu-screen wu-msgs wu-scam">' + status(d) + '<div class="wu-chat-head">' + glyph('back', 'wu-back') + avatar + '<b>+1 (555) 013-2291</b></div>' +
      '<div class="wu-chat"><p class="wu-day">Today 9:38</p><div class="wu-bubble wu-in wu-fake" data-share-result>Parcel Service: Your package is on hold. <span class="wu-clue" data-clue="Rush to pay">Pay a $1.99 fee today</span>: ' +
      '<span class="wu-link wu-clue" data-clue="Strange web address">parcel-redelivery-fee.co/pay</span></div>' +
      '<p class="wu-clues" aria-live="polite"><span>Strange web address</span><span>Rush to pay</span></p>' +
      '<p class="wu-gone" hidden>' + glyph('shield') + '<span>Reported and deleted</span></p></div>' +
      (ios ? '<p class="wu-junk">The sender is not in your contact list.<br><button type="button" class="wu-report" data-report tabindex="-1">Report Junk</button></p>'
        : '<p class="wu-junk wu-junk-a"><button type="button" class="wu-report wu-chipbtn" data-report tabindex="-1">Report spam</button><button type="button" class="wu-chipbtn" data-other tabindex="-1">Add contact</button></p>') +
      '<div class="wu-confirm" hidden>' + (ios ? '<button type="button" class="wu-danger" data-confirm tabindex="-1">Delete and Report Junk</button><button type="button" class="wu-cancel" data-cancel tabindex="-1">Cancel</button>'
        : '<p class="wu-dialog-t">Report spam?</p><div class="wu-dialog-a"><button type="button" class="wu-text-btn" data-cancel tabindex="-1">Cancel</button><button type="button" class="wu-text-btn is-strong" data-confirm tabindex="-1">Report</button></div>') + '</div>' + navbar(d) + '</div>';
  }

  function html({device: d, kind, bar, sage}) {
    const first = kind === 'flashlight' ? SAY.flashlight[d] : SAY[kind].first;
    return '<section class="ob-screen ob-lesson ob-lesson-' + kind + '" aria-labelledby="obTitle">' + bar +
      '<header class="ob-ask"><div class="ob-sage ob-sage-sm" data-sage-slot>' + sage('teach', 84) + '</div><div class="ob-bubble" data-in="0"><h1 id="obTitle" data-say>' + first + '</h1></div></header>' +
      '<div class="ob-lesson-stage">' + (kind === 'flashlight' ? '<div class="wu-room" aria-hidden="true">' + window.SageOnboardingArt.room() + '<span class="wu-glasses">' + window.SageOnboardingArt.glasses() + '</span></div><div class="wu-dark" aria-hidden="true"></div>' : '') +
      '<div class="wu-phone wu-' + d + '" data-ob-share="practice" role="group" aria-label="Practice ' + (d === 'android' ? 'Android' : 'iPhone') + '">' + scene(kind, d) + '</div></div>' +
      (kind === 'scam' ? '<div class="wu-choices" role="group" aria-labelledby="obTitle"><button type="button" class="sg-btn sg-btn-secondary" data-ob="judge" data-safe="1">Looks safe</button><button type="button" class="sg-btn sg-btn-secondary" data-ob="judge" data-safe="0">Looks like a trick</button></div>' : '') +
      '<div class="wu-tools"><button type="button" class="ob-tool" data-ob="showme">' + glyph('hand') + '<span>Show me</span></button>' +
      (kind !== 'scam' ? '<button type="button" class="ob-tool" data-ob="buttons" aria-expanded="false"><span>Use buttons instead</span></button>' : '') + '</div>' +
      '<div class="wu-alt" hidden>' + (kind === 'textsize' ? '<button type="button" class="sg-btn sg-btn-secondary" data-ob="smaller" aria-label="Smaller text">A−</button><button type="button" class="sg-btn sg-btn-secondary" data-ob="bigger" aria-label="Bigger text">A+</button>'
        : '<button type="button" class="sg-btn sg-btn-secondary" data-ob="open-panel">Open ' + (d === 'android' ? 'Quick Settings' : 'Control Center') + '</button>') + '</div>' +
      '<div class="ob-actions wu-next" hidden><button type="button" class="sg-btn sg-btn-block" data-ob="lesson-continue">Continue</button></div></section>';
  }

  /* ---------- Shared lesson behaviour ---------- */
  function instruct(text, mood) {
    const h = st.screen.querySelector('h1');
    h.textContent = text;
    h.dataset.say = text;
    const live = document.getElementById('obLive');
    if (live) live.textContent = text;
    if (!reduced()) st.screen.querySelector('.ob-bubble').animate([{transform: 'scale(.94)', opacity: .4}, {transform: 'none', opacity: 1}], {duration: 320, easing: 'cubic-bezier(.34,1.56,.64,1)'});
    if (mood) M().set(st.sage, mood, {after: 2200, then: 'idle'});
  }
  function soft(text) { instruct(text, 'encourage'); }
  function clearDemo() { st.screen.querySelectorAll('.wu-hand,.wu-target').forEach(el => el.classList.contains('wu-hand') ? el.remove() : el.classList.remove('wu-target')); }
  /* A drawn hand shows the motion: tap, or press-and-move from a to b. */
  function demo() {
    if (!st || st.finished) return;
    clearDemo();
    const spec = st.demo?.();
    if (!spec) return;
    const stage = st.screen.querySelector('.ob-lesson-stage'), box = stage.getBoundingClientRect();
    const at = (x, y) => [x - box.left, y - box.top];
    const r = spec.el.getBoundingClientRect();
    const a = spec.from ? at(...spec.from) : at(r.left + r.width / 2, r.top + r.height / 2), b = spec.to ? at(...spec.to) : a;
    spec.el.classList.add('wu-target');
    M().set(st.sage, spec.kind === 'tap' ? 'point' : 'demo', {after: 2600, then: 'idle'});
    const hand = document.createElement('span');
    hand.className = 'wu-hand' + (spec.kind === 'tap' ? ' is-tap' : '');
    hand.innerHTML = HAND + '<i class="wu-ring"></i>';
    hand.style.cssText = 'left:' + a[0] + 'px;top:' + a[1] + 'px';
    stage.append(hand);
    if (reduced()) { if (b !== a) { hand.style.left = b[0] + 'px'; hand.style.top = b[1] + 'px'; } return; }
    const dx = b[0] - a[0], dy = b[1] - a[1];
    hand.animate(spec.kind === 'tap'
      ? [{transform: 'translate(10px, 26px)', opacity: 0}, {transform: 'none', opacity: 1, offset: .3}, {transform: 'scale(.88)', offset: .45}, {transform: 'none', offset: .6}, {transform: 'scale(.88)', offset: .72}, {transform: 'none', opacity: 1, offset: .86}, {transform: 'none', opacity: 0}]
      : [{transform: 'translate(0, 18px)', opacity: 0}, {transform: 'none', opacity: 1, offset: .2}, {transform: 'scale(.9)', offset: .3}, {transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.9)', offset: .78}, {transform: 'translate(' + dx + 'px,' + dy + 'px)', opacity: 1, offset: .88}, {transform: 'translate(' + dx + 'px,' + dy + 'px)', opacity: 0}],
      {duration: spec.kind === 'tap' ? 1700 : 2100, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'both'}).finished.then(() => hand.remove(), () => hand.remove());
  }
  function idle() { clearTimeout(st.idle); st.idle = setTimeout(() => { if (st && !st.finished) demo(); idle(); }, 9000); }
  function touched() { if (!st) return; clearDemo(); idle(); }
  function finish(resultEl, burst, text) {
    if (st.finished) return;
    st.finished = true;
    clearTimeout(st.idle);
    clearDemo();
    resultEl?.setAttribute('data-ob-share', 'result');
    instruct(text);
    M().set(st.sage, 'celebrate', {after: 2600, then: 'idle'});
    if (FX() && !reduced() && resultEl) FX().burst(resultEl, burst);
    st.done(st.kind);
    for (const el of st.screen.querySelectorAll('.wu-tools,.wu-alt,.wu-choices')) el.hidden = true;
    const next = st.screen.querySelector('.wu-next');
    next.hidden = false;
    if (!reduced()) next.animate([{transform: 'translateY(16px) scale(.96)', opacity: 0}, {transform: 'none', opacity: 1}], {duration: 420, easing: 'cubic-bezier(.34,1.56,.64,1)'});
  }

  /* ---------- Text size ---------- */
  function mountTextsize() {
    const range = st.screen.querySelector('[data-range]'), chat = st.screen.querySelector('.wu-chat');
    const apply = () => { chat.style.setProperty('--wu-text', (range.value / 100).toFixed(3)); if (range.value >= 75) finish(chat.querySelector('[data-share-result]'), 'slide', SAY.textsize.done); };
    range.addEventListener('input', () => { touched(); apply(); });
    range.addEventListener('pointerdown', touched);
    st.step = v => { range.value = Math.max(0, Math.min(100, Number(range.value) + v)); apply(); };
    st.demo = () => { const r = range.getBoundingClientRect(), y = r.top + r.height / 2; return {el: range, kind: 'drag', from: [r.left + r.width * range.value / 100, y], to: [r.left + r.width * .86, y]}; };
  }

  /* ---------- Flashlight ---------- */
  function mountFlashlight() {
    const screen = st.screen.querySelector('[data-swipe]'), panel = screen.querySelector('[data-panel]'), corner = screen.querySelector('.wu-corner');
    let start = null;
    const open = () => {
      if (st.open) return;
      st.open = true;
      panel.classList.add('is-open');
      panel.removeAttribute('aria-hidden');
      corner.hidden = true;
      panel.querySelectorAll('button').forEach(b => b.removeAttribute('tabindex'));
      st.screen.querySelector('[data-ob="open-panel"]')?.setAttribute('hidden', '');
      instruct(SAY.flashlight.tap, 'teach');
      setTimeout(() => { if (st && !st.finished) demo(); }, reduced() ? 0 : 700);
    };
    screen.addEventListener('pointerdown', e => {
      touched();
      if (st.open || e.target.closest('button')) return;
      const r = screen.getBoundingClientRect();
      start = {x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, py: e.clientY};
      screen.setPointerCapture?.(e.pointerId);
    });
    screen.addEventListener('pointermove', e => { if (start && !st.open) screen.style.setProperty('--pull', Math.max(0, Math.min(1, (e.clientY - start.py) / 160)).toFixed(2)); });
    const end = e => {
      if (!start) return;
      const dy = e.clientY - start.py, s0 = start;
      start = null;
      screen.style.removeProperty('--pull');
      if (st.open) return;
      if (dy < 36) { if (dy > -10) soft(st.device === 'iphone' ? 'Put your finger at the top-right corner, then slide down.' : 'Put your finger at the very top, then slide down.'); return; }
      if (s0.y > .3) { soft('Start a little higher, at the very top of the screen.'); return; }
      if (st.device === 'iphone' && s0.x < .45) { soft('That side shows notifications. Try the right side.'); return; }
      open();
    };
    screen.addEventListener('pointerup', end);
    screen.addEventListener('pointercancel', () => { start = null; screen.style.removeProperty('--pull'); });
    panel.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b || !st.open) return;
      touched();
      if (b.matches('[data-flash]')) {
        b.setAttribute('aria-pressed', 'true');
        b.classList.add('is-lit');
        st.screen.classList.add('is-lit');
        finish(b, 'tap', SAY.flashlight.done);
      } else if (!st.finished) { b.animate?.([{transform: 'translateX(0)'}, {transform: 'translateX(-4px)'}, {transform: 'translateX(4px)'}, {transform: 'none'}], {duration: 280}); soft('That’s a different button. Look for the flashlight.'); }
    });
    st.openPanel = open;
    st.demo = () => {
      if (st.open) return {el: panel.querySelector('[data-flash]'), kind: 'tap'};
      const r = screen.getBoundingClientRect(), x = st.device === 'iphone' ? r.left + r.width * .84 : r.left + r.width * .5;
      return {el: corner, kind: 'swipe', from: [x, r.top + r.height * .03], to: [x, r.top + r.height * .36]};
    };
  }

  /* ---------- A suspicious message ---------- */
  function mountScam() {
    const phone = st.screen.querySelector('.wu-scam'), confirm = phone.querySelector('.wu-confirm');
    st.judge = safe => {
      touched();
      phone.classList.add('show-clues');
      if (safe) { instruct(SAY.scam.again, 'think'); return; }
      st.judged = true;
      st.screen.querySelector('.wu-choices').hidden = true;
      phone.querySelectorAll('[data-report],[data-other],[data-confirm],[data-cancel]').forEach(b => b.removeAttribute('tabindex'));
      phone.classList.add('can-report');
      instruct(SAY.scam.report, 'encourage');
      setTimeout(() => { if (st && !st.finished) demo(); }, reduced() ? 0 : 900);
    };
    phone.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b || !st.judged || st.finished) return;
      touched();
      if (b.matches('[data-report]')) { confirm.hidden = false; phone.classList.add('is-confirming'); instruct(SAY.scam.confirm); confirm.querySelector('[data-confirm]').focus({preventScroll: true}); }
      else if (b.matches('[data-cancel]')) { confirm.hidden = true; phone.classList.remove('is-confirming'); instruct(SAY.scam.report); }
      else if (b.matches('[data-confirm]')) {
        confirm.hidden = true;
        phone.classList.remove('is-confirming');
        const bubble = phone.querySelector('.wu-fake'), gone = phone.querySelector('.wu-gone');
        const after = () => { bubble.hidden = true; phone.querySelector('.wu-junk').hidden = true; gone.hidden = false; finish(gone, 'choice', SAY.scam.done); };
        if (reduced()) after(); else bubble.animate([{transform: 'none', opacity: 1}, {transform: 'scale(.4) rotate(-8deg)', opacity: 0}], {duration: 420, easing: 'cubic-bezier(.55,0,.75,.2)', fill: 'forwards'}).finished.then(after, after);
      } else if (b.matches('[data-other]')) soft('Not that one. Report it instead.');
    });
    st.demo = () => {
      if (!st.judged) return {el: st.screen.querySelector('[data-safe="0"]'), kind: 'tap'};
      return {el: phone.querySelector(phone.classList.contains('is-confirming') ? '[data-confirm]' : '[data-report]'), kind: 'tap'};
    };
  }

  function mount(screen, {device, kind, done, shared}) {
    st = {screen, device, kind, done, sage: screen.querySelector('[data-sage-slot] .sg-m'), finished: false};
    if (kind === 'textsize') mountTextsize(); else if (kind === 'flashlight') mountFlashlight(); else mountScam();
    const phone = screen.querySelector('.wu-phone');
    if (shared?.practice && window.SageOnboardingArt && !reduced()) {
      const to = phone.getBoundingClientRect(), from = shared.practice.rect;
      phone.animate([{transform: 'translate(' + (from.left - to.left) + 'px,' + (from.top - to.top) + 'px) scale(' + (from.width / to.width) + ')', transformOrigin: '0 0', opacity: .3}, {transform: 'none', transformOrigin: '0 0', opacity: 1}], {duration: 520, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'backwards'});
    }
    setTimeout(() => { if (st?.screen === screen) demo(); }, reduced() ? 50 : 1100);
    idle();
  }
  function action(a, el) {
    if (!st) return;
    if (a === 'showme') { touched(); demo(); }
    if (a === 'buttons') { const alt = st.screen.querySelector('.wu-alt'); alt.hidden = !alt.hidden; el.setAttribute('aria-expanded', String(!alt.hidden)); alt.querySelector('button')?.focus(); }
    if (a === 'bigger') { touched(); st.step(25); }
    if (a === 'smaller') { touched(); st.step(-25); }
    if (a === 'open-panel') { touched(); st.openPanel(); }
    if (a === 'judge') st.judge(el.dataset.safe === '1');
  }
  function leave() { if (st) clearTimeout(st.idle); st = null; }

  window.SageWarmup = {html, mount, action, leave, SAY};
})();
