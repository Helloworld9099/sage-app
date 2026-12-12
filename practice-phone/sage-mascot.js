/* SAGE character: "Sage", a small walking leaf.
   Original artwork built as a rigged inline SVG (torso, tuft, face, two arms,
   feet) so each mood is a designed pose with its own motion rather than one
   bouncing image. Poses live on outer groups and ease between moods; motion
   loops live on inner groups. All drawing is local and offline.

   Moods: idle, welcome, teach, point, demo, think, encourage, celebrate,
   and for the introduction: listen (leans in to hear an answer), nod
   (acknowledges a choice), hold (shows the learner's phone: prop "iphone" or
   "android") and keep (hugs a jar that keeps a golden leaf safe).
   API (window.SageMascot):
     svg({mood, size, label, prop}) markup string
     set(el, mood, {after, then})  change mood; optionally return to `then`
     lookAt(el, x, y)              aim the eyes at a screen point
     follow(area, el)              eyes follow pointer movement inside `area`  */
(() => {
  'use strict';
  const MOODS = ['idle', 'welcome', 'teach', 'point', 'demo', 'think', 'encourage', 'celebrate', 'listen', 'nod', 'hold', 'keep'];
  const LEGACY = {happy: 'idle', wave: 'welcome', cheer: 'celebrate'};
  for (const m of MOODS) LEGACY[m] = m;
  const C = {leaf: '#58BE42', shade: '#45AD35', light: '#A6E38C', vein: '#8ED673', limb: '#2F9A26', foot: '#2A8221', ink: '#25282B', mouth: '#3B2323', cheek: '#FF8A65', gold: '#FFC83D'};
  let uid = 0;

  const BODY = 'M60 124C35 124 22 107 22 87C22 62 40 38 63 16C82 38 98 62 98 87C98 107 85 124 60 124Z';
  const star = (x, y, s, fill) => '<path d="M' + x + ' ' + (y - s) + 'q' + (s * .22) + ' ' + (s * .78) + ' ' + s + ' ' + s + 'q-' + (s * .78) + ' ' + (s * .22) + ' -' + s + ' ' + s + 'q-' + (s * .22) + ' -' + (s * .78) + ' -' + s + ' -' + s + 'q' + (s * .78) + ' -' + (s * .22) + ' ' + s + ' -' + s + 'z" fill="' + fill + '"/>';

  /* The learner's phone, held upright in the right hand (counter-rotated
     against the raised arm in CSS so it always stands straight). */
  function heldPhone() {
    const tile = (x, y, f, r) => '<rect x="' + x + '" y="' + y + '" width="3.4" height="3.4" rx="' + r + '" fill="' + f + '"/>';
    const apps = r => [[C.leaf, '#27A9E5', C.gold], [C.cheek, '#8F6BE8', '#19B3A3']].map((row, j) => row.map((f, k) => tile(99.6 + k * 4.4, 94 + j * 5, f, r)).join('')).join('');
    return '<g class="m-prop">' +
      '<g class="m-prop-iphone"><rect x="96.4" y="85" width="17.2" height="29" rx="4.2" fill="' + C.ink + '"/><rect x="97.9" y="86.5" width="14.2" height="26" rx="3" fill="#E8F5FC"/>' +
        '<rect x="102.6" y="88" width="4.8" height="1.6" rx=".8" fill="' + C.ink + '"/>' + apps(1) + '<rect x="101.5" y="110.2" width="7" height="1" rx=".5" fill="' + C.ink + '" opacity=".5"/></g>' +
      '<g class="m-prop-android"><rect x="96.4" y="85" width="17.2" height="29" rx="2.6" fill="' + C.ink + '"/><rect x="97.9" y="86.5" width="14.2" height="26" rx="1.8" fill="#EEF8EA"/>' +
        '<circle cx="105" cy="88.4" r=".9" fill="' + C.ink + '"/>' + apps(1.7) +
        '<path d="M100.4 110.8l1.6-1 0 2z" fill="' + C.ink + '" opacity=".55"/><circle cx="105" cy="110.8" r=".95" fill="' + C.ink + '" opacity=".55"/><rect x="108.4" y="109.9" width="1.8" height="1.8" rx=".3" fill="' + C.ink + '" opacity=".55"/></g>' +
      '</g>';
  }
  /* A small glass jar with a golden leaf inside: "your progress, kept safe". */
  function jar() {
    return '<g class="m-jar"><ellipse cx="60" cy="130" rx="15" ry="2.6" fill="' + C.ink + '" opacity=".12"/>' +
      '<rect x="47" y="103" width="26" height="25" rx="8" fill="#DDF1FB"/><rect x="47" y="103" width="26" height="25" rx="8" fill="none" stroke="#9FD3EE" stroke-width="1.8"/>' +
      '<g class="m-jar-glow"><circle cx="60" cy="116" r="9" fill="' + C.gold + '" opacity=".3"/></g>' +
      '<g class="m-jar-leaf"><path d="M54 123C54 115 58 110.5 66 110C66 118 61.5 123 54 123Z" fill="' + C.gold + '"/><path d="M55 122C57.5 118.6 60.2 116 63.6 113.4" stroke="#E3A514" stroke-width="1.4" stroke-linecap="round" fill="none"/></g>' +
      '<path d="M50.6 109c0-2 1-3 3-3" stroke="#fff" stroke-width="2.2" stroke-linecap="round" fill="none" opacity=".9"/>' +
      '<g class="m-lid"><rect x="48.5" y="98" width="23" height="7" rx="2.8" fill="' + C.gold + '"/><rect x="48.5" y="102.4" width="23" height="2.6" rx="1.3" fill="#E3A514"/></g></g>';
  }

  function arm(side) {
    const l = side === 'l';
    const sx = l ? 27 : 93, hx = l ? 15 : 105;
    return '<g class="m-arm m-arm-' + side + '"><g class="m-arm-i">' +
      (l ? '' : heldPhone()) +
      '<path d="M' + sx + ' 92C' + (l ? 20 : 100) + ' 97 ' + (l ? 16 : 104) + ' 104 ' + hx + ' 112" stroke="' + C.limb + '" stroke-width="6.5" stroke-linecap="round" fill="none"/>' +
      '<circle cx="' + hx + '" cy="113" r="6" fill="' + C.limb + '"/>' +
      '<circle cx="' + (hx + (l ? -1.6 : 1.6)) + '" cy="111.4" r="2" fill="' + C.leaf + '" opacity=".8"/>' +
      (l ? '' : '<rect class="m-finger" x="' + (hx + 3) + '" y="110.6" width="8" height="4.4" rx="2.2" fill="' + C.limb + '"/>') +
      '</g></g>';
  }

  function svg(opts = {}) {
    const mood = LEGACY[opts.mood] || 'idle';
    const size = opts.size || 96;
    const label = opts.label || '';
    const id = 'sgm' + (uid += 1);
    const blink = (2.4 + (uid * 1.37) % 3).toFixed(2);
    const prop = opts.prop === 'android' ? 'android' : 'iphone';
    return '<svg class="sg-m" data-mood="' + mood + '" data-prop="' + prop + '" viewBox="0 0 120 140" width="' + size + '" height="' + Math.round(size * 140 / 120) + '"' +
      ' style="--blink-delay:' + blink + 's"' + (label ? ' role="img" aria-label="' + label.replace(/"/g, '&quot;') + '"' : ' aria-hidden="true" focusable="false"') + '>' +
      '<defs><clipPath id="' + id + 'c"><path d="' + BODY + '"/></clipPath></defs>' +
      '<ellipse class="m-shadow" cx="60" cy="131" rx="30" ry="4.5" fill="' + C.ink + '" opacity=".1"/>' +
      '<g class="m-rig">' +
        '<g class="m-feet"><ellipse cx="47" cy="126" rx="10" ry="5.5" fill="' + C.foot + '"/><ellipse cx="73" cy="126" rx="10" ry="5.5" fill="' + C.foot + '"/></g>' +
        '<g class="m-torso">' +
          '<g class="m-tuft"><path d="M63 18C63.5 10 68 5.5 75 6" stroke="' + C.limb + '" stroke-width="4" stroke-linecap="round" fill="none"/>' +
            '<path d="M74 6.5C78 .5 86 0 90.5 3.2 86.5 8.8 79 9.6 74 6.5Z" fill="' + C.vein + '"/></g>' +
          '<path class="m-body" d="' + BODY + '" fill="' + C.leaf + '"/>' +
          '<g clip-path="url(#' + id + 'c)"><ellipse cx="106" cy="88" rx="24" ry="46" fill="' + C.shade + '"/><ellipse cx="60" cy="136" rx="44" ry="15" fill="' + C.shade + '"/></g>' +
          '<path d="M33 75C35 59 44 45 55 34" stroke="' + C.light + '" stroke-width="5" stroke-linecap="round" fill="none" opacity=".9"/>' +
          '<circle cx="31.5" cy="85" r="2.6" fill="' + C.light + '" opacity=".9"/>' +
          '<path d="M63 21C61.5 30 60.6 38 60.4 46" stroke="' + C.vein + '" stroke-width="3" stroke-linecap="round" fill="none" opacity=".9"/>' +
          '<g class="m-face">' +
            '<g class="m-brows" stroke="' + C.foot + '" stroke-width="3.2" stroke-linecap="round" fill="none"><path class="m-brow-l" d="M38 61.5q8-5 16-1.5"/><path class="m-brow-r" d="M66 60q8-3.5 16 1.5"/></g>' +
            '<g class="m-eyes-open">' +
              '<g class="m-eye"><ellipse cx="47" cy="76" rx="9.5" ry="11" fill="#fff"/><ellipse cx="73" cy="76" rx="9.5" ry="11" fill="#fff"/></g>' +
              '<g class="m-pupils"><circle cx="48" cy="78" r="5.6" fill="' + C.ink + '"/><circle cx="74" cy="78" r="5.6" fill="' + C.ink + '"/>' +
                '<circle cx="50.2" cy="75.4" r="2.1" fill="#fff"/><circle cx="76.2" cy="75.4" r="2.1" fill="#fff"/></g>' +
            '</g>' +
            '<g class="m-eyes-happy" stroke="' + C.ink + '" stroke-width="3.6" stroke-linecap="round" fill="none"><path d="M39 79q8-10 16 0"/><path d="M65 79q8-10 16 0"/></g>' +
            '<ellipse cx="35.5" cy="90.5" rx="5" ry="3" fill="#FF9F8E"/><ellipse cx="84.5" cy="90.5" rx="5" ry="3" fill="#FF9F8E"/>' +
            '<path class="m-mouth m-smile" d="M52 93q8 8 16 0" stroke="' + C.ink + '" stroke-width="3.2" stroke-linecap="round" fill="none"/>' +
            '<g class="m-mouth m-open"><path d="M50.5 91.5Q60 106 69.5 91.5Q60 94.5 50.5 91.5Z" fill="' + C.mouth + '"/><path d="M55 98.6Q60 103 65 98.6Q60 96.4 55 98.6Z" fill="' + C.cheek + '"/></g>' +
            '<ellipse class="m-mouth m-o" cx="61" cy="96" rx="3.4" ry="3.1" fill="' + C.mouth + '"/>' +
          '</g>' +
        '</g>' +
        '<g class="m-phone"><rect x="50.5" y="101" width="19" height="23" rx="4.5" fill="' + C.ink + '"/><rect x="52.7" y="103.4" width="14.6" height="18.2" rx="2.6" fill="#E8F5FC"/>' +
          '<circle class="m-ripple" cx="60" cy="112.5" r="3.4" fill="none" stroke="#27A9E5" stroke-width="1.8"/><circle cx="60" cy="112.5" r="1.8" fill="#27A9E5"/></g>' +
        jar() + arm('l') + arm('r') +
        '<g class="m-fx">' +
          '<g class="m-sparkles">' + star(12, 44, 6, C.gold) + star(108, 34, 5, C.gold) + star(8, 98, 4, '#27A9E5') + star(113, 92, 4.5, C.cheek) + '</g>' +
          '<g class="m-think" fill="#C9D3CC"><circle cx="97" cy="42" r="2.6"/><circle cx="104" cy="31" r="3.6"/><circle cx="112.5" cy="18" r="5"/></g>' +
          '<g class="m-waves" stroke="' + C.vein + '" stroke-width="2.6" stroke-linecap="round" fill="none"><path d="M112 46q4 4 3 10"/><path d="M117 40q6 7 4 16"/></g>' +
        '</g>' +
      '</g></svg>';
  }

  const reduced = () => document.documentElement.classList.contains('pp-reduce-motion') || Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  const find = el => !el ? null : el.matches?.('.sg-m') ? el : el.querySelector?.('.sg-m');
  const timers = new WeakMap();

  function set(target, mood, opts = {}) {
    const el = find(target);
    if (!el) return;
    mood = LEGACY[mood] || 'idle';
    clearTimeout(timers.get(el));
    el.style.removeProperty('--lx'); el.style.removeProperty('--ly');
    if (el.dataset.mood === mood) {
      // Replay a one-shot mood (a second success should celebrate again).
      el.removeAttribute('data-mood'); void el.getBoundingClientRect();
    }
    el.dataset.mood = mood;
    if (opts.after && opts.then) timers.set(el, setTimeout(() => { if (el.isConnected) el.dataset.mood = LEGACY[opts.then] || 'idle'; }, reduced() ? 0 : opts.after));
  }

  function lookAt(target, x, y) {
    const el = find(target);
    if (!el) return;
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height * .55;
    const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy) || 1;
    const k = Math.min(1, d / 120);
    el.style.setProperty('--lx', (dx / d * 3.2 * k).toFixed(2));
    el.style.setProperty('--ly', (dy / d * 3 * k).toFixed(2));
  }
  function follow(area, target) {
    let raf = 0, last = null;
    const run = () => { raf = 0; if (last) lookAt(typeof target === 'function' ? target() : target, last.x, last.y); };
    const on = e => { last = {x: e.clientX, y: e.clientY}; if (!raf) raf = requestAnimationFrame(run); };
    area.addEventListener('pointermove', on, {passive: true});
    area.addEventListener('pointerdown', on, {passive: true});
    return () => { area.removeEventListener('pointermove', on); area.removeEventListener('pointerdown', on); };
  }

  function prop(target, kind) { const el = find(target); if (el) el.dataset.prop = kind === 'android' ? 'android' : 'iphone'; }

  window.SageMascot = {svg, set, lookAt, follow, prop, MOODS};
})();
