/* SAGE learning path (V3): the illustrated trail that is SAGE's home screen.
   Units of connected lesson nodes on a gently winding path, the unit's
   artwork in the trail's hollow, Sage beside the next lesson, a small popover
   to begin, and the moment a finished lesson turns gold on the way back.
   Loaded before sage-app.js, which passes in its shared helpers. */
(() => {
  'use strict';
  window.SageHubPath = env => {
    const {view, nav, device, everything, intros, lessons, topics, UNITS, unitItems, unitKey, styleOf, uVars, stateOf, stepText, stepFraction, lessonLabel,
      control, icon, esc, I, A, M, FX, C, mascot, topbar, headingId, uiGet, uiSet, reduced, snapshot, byKey, introDone} = env;

    /* ---------- The learning path ---------- */
    const SEQ = [0, -.6, -.95, -.6, 0, .6, .95, .6];
    // The learner's own plan (from meeting Sage) picks "next"; nothing is locked.
    const S = window.SageProfile;
    const WARM = {textsize: 'Make text bigger', flashlight: 'Turn on the flashlight', scam: 'Spot a fake message'};
    function currentLesson(snap) {
      const {status} = snap;
      const saved = everything.find(l => l.id === [...status.saved.keys()][0]);
      if (saved) return saved;
      const p = S?.profile();
      if (p?.comfort) {
        const mine = S.recommend({lessons: everything.filter(l => l.kind !== 'intro'), stateOf: l => stateOf(l, status), profile: p, device, history: S.readHistory()});
        if (mine) return mine;
      }
      const fresh = !snap.summary.done && !status.saved.size;
      const intro = intros.find(l => !introDone(l.mode));
      if (fresh && intro) return intro;
      return C.recommend(lessons, status, topics) || intro || null;
    }
    function stopHtml(l, i, status, here, fresh) {
      const st = stateOf(l, status), isHere = l === here && st !== 'done';
      const x = SEQ[i % SEQ.length];
      const cls = 'sg-node' + (st === 'done' ? ' is-done' : st === 'started' ? ' is-started' : '') + (isHere ? ' is-current' : '');
      const ico = st === 'done' ? 'check' : isHere ? (st === 'started' ? 'play' : 'star') : l.icon;
      const p = st === 'started' ? stepFraction(l, status) : 0;
      const tag = isHere ? '<span class="sg-tag" aria-hidden="true">' + (st === 'started' ? 'Resume' : 'Start') + '</span>' : '';
      const side = x <= 0 ? 'on-right' : 'on-left';
      return '<li class="sg-stop' + (st === 'done' ? ' is-done' : '') + (isHere ? ' is-here' : '') + '" style="--x:' + x + '" data-key="' + esc(l.key) + '">' + tag +
        '<button type="button" class="' + cls + '" data-node="' + esc(l.key) + '" data-sg-focus="node:' + esc(l.key) + '" aria-expanded="false" aria-haspopup="dialog" aria-label="' + esc(lessonLabel(l, status, isHere && st === 'new' ? 'Up next' : '')) + '"' + (p ? ' style="--p:' + p.toFixed(2) + '"' : '') + '>' + icon(ico) + '</button>' +
        '<span class="sg-node-label" aria-hidden="true">' + esc(l.title) + '</span>' +
        (isHere ? '<span class="sg-path-mascot ' + side + '" aria-hidden="true">' + mascot(fresh ? 'idle' : 'welcome', 78) + '</span>' : '') + '</li>';
    }
    function unitHtml(u, snap, here, fresh) {
      const items = unitItems(u);
      if (!items.length) return '';
      const done = items.filter(l => stateOf(l, snap.status) === 'done').length, key = unitKey(u.n);
      const kicker = u.n === -1 ? 'Start here' : 'Unit ' + (u.n + 1);
      return '<section class="sg-unit" id="unit-' + key + '" data-unit="' + u.n + '" style="' + uVars(u.n) + '" aria-labelledby="unitTitle-' + key + '">' +
        '<header class="sg-unit-head"><div class="sg-unit-titles"><p class="sg-unit-kicker"><span>' + kicker + '</span><span class="sg-unit-count" data-count="' + done + '" aria-label="' + done + ' of ' + items.length + ' done">' + done + '/' + items.length + '</span></p><h2 id="unitTitle-' + key + '" tabindex="-1">' + esc(u.title) + '</h2></div>' +
        '<a class="sg-unit-list" href="#lessons" data-sg-focus="unit-list:' + key + '" aria-label="All lessons as a list">' + I.nav('list') + '<span aria-hidden="true">List</span></a></header>' +
        '<div class="sg-trail"><svg class="sg-trail-svg" aria-hidden="true" focusable="false"></svg>' +
        '<span class="sg-trail-art" aria-hidden="true">' + (A ? A.unit(styleOf(u.n).art, 152) : '') + '</span>' +
        '<ol class="sg-stops" aria-label="Lessons in ' + esc(u.title) + '">' + items.map((l, i) => stopHtml(l, i, snap.status, here, fresh)).join('') + '</ol></div></section>';
    }
    /* The trailhead: the first practice from meeting Sage, kept as a gold stop. */
    const warmup = () => { const w = S?.profile().warmup; return w ? {key: 'warmup', kind: 'warmup', title: WARM[w.id] || WARM.textsize} : null; };
    const LEAF = '<svg class="sg-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20C4 11 9.5 4.5 20 4c0 10.5-6.5 16-16 16z" fill="currentColor"/><path d="M5.5 18.5c3.5-4.5 7-7.5 11-10" stroke="#FFF4CC" stroke-width="2" stroke-linecap="round" fill="none"/></svg>';
    function trailheadHtml() {
      const w = warmup();
      if (!w) return '';
      return '<section class="sg-trailhead" aria-label="Your first lesson" style="--u:#D99A00;--u-edge:#8A5A00;--u-soft:#FFF1C2"><ol class="sg-stops"><li class="sg-stop is-done" style="--x:0" data-key="warmup">' +
        '<button type="button" class="sg-node is-done sg-node-warmup" data-node="warmup" data-sg-focus="node:warmup" aria-expanded="false" aria-haspopup="dialog" aria-label="' + esc(w.title) + '. Your first lesson. Completed.">' + LEAF + '</button>' +
        '<span class="sg-node-label" aria-hidden="true">' + esc(w.title) + '</span></li></ol></section>';
    }
    function learnView(snap, {fresh = false} = {}) {
      const here = currentLesson(snap);
      const allDone = !here;
      return '<h1 id="' + headingId + '" class="sg-sr" tabindex="-1">Learn</h1>' + topbar(snap) +
        '<div class="sg-path">' + trailheadHtml() + UNITS.map(u => unitHtml(u, snap, here, fresh)).join('') +
        (allDone ? '<div class="sg-path-end">' + mascot('celebrate', 96) + '<h2>Every lesson finished</h2><a class="sg-btn sg-btn-secondary" href="#progress" data-sg-focus="end:progress">See my progress</a></div>' : '') + '</div>';
    }
    function popHtml(l, status) {
      if (l.kind === 'warmup') {
        return '<div class="sg-pop" id="sgPop" role="dialog" aria-labelledby="sgPopTitle"><h3 id="sgPopTitle">' + esc(l.title) + '</h3><p class="sg-pop-state">Your first lesson</p>' +
          '<button type="button" class="sg-btn sg-btn-white sg-pop-go" data-sg-action="warmup">Practice again</button></div>';
      }
      const st = stateOf(l, status);
      const verb = st === 'started' ? 'Resume' : st === 'done' ? 'Practice again' : 'Start';
      const state = st === 'started' ? stepText(l, status) : st === 'done' ? 'Completed' : '';
      const guide = st === 'done' && C.guideHref(l) ? '<div class="sg-pop-more"><a href="' + esc(C.guideHref(l)) + '" data-sg-lesson data-sg-focus="guide:' + esc(l.key) + '" aria-label="On my phone: ' + esc(l.title) + '">On my phone</a></div>' : '';
      return '<div class="sg-pop" id="sgPop" role="dialog" aria-labelledby="sgPopTitle"><h3 id="sgPopTitle">' + esc(l.title) + '</h3>' + (state ? '<p class="sg-pop-state">' + esc(state) + '</p>' : '') +
        control(l, status, 'sg-btn sg-btn-white sg-pop-go', '<span>' + verb + '</span>', verb + ': ' + l.title) + guide + '</div>';
    }

    /* Trails are drawn after layout so they always pass through the nodes. */
    function drawTrails() {
      for (const unit of view.querySelectorAll('.sg-unit')) {
        const trail = unit.querySelector('.sg-trail'), svg = trail?.querySelector('.sg-trail-svg');
        if (!svg) continue;
        const tr = trail.getBoundingClientRect();
        const nodes = [...trail.querySelectorAll('.sg-node')];
        const pts = nodes.map(n => { const r = n.getBoundingClientRect(); return [r.left + r.width / 2 - tr.left, r.top + r.height / 2 - tr.top - (n.matches(':active,[aria-expanded="true"]') ? 5 : 0)]; });
        const seg = (a, b) => { const dy = b[1] - a[1]; return 'C' + a[0].toFixed(1) + ' ' + (a[1] + dy * .55).toFixed(1) + ' ' + b[0].toFixed(1) + ' ' + (b[1] - dy * .55).toFixed(1) + ' ' + b[0].toFixed(1) + ' ' + b[1].toFixed(1); };
        let base = pts.length ? 'M' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1) : '';
        let done = '';
        for (let i = 1; i < pts.length; i += 1) {
          base += seg(pts[i - 1], pts[i]);
          if (nodes[i - 1].classList.contains('is-done') && nodes[i].classList.contains('is-done')) done += '<path class="t-done" data-a="' + (i - 1) + '" d="M' + pts[i - 1][0].toFixed(1) + ' ' + pts[i - 1][1].toFixed(1) + seg(pts[i - 1], pts[i]) + '"/>';
        }
        svg.setAttribute('viewBox', '0 0 ' + Math.round(tr.width) + ' ' + Math.round(tr.height));
        svg.innerHTML = '<path class="t-base" d="' + base + '"/>' + done;
        // The unit's illustration sits in the hollow of the first bend.
        const art = trail.querySelector('.sg-trail-art'), stops = [...trail.querySelectorAll('.sg-stop')];
        const hereAt = stops.findIndex(x => x.classList.contains('is-here'));
        const pick = [2, 6, 1, 5, 3].find(i => i < stops.length && (hereAt < 0 || Math.abs(i - hereAt) > 1));
        const anchor = stops[pick ?? Math.min(2, stops.length - 1)];
        if (art) art.hidden = pick === undefined && hereAt >= 0;
        if (art && anchor) {
          const ar = anchor.getBoundingClientRect(), x = Number(anchor.style.getPropertyValue('--x')) || 0;
          art.style.top = Math.max(0, ar.top - tr.top - (stops.length > 2 ? 34 : 10)) + 'px';
          art.style.left = x <= 0 ? '' : '-.5rem'; art.style.right = x <= 0 ? '-.5rem' : '';
        }
      }
    }
    // Pause illustration loops that are scrolled out of view (cheap on older phones).
    const away = typeof IntersectionObserver === 'function' ? new IntersectionObserver(entries => {
      for (const e of entries) e.target.classList.toggle('is-away', !e.isIntersecting);
    }, {rootMargin: '120px 0px'}) : null;
    function watchAway() { if (!away) return; away.disconnect(); for (const el of view.querySelectorAll('.sg-trail-art, .sg-path-mascot')) away.observe(el); }
    let trailRaf = 0;
    const queueTrails = () => { if (!trailRaf) trailRaf = requestAnimationFrame(() => { trailRaf = 0; if (view.dataset.view === 'learn') drawTrails(); }); };
    if (typeof ResizeObserver === 'function') new ResizeObserver(queueTrails).observe(view);

    /* Lessons finished since the path was last shown animate into place. */
    const SEEN = 'seen-done:' + device;
    function freshlyDone(snap) {
      const done = everything.filter(l => stateOf(l, snap.status) === 'done').map(l => l.key);
      const raw = uiGet(SEEN);
      if (raw === null) { uiSet(SEEN, JSON.stringify(done)); return []; }
      let seen; try { seen = new Set(JSON.parse(raw)); } catch { seen = new Set(); }
      const fresh = done.filter(k => !seen.has(k));
      if (fresh.length) uiSet(SEEN, JSON.stringify(done));
      return fresh;
    }
    function celebrateFresh(keys) {
      const key = keys[keys.length - 1];
      const stop = key && view.querySelector('.sg-stop[data-key="' + CSS.escape(key) + '"]');
      if (!stop) return;
      const node = stop.querySelector('.sg-node'), unit = stop.closest('.sg-unit');
      if (reduced()) return;
      node.classList.add('is-fresh');
      const svg = unit.querySelector('.sg-trail-svg'), idx = [...unit.querySelectorAll('.sg-stop')].indexOf(stop);
      for (const pth of svg.querySelectorAll('.t-done')) {
        const a = Number(pth.dataset.a);
        if (a === idx || a === idx - 1) { const len = pth.getTotalLength(); pth.style.setProperty('--len', len); pth.style.strokeDasharray = len; pth.classList.add('is-drawing'); }
      }
      setTimeout(() => FX?.burst(node, 'drop'), 380);
      const count = unit.querySelector('.sg-unit-count');
      if (count) { const d = Number(count.dataset.count), total = count.textContent.split('/')[1]; FX?.countUp({set textContent(v) { count.textContent = v + '/' + total; }}, Math.max(0, d - 1), d, 700); }
      // Sage walks over to the next lesson.
      const here = view.querySelector('.sg-stop.is-here');
      const sprite = here?.querySelector('.sg-path-mascot');
      if (here) here.classList.add('is-arrived');
      if (sprite && here !== stop) {
        const from = node.getBoundingClientRect(), to = sprite.getBoundingClientRect();
        const dx = from.left + from.width / 2 - (to.left + to.width / 2), dy = from.top - to.top;
        if (Math.abs(dy) < innerHeight * 1.5) {
          sprite.animate([{transform: 'translate(' + dx + 'px,' + dy + 'px)'}, {transform: 'translate(' + dx * .5 + 'px,' + (dy * .5 - 30) + 'px)', offset: .5}, {transform: 'none'}],
            {duration: 900, delay: 600, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'backwards'});
        }
        setTimeout(() => M?.set(sprite, 'celebrate', {after: 1800, then: 'idle'}), 1500);
      }
    }
    function scrollToHere(smooth) {
      const target = view.querySelector('.sg-stop.is-here .sg-node') || view.querySelector('.sg-stop:not(.is-done) .sg-node');
      if (!target) return;
      const r = target.getBoundingClientRect();
      window.scrollTo({top: Math.max(0, r.top + window.scrollY - innerHeight * .42), behavior: smooth && !reduced() ? 'smooth' : 'auto'});
    }

    /* Popover */
    function closePop(focusNode) {
      const pop = view.querySelector('.sg-pop');
      if (!pop) return;
      const li = pop.closest('.sg-stop'), node = li?.querySelector('.sg-node');
      node?.setAttribute('aria-expanded', 'false'); node?.removeAttribute('aria-controls');
      li?.classList.remove('is-open');
      if (reduced()) pop.remove(); else { pop.removeAttribute('id'); pop.classList.add('is-leaving'); setTimeout(() => pop.remove(), 170); }
      if (focusNode) node?.focus({preventScroll: true});
    }
    function openPop(node) {
      const li = node.closest('.sg-stop'), l = li?.dataset.key === 'warmup' ? warmup() : byKey(li?.dataset.key);
      if (!l) return;
      const wasOpen = node.getAttribute('aria-expanded') === 'true';
      closePop(false);
      if (wasOpen) return;
      li.insertAdjacentHTML('beforeend', popHtml(l, snapshot().status));
      li.classList.add('is-open');
      const pop = li.querySelector('.sg-pop');
      // Measure layout, not the scaled first frame of the pop-in animation.
      const box = view.getBoundingClientRect(), lr = li.getBoundingClientRect(), w = pop.offsetWidth;
      const left = lr.left + lr.width / 2 - w / 2, right = left + w, margin = 12;
      let shift = 0;
      if (left < box.left + margin) shift = box.left + margin - left;
      if (right > box.right - margin) shift = box.right - margin - right;
      pop.style.setProperty('--shift', Math.round(shift) + 'px');
      node.setAttribute('aria-expanded', 'true'); node.setAttribute('aria-controls', 'sgPop');
      const navTop = innerWidth >= 900 ? innerHeight : nav.getBoundingClientRect().top;
      const pr = pop.getBoundingClientRect();
      if (pr.bottom > navTop - 12) window.scrollBy({top: pr.bottom - navTop + 28, behavior: reduced() ? 'auto' : 'smooth'});
      pop.querySelector('.sg-pop-go')?.focus({preventScroll: true});
      const sprite = view.querySelector('.sg-path-mascot');
      if (sprite && M) { const nr = node.getBoundingClientRect(); M.lookAt(sprite, nr.left + nr.width / 2, nr.top + nr.height / 2); }
    }

    return {learnView, drawTrails, queueTrails, watchAway, freshlyDone, celebrateFresh, scrollToHere, openPop, closePop};
  };
})();
