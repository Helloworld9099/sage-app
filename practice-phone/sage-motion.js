/* SAGE motion primitives (window.SageMotion).
   One small vocabulary shared by the learning path, lessons, completion and
   the hub: timings and easings match the CSS tokens in sage-ui.css. Every
   helper checks the learner's reduced-motion preference first and then does
   nothing (or the static end state), so meaning never depends on movement.
   Uses the Web Animations API only; no dependencies. */
(() => {
  'use strict';
  const EASE = {out: 'cubic-bezier(.22, 1, .36, 1)', spring: 'cubic-bezier(.34, 1.56, .64, 1)', inout: 'cubic-bezier(.65, 0, .35, 1)', in: 'cubic-bezier(.55, 0, .75, .2)'};
  const T = {press: 110, fast: 180, base: 260, slow: 440};
  const reduced = () => document.documentElement.classList.contains('pp-reduce-motion') || Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  const rand = (a, b) => a + Math.random() * (b - a);

  function play(el, frames, opts = {}) {
    if (!el || reduced() || typeof el.animate !== 'function') return Promise.resolve();
    const a = el.animate(frames, {duration: T.base, easing: EASE.out, fill: 'none', ...opts});
    return a.finished.catch(() => {});
  }

  /* A fixed layer above everything for particles and flying pieces. */
  function layer() {
    let l = document.querySelector('.sg-fx-layer');
    if (!l) { l = document.createElement('div'); l.className = 'sg-fx-layer'; l.setAttribute('aria-hidden', 'true'); document.body.append(l); }
    return l;
  }
  const centre = el => { const r = el.getBoundingClientRect(); return {x: r.left + r.width / 2, y: r.top + r.height / 2, r}; };
  const LEAF = c => '<svg viewBox="0 0 20 20" width="100%" height="100%"><path d="M3 17C3 9 8 3 17 3c0 9-6 14-14 14z" fill="' + c + '"/><path d="M4 16c3-4 6-7 10-10" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".55" fill="none"/></svg>';
  const STAR = c => '<svg viewBox="0 0 20 20" width="100%" height="100%"><path d="M10 0q1.6 8.4 10 10-8.4 1.6-10 10-1.6-8.4-10-10 8.4-1.6 10-10z" fill="' + c + '"/></svg>';
  const PALETTES = {
    leaf: ['#58BE42', '#8ED673', '#39962A', '#A6E38C'],
    gold: ['#FFC83D', '#FFD978', '#F5A623'],
    party: ['#58BE42', '#FFC83D', '#27A9E5', '#FF8A65', '#E2557A', '#8ED673'],
    sky: ['#27A9E5', '#7CCBF0', '#B9E3F7']
  };
  /* Each interaction gets its own consequence, not one generic effect. */
  const KINDS = {
    tap: {ring: 2, pieces: 7, shape: 'star', palette: 'gold', spread: 46},
    switch: {ring: 1, pieces: 6, shape: 'star', palette: 'leaf', spread: 40},
    slide: {ring: 0, pieces: 9, shape: 'leaf', palette: 'leaf', spread: 60},
    drop: {ring: 2, pieces: 10, shape: 'leaf', palette: 'leaf', spread: 58},
    swipe: {ring: 1, pieces: 8, shape: 'dot', palette: 'sky', spread: 70},
    hold: {ring: 3, pieces: 6, shape: 'star', palette: 'gold', spread: 44},
    send: {ring: 0, pieces: 8, shape: 'dot', palette: 'sky', spread: 52, rise: true},
    choice: {ring: 1, pieces: 9, shape: 'leaf', palette: 'leaf', spread: 54},
    type: {ring: 1, pieces: 6, shape: 'dot', palette: 'sky', spread: 40},
    big: {ring: 2, pieces: 22, shape: 'mix', palette: 'party', spread: 140}
  };
  function burst(el, kind = 'tap', at) {
    if (!el || reduced()) return;
    const k = KINDS[kind] || KINDS.tap, colors = PALETTES[k.palette];
    const c = at || centre(el), L = layer();
    for (let i = 0; i < k.ring; i += 1) {
      const ring = document.createElement('span');
      ring.className = 'sg-fx-ring';
      ring.style.cssText = 'left:' + c.x + 'px;top:' + c.y + 'px;border-color:' + colors[0];
      L.append(ring);
      ring.animate([{transform: 'translate(-50%,-50%) scale(.3)', opacity: .9}, {transform: 'translate(-50%,-50%) scale(' + (2.2 + i * .9) + ')', opacity: 0}],
        {duration: 620 + i * 160, delay: i * 90, easing: EASE.out, fill: 'both'}).finished.then(() => ring.remove(), () => ring.remove());
    }
    for (let i = 0; i < k.pieces; i += 1) {
      const p = document.createElement('span');
      const shape = k.shape === 'mix' ? ['leaf', 'star', 'dot', 'bar'][i % 4] : k.shape;
      const col = colors[i % colors.length];
      const size = shape === 'dot' ? rand(6, 11) : shape === 'bar' ? 8 : rand(11, 17);
      p.className = 'sg-fx-piece';
      p.style.cssText = 'left:' + c.x + 'px;top:' + c.y + 'px;width:' + size + 'px;height:' + (shape === 'bar' ? size * 1.7 : size) + 'px;' +
        (shape === 'dot' ? 'border-radius:50%;background:' + col : shape === 'bar' ? 'border-radius:2px;background:' + col : '');
      if (shape === 'leaf') p.innerHTML = LEAF(col);
      if (shape === 'star') p.innerHTML = STAR(col);
      L.append(p);
      const ang = (i / k.pieces) * Math.PI * 2 + rand(-.35, .35) - (k.rise ? Math.PI / 2 : 0) * 0;
      const dist = k.spread * rand(.7, 1.25);
      const dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist * (k.rise ? .5 : 1) - (k.rise ? rand(30, 60) : 0);
      const rot = rand(-260, 260);
      p.animate([
        {transform: 'translate(-50%,-50%) scale(.2) rotate(0deg)', opacity: 1},
        {transform: 'translate(calc(-50% + ' + dx * .7 + 'px), calc(-50% + ' + dy * .7 + 'px)) scale(1.1) rotate(' + rot * .6 + 'deg)', opacity: 1, offset: .55},
        {transform: 'translate(calc(-50% + ' + dx + 'px), calc(-50% + ' + (dy + (k.rise ? -10 : 22)) + 'px)) scale(.7) rotate(' + rot + 'deg)', opacity: 0}
      ], {duration: rand(680, 980), delay: rand(0, 90), easing: EASE.out, fill: 'both'}).finished.then(() => p.remove(), () => p.remove());
    }
  }

  /* A leaf travels on an arc from where the learner acted to the progress bar. */
  function flyTo(fromEl, toEl, {color = '#58BE42', onArrive} = {}) {
    if (!fromEl || !toEl || reduced()) { onArrive?.(); return Promise.resolve(); }
    const a = centre(fromEl), b = centre(toEl), L = layer();
    const p = document.createElement('span');
    p.className = 'sg-fx-piece sg-fx-flyer';
    p.style.cssText = 'left:' + a.x + 'px;top:' + a.y + 'px;width:22px;height:22px';
    p.innerHTML = LEAF(color);
    L.append(p);
    const dx = b.x - a.x, dy = b.y - a.y, lift = Math.min(-60, dy * .4);
    return p.animate([
      {transform: 'translate(-50%,-50%) scale(.4) rotate(0)', opacity: 0},
      {transform: 'translate(calc(-50% + ' + dx * .25 + 'px), calc(-50% + ' + lift + 'px)) scale(1.25) rotate(-80deg)', opacity: 1, offset: .35},
      {transform: 'translate(calc(-50% + ' + dx + 'px), calc(-50% + ' + dy + 'px)) scale(.6) rotate(-200deg)', opacity: .9}
    ], {duration: 720, easing: EASE.inout, fill: 'both'}).finished.then(() => { p.remove(); onArrive?.(); }, () => { p.remove(); onArrive?.(); });
  }

  function countUp(el, from, to, ms = 700, fmt = v => String(Math.round(v))) {
    if (!el) return;
    if (reduced() || from === to) { el.textContent = fmt(to); return; }
    const t0 = performance.now();
    const step = now => {
      const k = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - k, 3);
      el.textContent = fmt(from + (to - from) * e);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* A light sweep across a bar or button to mark that it just changed. */
  function sheen(el) {
    if (!el || reduced()) return;
    const s = document.createElement('i');
    s.className = 'sg-fx-sheen';
    el.append(s);
    s.animate([{transform: 'translateX(-130%) skewX(-18deg)'}, {transform: 'translateX(420%) skewX(-18deg)'}], {duration: 760, easing: EASE.inout}).finished.then(() => s.remove(), () => s.remove());
  }

  /* Opening a lesson: a circle grows from the tapped control until it fills
     the screen, then the next page appears underneath the same colour. */
  function launch(fromEl, color, go) {
    if (!fromEl || reduced()) { go(); return; }
    const c = centre(fromEl), L = layer();
    const disc = document.createElement('span');
    disc.className = 'sg-fx-launch';
    const R = Math.hypot(Math.max(c.x, innerWidth - c.x), Math.max(c.y, innerHeight - c.y)) + 20;
    disc.style.cssText = 'left:' + c.x + 'px;top:' + c.y + 'px;width:' + R * 2 + 'px;height:' + R * 2 + 'px;background:' + (color || '#fff');
    L.append(disc);
    let done = false;
    const finish = () => { if (done) return; done = true; go(); setTimeout(() => disc.remove(), 1200); };
    disc.animate([{transform: 'translate(-50%,-50%) scale(.02)'}, {transform: 'translate(-50%,-50%) scale(1)'}], {duration: 360, easing: EASE.in, fill: 'forwards'}).finished.then(finish, finish);
    setTimeout(finish, 600);
  }

  /* Same-document view changes (hub tabs): cross-fade with a short rise. */
  function viewChange(update) {
    if (reduced() || typeof document.startViewTransition !== 'function') { update(); return; }
    try {
      const t = document.startViewTransition(update);
      // A newer view change may cancel this one; that is expected, not an error.
      for (const pr of [t.ready, t.finished, t.updateCallbackDone]) pr?.catch?.(() => {});
    } catch { update(); }
  }

  /* Stagger a list in: used for search results and lists. */
  function stagger(els, {y = 10, gap = 35, max = 10} = {}) {
    if (reduced()) return;
    [...els].slice(0, max).forEach((el, i) => el.animate?.([{transform: 'translateY(' + y + 'px)', opacity: 0}, {transform: 'none', opacity: 1}], {duration: T.base + 60, delay: i * gap, easing: EASE.out, fill: 'backwards'}));
  }

  window.SageMotion = {EASE, T, reduced, play, burst, flyTo, countUp, sheen, launch, viewChange, stagger, layer};
})();
