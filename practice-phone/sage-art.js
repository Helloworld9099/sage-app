/* SAGE illustration library (window.SageArt).
   Original spot illustrations drawn for SAGE as inline SVG, so they stay
   offline and crisp. One shape language throughout: simple geometric forms,
   no outlines, flat two-tone shading (a darker "edge" under or beside each
   form, light from the upper left), a soft ground shadow, and a small palette.
   Parts marked a-* move gently (see sage-hub.css); reduced motion stops them.
   Units: nav, ease, calls, messages, photos, time, maps, safety, files, fix, basics. */
(() => {
  'use strict';
  const P = {
    leaf: '#58BE42', leafD: '#3E9F2C', leafL: '#A6E38C', leafP: '#DDF3D4',
    sky: '#27A9E5', skyD: '#1A86C0', skyL: '#BDE6F8', skyP: '#E8F5FC',
    gold: '#FFC83D', goldD: '#E8A614', goldL: '#FFE59A',
    coral: '#FF8A65', coralD: '#E86A45',
    berry: '#E2557A', berryD: '#C23D62', berryL: '#F8C9D6',
    teal: '#19B3A3', tealD: '#0E8C80', tealL: '#BFEDE7',
    violet: '#8F6BE8', violetD: '#6C4FC9',
    orange: '#FFA23A', orangeD: '#E07B12',
    ink: '#2E3338', inkD: '#1E2226', paper: '#F4F6F7', paperD: '#DDE2E6', steel: '#9AA4AD', steelD: '#7B858F', white: '#FFFFFF'
  };
  const rr = (x, y, w, h, r, fill, extra = '') => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + fill + '"' + extra + '/>';
  const edge = (x, y, w, h, r, face, under, d = 4) => rr(x, y + d, w, h, r, under) + rr(x, y, w, h, r, face);
  const c = (cx, cy, r, fill, extra = '') => '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + extra + '/>';
  const p = (d, fill, extra = '') => '<path d="' + d + '" fill="' + fill + '"' + extra + '/>';
  const s = (d, stroke, w, extra = '') => '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + extra + '/>';
  const shadow = (cx = 80, w = 54) => '<ellipse cx="' + cx + '" cy="111" rx="' + w + '" ry="5.5" fill="#25282B" opacity=".07"/>';
  const spark = (x, y, r, fill, cls = '') => '<path class="' + cls + '" d="M' + x + ' ' + (y - r) + 'Q' + (x + r * .2) + ' ' + (y - r * .2) + ' ' + (x + r) + ' ' + y + 'Q' + (x + r * .2) + ' ' + (y + r * .2) + ' ' + x + ' ' + (y + r) + 'Q' + (x - r * .2) + ' ' + (y + r * .2) + ' ' + (x - r) + ' ' + y + 'Q' + (x - r * .2) + ' ' + (y - r * .2) + ' ' + x + ' ' + (y - r) + 'Z" fill="' + fill + '"/>';
  const g = (cls, body, extra = '') => '<g class="' + cls + '"' + extra + '>' + body + '</g>';

  const UNITS = {
    nav: () => shadow(80, 46) +
      g('', rr(52, 16, 56, 94, 13, P.inkD) + rr(50, 14, 56, 94, 13, P.ink) + rr(54, 18, 48, 86, 9, P.skyP) + rr(70, 21.5, 16, 4.5, 2.25, P.ink) +
        [[P.leaf, P.sky, P.gold], [P.coral, P.violet, P.teal], [P.berry, P.leaf, P.sky]].map((row, r) => row.map((col, k) => rr(58.5 + k * 14, 32 + r * 15, 11, 11, 3.4, col)).join('')).join('') +
        rr(58, 90, 40, 9, 4.5, P.white, ' opacity=".85"') + rr(62, 92, 6.5, 5, 1.6, P.leaf) + rr(74.8, 92, 6.5, 5, 1.6, P.sky) + rr(87.5, 92, 6.5, 5, 1.6, P.gold), '', ' transform="rotate(-6 78 61)"') +
      g('a-float', edge(116, 22, 20, 20, 6, P.gold, P.goldD, 3) + spark(126, 31.5, 5.5, P.white), ' style="--d:-.4s"') +
      g('a-float', edge(126, 58, 16, 16, 5, P.coral, P.coralD, 3) + c(134, 65.5, 3, P.white), ' style="--d:-1.6s"') +
      g('a-float', edge(22, 44, 16, 16, 5, P.leaf, P.leafD, 3) + s('M26 52l3 3 5-6', P.white, 2.4), ' style="--d:-2.4s"') +
      spark(30, 26, 4, P.sky, 'a-twinkle') + spark(142, 92, 3.5, P.gold, 'a-twinkle'),

    ease: () => shadow(78, 50) +
      g('a-spin', c(36, 26, 9, P.gold) + [0, 45, 90, 135, 180, 225, 270, 315].map(a => { const r = a * Math.PI / 180; return s('M' + (36 + Math.cos(r) * 13).toFixed(1) + ' ' + (26 + Math.sin(r) * 13).toFixed(1) + 'L' + (36 + Math.cos(r) * 18).toFixed(1) + ' ' + (26 + Math.sin(r) * 18).toFixed(1), P.gold, 3.4); }).join(''), ' style="transform-origin:36px 26px"') +
      edge(30, 32, 80, 70, 14, P.paper, P.paperD, 5) +
      p('M44 88L56.5 48H65.5L78 88H69L66.4 79.5H55.6L53 88ZM58 71.5H64L61 61.5Z', P.skyD, ' fill-rule="evenodd"') +
      p('M80 88L86.5 67H91.5L98 88H93.2L91.9 83.6H86.1L84.8 88ZM87.2 79.4H90.8L89 73.2Z', P.sky, ' fill-rule="evenodd"') +
      g('a-bob', c(121, 50, 18, P.skyL, ' opacity=".55"') + '<circle cx="121" cy="50" r="18" fill="none" stroke="' + P.skyD + '" stroke-width="7"/>' +
        s('M110.5 44a11 11 0 0 1 8-8', P.white, 3.4) + s('M134.5 63.5l12 12', P.ink, 10), ' style="--d:-1s"'),

    calls: () => shadow(80, 52) +
      edge(70, 24, 66, 50, 11, P.white, P.paperD, 4) + c(90, 46, 11, P.tealL) + c(90, 42.5, 4.2, P.tealD) + p('M82.5 53.5c1.5-4.4 4.3-6.4 7.5-6.4s6 2 7.5 6.4z', P.tealD) +
      rr(106, 39, 22, 5.5, 2.75, P.paperD) + rr(106, 49, 15, 5.5, 2.75, P.paperD) +
      g('a-ring', '<g transform="translate(20 38) scale(3.1)"><path transform="translate(.8 1)" fill="' + P.tealD + '" d="M6.6 3.2h2.9c.4 0 .8.3.9.7l1 3.3c.1.4 0 .8-.3 1l-1.7 1.3a11.5 11.5 0 0 0 5.3 5.3l1.3-1.7c.3-.3.7-.4 1-.3l3.3 1c.4.1.7.5.7.9v2.9c0 1-.8 1.9-1.9 1.9C10.3 21.4 2.6 13.7 2.6 5.1c0-1 .9-1.9 1.9-1.9z"/><path fill="' + P.teal + '" d="M6.6 3.2h2.9c.4 0 .8.3.9.7l1 3.3c.1.4 0 .8-.3 1l-1.7 1.3a11.5 11.5 0 0 0 5.3 5.3l1.3-1.7c.3-.3.7-.4 1-.3l3.3 1c.4.1.7.5.7.9v2.9c0 1-.8 1.9-1.9 1.9C10.3 21.4 2.6 13.7 2.6 5.1c0-1 .9-1.9 1.9-1.9z"/></g>', ' style="transform-origin:48px 78px"') +
      g('a-waves', s('M24 36a16 16 0 0 1 12-12', P.teal, 5) + s('M14 32a27 27 0 0 1 19-19', P.tealL, 5)),

    messages: () => shadow(82, 54) +
      edge(90, 28, 50, 36, 7, P.goldL, P.goldD, 4) + p('M92 30L115 48L138 30Z', P.gold) +
      p('M40 74l-10 16 22-14z', P.leafD, ' transform="translate(0 4)"') + edge(20, 24, 78, 50, 20, P.leaf, P.leafD, 4) + p('M40 72l-10 16 22-14z', P.leaf) +
      g('a-dots', c(43, 49, 5.4, P.white) + c(59, 49, 5.4, P.white) + c(75, 49, 5.4, P.white)) +
      edge(74, 68, 62, 30, 15, P.sky, P.skyD, 4) + p('M126 92l10 10-2-14z', P.sky) + rr(84, 78, 30, 5, 2.5, P.white, ' opacity=".9"') + rr(84, 86, 20, 5, 2.5, P.white, ' opacity=".7"'),

    photos: () => shadow(80, 54) +
      '<g transform="rotate(8 108 48)">' + edge(84, 16, 50, 60, 5, P.white, P.paperD, 4) + rr(89, 21, 40, 37, 2, P.skyL) + c(119, 30, 5, P.gold) + p('M89 58l12-16 9 10 6-6 13 12z', P.leaf) + p('M89 58l12-16 4 5-7 11z', P.leafD) + '</g>' +
      rr(40, 34, 26, 14, 5, P.berryD) + edge(20, 42, 86, 58, 15, P.berry, P.berryD, 5) + rr(20, 84, 86, 16, 0, P.berryD, ' opacity=".18"') +
      c(63, 71, 21, P.white) + c(63, 71, 15, P.ink) + c(63, 71, 8, '#454B52') + c(57.5, 65.5, 4, P.white, ' opacity=".9"') +
      g('a-flash', rr(87, 50, 11, 7.5, 2.4, P.gold)) + c(31, 52, 3.4, P.white, ' opacity=".7"'),

    time: () => shadow(80, 56) +
      edge(22, 24, 78, 76, 12, P.white, P.paperD, 5) + p('M22 36a12 12 0 0 1 12-12h54a12 12 0 0 1 12 12v8H22z', P.berry) +
      rr(40, 16, 7, 16, 3.5, P.ink) + rr(75, 16, 7, 16, 3.5, P.ink) +
      [0, 1, 2, 3].map(col => [0, 1, 2].map(row => rr(31 + col * 16, 52 + row * 14, 10, 8, 2.6, (col === 2 && row === 1) ? P.gold : P.paperD)).join('')).join('') +
      '<circle cx="68" cy="70" r="10" fill="none" stroke="' + P.goldD + '" stroke-width="3"/>' +
      g('a-ring', c(97, 61, 7.5, P.skyD) + c(129, 61, 7.5, P.skyD) + s('M100 99l-5 7M126 99l5 7', P.skyD, 4.5) + c(113, 79, 24, P.skyD) + c(113, 77, 24, P.sky) + c(113, 77, 18, P.white) +
        g('a-hand', s('M113 77V65', P.ink, 3.6), ' style="transform-origin:113px 77px"') + s('M113 77l7 5', P.ink, 3.6) + c(113, 77, 2.6, P.ink), ' style="transform-origin:113px 100px"'),

    maps: () => shadow(76, 54) +
      p('M22 42l32-9v66l-32 9z', P.leafL) + p('M54 33l32 9v66l-32-9z', '#C8EAB6') + p('M86 42l32-9v66l-32 9z', P.leafL) +
      p('M22 74c14-6 22 4 32 0s20-12 32-6 22 2 32-4v10c-10 6-20 6-32 4s-22 6-32 6-18-6-32 0z', P.skyL) +
      s('M32 96c8-14 20-18 30-12s18 4 24-6 16-18 28-14', P.white, 4, ' stroke-dasharray="2 9"') +
      g('a-pin', '<ellipse cx="104" cy="66" rx="9" ry="3" fill="#25282B" opacity=".12"/>' + p('M104 64s-17-15.5-17-28a17 17 0 0 1 34 0c0 12.5-17 28-17 28z', P.berryD, ' transform="translate(2 2)"') +
        p('M104 64s-17-15.5-17-28a17 17 0 0 1 34 0c0 12.5-17 28-17 28z', P.berry) + c(104, 35.5, 6.5, P.white), ' style="transform-origin:104px 66px"'),

    safety: () => shadow(80, 52) +
      edge(18, 34, 70, 44, 15, P.paper, P.paperD, 4) + p('M30 76l-6 13 17-11z', P.paper) + rr(30, 47, 40, 5.5, 2.75, P.paperD) + rr(30, 57, 30, 5.5, 2.75, P.paperD) + c(74, 49, 4, P.coral) +
      '<g class="a-bob" style="--d:-.8s">' + p('M106 26l30 11v24c0 21-13 36-30 42-17-6-30-21-30-42V37z', P.violetD, ' transform="translate(0 4)"') +
      p('M106 26l30 11v24c0 21-13 36-30 42-17-6-30-21-30-42V37z', P.violet) + p('M106 26l30 11v24c0 21-13 36-30 42z', P.violetD, ' opacity=".35"') +
      s('M93 63l9 9 17-18', P.white, 7.5) + '</g>' + spark(140, 28, 5, P.gold, 'a-twinkle') + spark(70, 22, 3.5, P.sky, 'a-twinkle'),

    files: () => shadow(84, 58) +
      p('M20 44a7 7 0 0 1 7-7h22l8 8h44a7 7 0 0 1 7 7v42a7 7 0 0 1-7 7H27a7 7 0 0 1-7-7z', P.orangeD) +
      g('a-peek', '<g transform="rotate(-7 52 52)">' + rr(34, 26, 42, 52, 5, P.white) + rr(40, 36, 28, 4.5, 2.25, P.paperD) + rr(40, 45, 22, 4.5, 2.25, P.paperD) + '</g>' +
        '<g transform="rotate(6 76 50)">' + rr(54, 24, 40, 50, 5, P.paper) + rr(60, 34, 26, 4.5, 2.25, P.skyL) + rr(60, 43, 20, 4.5, 2.25, P.paperD) + '</g>') +
      p('M18 60a7 7 0 0 1 7-7h82a7 7 0 0 1 7 7l-4 34a7 7 0 0 1-7 6H29a7 7 0 0 1-7-6z', P.orange) + rr(54, 70, 22, 6, 3, P.orangeD, ' opacity=".5"') +
      edge(118, 40, 32, 56, 7, P.goldL, P.goldD, 4) + rr(118, 40, 32, 10, 5, P.gold) +
      rr(124, 58, 6, 6, 1.8, P.leaf) + s('M125.2 61l1.6 1.6 2.6-3', P.white, 1.6) + rr(133, 59, 12, 4, 2, P.goldD, ' opacity=".55"') +
      rr(124, 70, 6, 6, 1.8, P.white) + rr(133, 71, 10, 4, 2, P.goldD, ' opacity=".55"') + rr(124, 82, 6, 6, 1.8, P.white) + rr(133, 83, 12, 4, 2, P.goldD, ' opacity=".55"'),

    fix: () => shadow(80, 56) +
      g('a-wifi', s('M28 64a46 46 0 0 1 64 0', P.leafL, 9) + s('M39 75a30 30 0 0 1 42 0', P.leaf, 9) + s('M50 86a14 14 0 0 1 20 0', P.leafD, 9) + c(60, 98, 6.5, P.leafD)) +
      edge(102, 22, 42, 24, 7, P.paper, P.paperD, 4) + rr(144, 29, 5, 10, 2.5, P.paperD) + rr(106, 26, 24, 16, 4, P.leaf) + p('M123 25l-8 10h6l-3 9 9-11h-6z', P.gold) +
      g('a-ring', '<g transform="rotate(-38 124 82)">' + rr(119, 68, 11, 44, 5.5, P.steelD) + rr(118, 66, 11, 44, 5.5, P.steel) + c(123.5, 62, 13, P.steel) + rr(119, 44, 9, 16, 2, P.white) + c(123.5, 102, 3, P.steelD) + '</g>', ' style="transform-origin:124px 100px"'),

    basics: () => shadow(80, 46) +
      rr(52, 16, 56, 94, 13, P.inkD) + rr(50, 14, 56, 94, 13, P.ink) + rr(54, 18, 48, 86, 9, P.leafP) + rr(70, 21.5, 16, 4.5, 2.25, P.ink) +
      edge(62, 40, 32, 32, 10, P.leaf, P.leafD, 4) + p('M70 63C70 52 75 46 86 45c0 11-5 18-16 18z', P.white) + s('M71 62c3-5 6-8 11-12', P.leafL, 2) +
      g('a-ripple', '<circle cx="78" cy="56" r="20" fill="none" stroke="' + P.gold + '" stroke-width="3.5"/>') +
      g('a-ripple', '<circle cx="78" cy="56" r="20" fill="none" stroke="' + P.gold + '" stroke-width="3.5"/>', ' style="--d:-.9s"') +
      rr(60, 86, 36, 6, 3, P.leafL) + spark(124, 30, 6, P.gold, 'a-twinkle') + spark(34, 46, 4.5, P.sky, 'a-twinkle') + spark(132, 84, 3.5, P.coral, 'a-twinkle')
  };
  const ALIAS = {compass: 'nav', textSize: 'ease', call: 'calls', chat: 'messages', camera: 'photos', clock: 'time', pin: 'maps', shield: 'safety', folder: 'files', wrench: 'fix', sparkle: 'basics'};

  function unit(name, size = 160, label = '') {
    const key = UNITS[name] ? name : ALIAS[name] || 'basics';
    return '<svg class="sg-art sg-art-' + key + '" viewBox="0 0 160 120" width="' + size + '" height="' + Math.round(size * .75) + '"' +
      (label ? ' role="img" aria-label="' + label + '"' : ' aria-hidden="true" focusable="false"') + '>' + UNITS[key]() + '</svg>';
  }

  /* Achievement medal: a gold disc on a ribbon in the unit colour. */
  function medal({icon = 'leaf', color = P.leaf, deep = P.leafD, earned = true, size = 72} = {}) {
    const glyphs = {
      leaf: p('M42 62C42 46 50 36 66 35c0 16-8 27-24 27z', P.white) + s('M44 60c4-7 9-12 16-18', P.goldD, 2.4),
      star: p('M54 30l6.5 13.2 14.5 2.1-10.5 10.2 2.5 14.5L54 63.2 41 70l2.5-14.5L33 45.3l14.5-2.1z', P.white),
      flag: s('M44 70V32', P.white, 4.5) + p('M46 33h22l-5 8 5 8H46z', P.white),
      medal: p('M54 33l5 10 11 1.6-8 7.8 1.9 11L54 58.2 44.1 63.4 46 52.4l-8-7.8 11-1.6z', P.white),
      check: s('M41 51l9 9 18-19', P.white, 6.5),
      solo: c(54, 41, 7.5, P.white) + p('M40 69c2-10 7-15 14-15s12 5 14 15z', P.white)
    };
    const face = earned ? P.gold : '#EEF0F2', rim = earned ? P.goldD : '#DCE0E3', rib = earned ? color : '#DCE0E3', ribD = earned ? deep : '#C9CED2';
    return '<svg class="sg-medal' + (earned ? ' is-earned' : '') + '" viewBox="0 0 108 116" width="' + size + '" height="' + Math.round(size * 116 / 108) + '" aria-hidden="true" focusable="false">' +
      p('M34 70l-10 38 16-7 9 13 10-34z', ribD) + p('M74 70l10 38-16-7-9 13-10-34z', rib) +
      c(54, 55, 38, rim) + c(54, 51, 38, face) + c(54, 51, 29, earned ? '#FFD666' : '#F5F6F7') +
      (earned ? s('M31 36a29 29 0 0 1 16-11', '#FFF1C2', 4.5) : '') +
      '<g opacity="' + (earned ? 1 : .55) + '"' + (earned ? '' : ' style="filter:grayscale(1)"') + '>' + (glyphs[icon] || glyphs.star).replaceAll(P.white, earned ? P.white : '#B7BEC4') + '</g></svg>';
  }

  /* Progress garden: one plant per unit, grown by finished lessons. */
  function garden(units, {width = 340} = {}) {
    const n = units.length, w = 340, h = 150, gap = (w - 30) / Math.max(1, n);
    let plants = '';
    units.forEach((u, i) => {
      const x = 15 + gap * (i + .5), frac = u.total ? u.done / u.total : 0;
      const hgt = 14 + frac * 62, top = 120 - hgt, leaves = Math.min(4, Math.ceil(frac * 4));
      const col = frac >= 1 ? P.leaf : '#7FCB62';
      let leafs = '';
      for (let k = 0; k < leaves; k += 1) {
        const y = 118 - (k + 1) * (hgt / (leaves + 1)), dir = k % 2 ? -1 : 1;
        leafs += p('M' + x + ' ' + y + 'c' + dir * 4 + '-9 ' + dir * 12 + '-12 ' + dir * 19 + '-10-' + dir * 2 + ' 9-' + dir * 10 + ' 13-' + dir * 19 + ' 10z', k % 2 ? P.leafD : P.leaf);
      }
      const bloom = frac >= 1 ? g('a-bloom', [0, 72, 144, 216, 288].map(a => { const r = a * Math.PI / 180; return c((x + Math.cos(r) * 6).toFixed(1), (top + Math.sin(r) * 6).toFixed(1), 5, i % 2 ? P.coral : P.gold); }).join('') + c(x, top, 4, P.white), ' style="--d:-' + (i * .3) + 's;transform-origin:' + x + 'px ' + top + 'px"')
        : frac > 0 ? c(x, top, 4.5, P.leafL) : c(x, 116, 4, '#C9A27A');
      plants += '<g class="sg-plant" style="--i:' + i + '">' + (frac > 0 ? s('M' + x + ' 120V' + top, col, 4) : '') + leafs + bloom + '</g>';
    });
    return '<svg class="sg-garden" viewBox="0 0 ' + w + ' ' + h + '" width="' + width + '" height="' + Math.round(width * h / w) + '" aria-hidden="true" focusable="false">' +
      g('a-spin', c(300, 30, 13, P.gold) + [0, 60, 120, 180, 240, 300].map(a => { const r = a * Math.PI / 180; return s('M' + (300 + Math.cos(r) * 18).toFixed(1) + ' ' + (30 + Math.sin(r) * 18).toFixed(1) + 'L' + (300 + Math.cos(r) * 23).toFixed(1) + ' ' + (30 + Math.sin(r) * 23).toFixed(1), P.gold, 3.4); }).join(''), ' style="transform-origin:300px 30px"') +
      p('M0 124c60-10 110-8 170-4s110 8 170-2v32H0z', '#E9D3B8') + p('M0 120c60-10 110-8 170-4s110 8 170-2v6c-60 10-110 6-170 2S60 116 0 126z', '#D9BC98') +
      plants + '</svg>';
  }

  /* The practice phone hero for the Practice tab. */
  function practicePhone(device = 'iphone') {
    const android = device === 'android';
    const tiles = [[P.leaf, P.sky, P.gold, P.coral], [P.violet, P.teal, P.berry, P.orange], [P.sky, P.leaf, P.gold, P.teal]];
    return '<svg class="sg-art sg-art-practice" viewBox="0 0 220 200" width="220" height="200" aria-hidden="true" focusable="false">' +
      '<ellipse cx="110" cy="190" rx="70" ry="7" fill="#25282B" opacity=".07"/>' +
      rr(64, 14, 96, 172, android ? 16 : 22, P.inkD) + rr(60, 10, 96, 172, android ? 16 : 22, P.ink) + rr(65, 15, 86, 162, android ? 12 : 18, P.skyP) +
      (android ? c(108, 24, 3.2, P.ink) : rr(94, 20, 28, 7, 3.5, P.ink)) +
      tiles.map((row, r) => row.map((col, k) => rr(73 + k * 19.5, 40 + r * 24, 14, 14, android ? 7 : 4.5, col)).join('')).join('') +
      rr(72, 150, 72, 16, 8, P.white, ' opacity=".9"') +
      g('a-float', edge(18, 40, 30, 30, 9, P.gold, P.goldD, 4) + spark(33, 55, 8, P.white), ' style="--d:-1s;--r:-8deg"') +
      g('a-float', edge(176, 30, 26, 26, 8, P.coral, P.coralD, 4) + c(189, 43, 5, P.white), ' style="--d:-2s;--r:6deg"') +
      g('a-float', edge(182, 112, 22, 22, 7, P.sky, P.skyD, 4) + s('M188 123l4 4 6-7', P.white, 2.6), ' style="--d:-3s;--r:-4deg"') +
      '</svg>';
  }

  /* Each unit's colour and artwork, shared by the path, lists, lessons and Progress.
     Faces carry white icons (≥3:1); edges carry text on white (≥5:1). */
  const HUES = {
    green: {face: '#43A830', edge: '#2E7D24', soft: '#E6F6DF'},
    sky: {face: '#1E8FCB', edge: '#136A9A', soft: '#E3F3FB'},
    orange: {face: '#D97511', edge: '#A85A06', soft: '#FFEEDB'},
    teal: {face: '#0E9C8E', edge: '#0A7268', soft: '#DDF4F1'},
    berry: {face: '#E2557A', edge: '#B23A5C', soft: '#FCE6EC'},
    violet: {face: '#7C5CD6', edge: '#5A3FB0', soft: '#EEE9FB'}
  };
  const STYLES = {
    iphone: {'-1': ['green', 'basics'], 0: ['sky', 'nav'], 1: ['orange', 'ease'], 2: ['teal', 'calls'], 3: ['green', 'messages'], 4: ['berry', 'photos'], 5: ['sky', 'time'], 6: ['orange', 'maps'], 7: ['violet', 'safety'], 8: ['teal', 'files'], 9: ['green', 'fix']},
    android: {0: ['sky', 'nav'], 1: ['green', 'messages'], 2: ['orange', 'time'], 3: ['teal', 'maps']}
  };
  function unitStyle(device, n) {
    const [hue, art] = (STYLES[device === 'android' ? 'android' : 'iphone'] || {})[n] || ['green', 'basics'];
    return {...HUES[hue], hue, art};
  }
  const unitVars = st => '--u:' + st.face + ';--u-edge:' + st.edge + ';--u-soft:' + st.soft;

  window.SageArt = {unit, medal, garden, practicePhone, unitStyle, unitVars, HUES, P, names: Object.keys(UNITS)};
})();
