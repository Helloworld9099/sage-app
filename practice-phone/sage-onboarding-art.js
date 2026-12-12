/* Illustrations for meeting Sage (window.SageOnboardingArt).
   Original inline SVG in the V3 shape language: flat forms, no outlines, a
   darker edge under each form, light from the upper left, a soft ground
   shadow. Parts with v-* / ob-* classes are animated by sage-onboarding.css
   (selection moments, gentle idles); reduced motion leaves them still.

   phone(kind)     the two phones, drawn so their differences show: island vs
                   punch-hole, squircle vs round icons, home bar vs three
                   buttons, buttons on the left vs only on the right
   back(kind)      the back of each phone, for "I'm not sure"
   comfort(key)    calls / apps / comfortable vignettes
   interest(key)   everyday / photos / safety / everything objects
   goldLeaf(), rays(), room()  celebration, the jar's leaf, the dark room */
(() => {
  'use strict';
  const P = {
    leaf: '#58BE42', leafD: '#3E9F2C', leafL: '#A6E38C', leafP: '#DDF3D4',
    sky: '#27A9E5', skyD: '#1A86C0', skyL: '#BDE6F8', skyP: '#E8F5FC',
    gold: '#FFC83D', goldD: '#E8A614', goldL: '#FFE59A',
    coral: '#FF8A65', coralD: '#E86A45', berry: '#E2557A', berryD: '#C23D62', berryL: '#F8C9D6',
    teal: '#19B3A3', tealD: '#0E8C80', tealL: '#BFEDE7', violet: '#8F6BE8', violetD: '#6C4FC9', violetL: '#D9CCF8',
    orange: '#FFA23A', orangeD: '#E07B12', ink: '#2E3338', inkD: '#1E2226', paper: '#F4F6F7', paperD: '#DDE2E6', white: '#FFFFFF'
  };
  const rr = (x, y, w, h, r, fill, extra = '') => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + fill + '"' + extra + '/>';
  const edge = (x, y, w, h, r, face, under, d = 4) => rr(x, y + d, w, h, r, under) + rr(x, y, w, h, r, face);
  const c = (cx, cy, r, fill, extra = '') => '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + extra + '/>';
  const p = (d, fill, extra = '') => '<path d="' + d + '" fill="' + fill + '"' + extra + '/>';
  const s = (d, stroke, w, extra = '') => '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + extra + '/>';
  const g = (cls, body, extra = '') => '<g class="' + cls + '"' + extra + '>' + body + '</g>';
  const svg = (cls, vb, body, w) => '<svg class="sg-art ' + cls + '" viewBox="' + vb + '"' + (w ? ' width="' + w + '"' : '') + ' aria-hidden="true" focusable="false">' + body + '</svg>';
  const shadow = (cx, cy, rx) => '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + (rx * .11).toFixed(1) + '" fill="#25282B" opacity=".08"/>';
  const spark = (x, y, r, fill, cls = '') => '<path class="' + cls + '" d="M' + x + ' ' + (y - r) + 'Q' + (x + r * .2) + ' ' + (y - r * .2) + ' ' + (x + r) + ' ' + y + 'Q' + (x + r * .2) + ' ' + (y + r * .2) + ' ' + x + ' ' + (y + r) + 'Q' + (x - r * .2) + ' ' + (y + r * .2) + ' ' + (x - r) + ' ' + y + 'Q' + (x - r * .2) + ' ' + (y - r * .2) + ' ' + x + ' ' + (y - r) + 'Z" fill="' + fill + '"/>';
  const TILE = [P.leaf, P.sky, P.gold, P.coral, P.violet, P.teal, P.berry, P.orange];
  let uid = 0;

  /* ---------- The two phones ---------- */
  function phone(kind) {
    const id = 'obp' + (uid += 1);
    const android = kind === 'android';
    const screen = android ? [19.5, 14.5, 101, 217, 15] : [20, 15, 100, 216, 22];
    const clip = '<clipPath id="' + id + '"><rect x="' + screen[0] + '" y="' + screen[1] + '" width="' + screen[2] + '" height="' + screen[3] + '" rx="' + screen[4] + '"/></clipPath>';
    let body = shadow(70, 243, 46);
    if (android) {
      body += rr(124, 64, 4.5, 22, 2.2, P.inkD) + rr(124, 96, 4.5, 40, 2.2, P.inkD) +
        rr(14, 14, 112, 226, 19, P.inkD) + rr(14, 10, 112, 226, 19, P.ink) +
        '<g clip-path="url(#' + id + ')">' + rr(19.5, 14.5, 101, 217, 15, '#EAF6E6') + c(36, 70, 52, '#D3EEC8') + c(118, 168, 56, '#CDEBF8') +
          rr(31, 40, 48, 7, 3.5, P.ink, ' opacity=".8"') + rr(31, 52, 30, 5, 2.5, P.ink, ' opacity=".4"') +
          [0, 1, 2, 3, 4, 5, 6, 7].map(i => g('ob-app', c(37 + (i % 4) * 22, 112 + Math.floor(i / 4) * 26, 8.4, TILE[i]) + c(34.5 + (i % 4) * 22, 109.5 + Math.floor(i / 4) * 26, 2.4, P.white, ' opacity=".45"'), ' style="--i:' + i + '"')).join('') +
          rr(28, 178, 84, 18, 9, P.white) + c(39, 187, 4.2, P.leaf) + rr(99, 182.5, 4.4, 9, 2.2, P.ink, ' opacity=".45"') +
          p('M48.5 219.5l8-5v10z', P.ink, ' opacity=".7"') + '<circle cx="70" cy="219.5" r="4.6" fill="none" stroke="' + P.ink + '" stroke-width="2.4" opacity=".7"/>' +
          '<rect x="84.5" y="215" width="9" height="9" rx="2" fill="none" stroke="' + P.ink + '" stroke-width="2.4" opacity=".7"/>' +
          rr(19.5, 14.5, 101, 217, 15, P.white, ' class="ob-glow" opacity="0"') + '</g>' +
        c(70, 24, 3.6, P.ink);
    } else {
      body += rr(10.5, 60, 4.5, 11, 2.2, P.inkD) + rr(10.5, 80, 4.5, 20, 2.2, P.inkD) + rr(10.5, 104, 4.5, 20, 2.2, P.inkD) + rr(125, 86, 4.5, 30, 2.2, P.inkD) +
        rr(14, 14, 112, 226, 28, P.inkD) + rr(14, 10, 112, 226, 28, P.ink) +
        '<g clip-path="url(#' + id + ')">' + rr(20, 15, 100, 216, 22, '#DFF1FA') + c(100, 48, 13, P.goldL) +
          p('M20 160C46 140 74 144 120 128V231H20Z', P.leafL) + p('M20 186C56 168 88 176 120 160V231H20Z', P.leaf, ' opacity=".85"') +
          rr(30, 25.5, 12, 3.6, 1.8, P.ink, ' opacity=".7"') + rr(102, 24.5, 9, 5, 1.6, P.ink, ' opacity=".7"') +
          [...Array(12).keys()].map(i => g('ob-app', rr(29 + (i % 4) * 22, 46 + Math.floor(i / 4) * 25, 16, 16, 5, TILE[i % 8]) + rr(31.5 + (i % 4) * 22, 48.5 + Math.floor(i / 4) * 25, 5, 5, 1.6, P.white, ' opacity=".45"'), ' style="--i:' + i + '"')).join('') +
          rr(26, 197, 88, 25, 10, P.white, ' opacity=".72"') + [0, 1, 2, 3].map(i => rr(32 + i * 20.5, 201.5, 16, 16, 5, TILE[(i + 3) % 8])).join('') +
          rr(54, 226, 32, 3.4, 1.7, P.ink) +
          rr(20, 15, 100, 216, 22, P.white, ' class="ob-glow" opacity="0"') + '</g>' +
        rr(56, 21.5, 28, 8.5, 4.25, P.ink);
    }
    return svg('ob-phone-art ob-phone-' + (android ? 'android' : 'iphone'), '0 0 140 250', '<defs>' + clip + '</defs>' + body);
  }

  /* The back of each phone: what to look for if you aren't sure. */
  function back(kind) {
    if (kind === 'android') {
      return svg('ob-back-art', '0 0 120 200', shadow(60, 193, 38) +
        edge(14, 8, 92, 178, 16, '#E7E3DA', '#CFC9BC', 4) +
        rr(10, 30, 100, 24, 12, P.ink) + c(32, 42, 6.5, '#454D55') + c(32, 42, 3, '#1B2530') + c(52, 42, 6.5, '#454D55') + c(52, 42, 3, '#1B2530') + c(92, 42, 3, P.goldL) +
        rr(48, 150, 24, 4, 2, '#CFC9BC'));
    }
    return svg('ob-back-art', '0 0 120 200', shadow(60, 193, 38) +
      edge(14, 8, 92, 178, 20, '#D5E0EC', '#B8C7D8', 4) +
      edge(22, 16, 38, 38, 11, '#C2D1E1', '#A9BBCF', 2) + c(33, 27, 7, P.ink) + c(33, 27, 3.2, '#3A4D63') + c(49, 43, 7, P.ink) + c(49, 43, 3.2, '#3A4D63') + c(49, 27, 3, P.goldL) +
      g('ob-apple', p('M60 92c-9-6.5-23-2-23 14 0 15 11 30 19 30 2.6 0 4-1.6 4-1.6s1.4 1.6 4 1.6c8 0 19-15 19-30 0-16-14-20.5-23-14z', P.coral) +
        p('M60 92c-9-6.5-23-2-23 14 0 4 .8 8 2 11.5C42 103 52 98 60 99z', '#FFAB8F') + s('M60 92q.5-7 5.5-10', '#6B4A2E', 2.6) +
        p('M64 85c3-6 9-8 14-6-3 5.5-9 7.5-14 6z', P.leaf)));
  }

  /* ---------- How do you usually use your phone? ---------- */
  const COMFORT = {
    calls: () => shadow(56, 90, 34) +
      g('v-ring', edge(28, 8, 40, 76, 9, P.ink, P.inkD, 3) + rr(31, 11, 34, 70, 6.5, P.skyP) + c(48, 32, 9, P.tealL) + c(48, 29.5, 3.6, P.tealD) + p('M41.5 38.5c1.3-3.8 3.7-5.4 6.5-5.4s5.2 1.6 6.5 5.4z', P.tealD) +
        rr(39, 46, 18, 3.4, 1.7, P.ink, ' opacity=".3"') + c(48, 67, 7, P.leaf) +
        '<path transform="translate(43.4 62.6) scale(.42)" fill="#fff" d="M6.6 3.2h2.9c.4 0 .8.3.9.7l1 3.3c.1.4 0 .8-.3 1l-1.7 1.3a11.5 11.5 0 0 0 5.3 5.3l1.3-1.7c.3-.3.7-.4 1-.3l3.3 1c.4.1.7.5.7.9v2.9c0 1-.8 1.9-1.9 1.9C10.3 21.4 2.6 13.7 2.6 5.1c0-1 .9-1.9 1.9-1.9z"/>', ' style="transform-origin:48px 84px"') +
      g('v-b1', edge(72, 12, 40, 22, 11, P.leaf, P.leafD, 3) + p('M78 32l-4 8 10-6z', P.leaf) + c(83, 23, 2.8, P.white) + c(92, 23, 2.8, P.white) + c(101, 23, 2.8, P.white), ' style="transform-origin:76px 36px"') +
      g('v-b2', edge(76, 44, 36, 20, 10, P.sky, P.skyD, 3) + p('M104 62l6 7-1-9z', P.sky) + rr(83, 50.5, 20, 3.4, 1.7, P.white) + rr(83, 56.5, 13, 3.4, 1.7, P.white, ' opacity=".75"'), ' style="transform-origin:108px 66px"'),
    apps: () => shadow(60, 90, 40) +
      g('v-p2', edge(10, 20, 34, 40, 3, P.white, P.paperD, 2.5) + rr(13.5, 23.5, 27, 25, 2, P.skyL) + c(33, 30, 3.4, P.goldL) + p('M13.5 48.5l9-9 6 6 4-3 8 6z', P.leaf), ' style="transform-origin:27px 58px"') +
      g('v-p1', edge(30, 12, 34, 40, 3, P.white, P.paperD, 2.5) + rr(33.5, 15.5, 27, 25, 2, P.berryL) + c(42, 24, 4.4, P.coral) + c(52, 25, 3.8, P.gold) + p('M33.5 40.5c3-6 7.5-8 13-8s10 2 14 8z', P.berry), ' style="transform-origin:47px 50px"') +
      g('v-cam', edge(44, 40, 58, 42, 10, P.ink, P.inkD, 4) + rr(56, 33, 18, 10, 3.5, P.ink) + c(73, 61, 14, '#454D55') + c(73, 61, 9, P.sky) + c(73, 61, 4.4, P.skyD) + c(69.6, 57.6, 2.6, P.white) +
        g('v-flash', rr(88, 46, 8, 5.5, 2, P.goldL)), ' style="transform-origin:73px 82px"') +
      g('v-globe', c(103, 22, 11, P.teal) + s('M92 22h22M103 11c-6 6-6 16 0 22M103 11c6 6 6 16 0 22', P.white, 2, ' opacity=".85"'), ' style="transform-origin:103px 22px"'),
    comfortable: () => shadow(60, 90, 36) +
      edge(39, 6, 42, 78, 9, P.ink, P.inkD, 3) + rr(42, 9, 36, 72, 6, '#EEF8EA') +
      [...Array(9).keys()].map(i => g('v-app', rr(46.5 + (i % 3) * 10.5, 17 + Math.floor(i / 3) * 11, 8, 8, 2.6, TILE[i % 8]), ' style="--i:' + i + '"')).join('') +
      rr(48, 66, 24, 6, 3, P.ink, ' opacity=".2"') +
      g('v-gear', c(19, 34, 11, P.sky) + [0, 45, 90, 135].map(a => rr(16.5, 19.5, 5, 29, 2.5, P.sky, ' transform="rotate(' + a + ' 19 34)"')).join('') + c(19, 34, 4.6, P.white), ' style="transform-origin:19px 34px"') +
      g('v-shield', p('M101 40l12 4.5v9c0 8-5 13.5-12 16.5-7-3-12-8.5-12-16.5v-9z', P.violet) + p('M101 40l12 4.5v9c0 8-5 13.5-12 16.5z', P.violetD) + s('M95.5 54l4 4 7-8', P.white, 2.6), ' style="transform-origin:101px 56px"') +
      spark(104, 16, 6.5, P.gold, 'v-spark') + spark(24, 66, 4.5, P.leaf, 'v-spark v-spark-2')
  };
  const comfort = key => svg('ob-vignette ob-v-' + key, '0 0 120 96', (COMFORT[key] || COMFORT.calls)());

  /* ---------- What would you like to learn? ---------- */
  const INTEREST = {
    everyday: () => shadow(60, 90, 40) +
      g('v-tilt', edge(18, 14, 36, 66, 8, P.ink, P.inkD, 3) + rr(21, 17, 30, 60, 5.5, P.skyP) +
        [0, 1, 2].map(i => c(28, 30 + i * 13, 3.4, i < 2 ? P.leaf : P.paperD) + (i < 2 ? s('M26.4 ' + (30 + i * 13) + 'l1.2 1.2 2.2-2.4', P.white, 1.4) : '') + rr(34, 28.6 + i * 13, 12, 2.8, 1.4, P.ink, ' opacity=".35"')).join(''), ' transform="rotate(-8 36 80)"') +
      g('v-steam', s('M78 30c-3-4 3-7 0-11', P.paperD, 3) + s('M88 30c-3-4 3-7 0-11', P.paperD, 3)) +
      '<ellipse cx="83" cy="83" rx="26" ry="5" fill="' + P.coralD + '"/>' +
      p('M62 40h42l-4 34c-1 6-5 9-11 9H77c-6 0-10-3-11-9z', P.coral) + p('M88 40h16l-4 34c-1 6-5 9-11 9h-3z', P.coralD, ' opacity=".55"') +
      '<path d="M103 49c8 0 9 13 0 14" fill="none" stroke="' + P.coral + '" stroke-width="5"/>' + rr(62, 38, 42, 6, 3, '#FFB49A'),
    photos: () => shadow(60, 90, 40) +
      edge(18, 12, 76, 64, 8, P.gold, P.goldD, 4) + rr(25, 19, 62, 50, 4, P.skyP) +
      p('M25 69V58c10-7 20-9 31-7s20 1 31-6v24z', P.leafL) +
      c(42, 41, 6.4, P.coral) + p('M33 62c0-8 4-12 9-12s9 4 9 12z', P.coralD) +
      c(58, 37, 7.2, '#B07A55') + p('M48 62c0-9 4.5-14 10-14s10 5 10 14z', P.sky) +
      c(73, 44, 5.2, P.gold) + p('M66 62c0-7 3-10 7-10s7 3 7 10z', P.berry) +
      g('v-heart', p('M98 14c3.5-5.5 12-3 10 4-1.4 5-10 10-10 10s-8.6-5-10-10c-2-7 6.5-9.5 10-4z', P.berry), ' style="transform-origin:98px 22px"'),
    safety: () => shadow(60, 90, 36) +
      p('M60 8l34 12v24c0 22-14 37-34 44-20-7-34-22-34-44V20z', P.violet) + p('M60 8l34 12v24c0 22-14 37-34 44z', P.violetD) +
      p('M60 20l22 8v16c0 14-9 24-22 29z', P.violet, ' opacity=".5"') + s('M46 48l9 9 18-19', P.white, 6) +
      g('v-shine', p('M40 22l8-3-14 46-4-6z', P.white, ' opacity=".25"')) +
      g('v-lock', edge(88, 58, 22, 18, 4, P.gold, P.goldD, 3) + '<path d="M93 58v-5a6 6 0 0 1 12 0v5" fill="none" stroke="' + P.goldD + '" stroke-width="3.4"/>' + c(99, 66, 2.6, P.goldD), ' style="transform-origin:99px 76px"'),
    everything: () => shadow(60, 90, 42) +
      g('v-hop', edge(26, 22, 24, 18, 5, P.ink, P.inkD, 3) + c(38, 31, 5, P.sky), ' style="--d:0s;transform-origin:38px 44px"') +
      g('v-hop', edge(48, 10, 28, 20, 10, P.leaf, P.leafD, 3) + c(56, 20, 2.2, P.white) + c(62, 20, 2.2, P.white) + c(68, 20, 2.2, P.white), ' style="--d:.12s;transform-origin:62px 34px"') +
      g('v-hop', p('M86 18l11 4v8c0 7-5 12-11 14-6-2-11-7-11-14v-8z', P.violet) + s('M81 30l3.5 3.5 6-6.5', P.white, 2.2), ' style="--d:.24s;transform-origin:86px 44px"') +
      spark(100, 14, 6, P.gold, 'v-spark') +
      p('M16 44h88l-8 38c-1 5-4 7-9 7H33c-5 0-8-2-9-7z', P.orange) + p('M60 44h44l-8 38c-1 5-4 7-9 7H60z', P.orangeD, ' opacity=".45"') +
      rr(12, 40, 96, 10, 5, '#FFBE6B') + s('M30 60h60M34 74h52', '#FFFFFF', 2.4, ' opacity=".4"')
  };
  const interest = key => svg('ob-vignette ob-i-' + key, '0 0 120 96', (INTEREST[key] || INTEREST.everyday)());

  /* ---------- Celebration pieces ---------- */
  const goldLeaf = (cls = '') => svg('ob-gold-leaf ' + cls, '0 0 100 100',
    '<ellipse cx="50" cy="93" rx="22" ry="3" fill="#25282B" opacity=".08"/>' +
    p('M18 84C18 46 40 20 86 14C86 56 62 84 18 84Z', P.gold) + p('M86 14C86 56 62 84 18 84C40 70 60 46 86 14Z', P.goldD) +
    s('M22 80C38 60 54 44 74 28', '#FFF4CC', 4) + p('M28 64c2-14 10-26 24-34', 'none', ' stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".55"'));
  const rays = () => svg('ob-rays', '-100 -100 200 200', [...Array(12).keys()].map(i =>
    '<path d="M0 0L-9 -100H9Z" fill="' + (i % 2 ? '#FFE59A' : '#FFF1C2') + '" transform="rotate(' + i * 30 + ')"/>').join('') + c(0, 0, 34, '#FFF6DA'));

  /* ---------- A living room at night (the flashlight practice) ---------- */
  const room = () => '<svg class="ob-room-art" viewBox="0 0 360 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">' +
    rr(0, 0, 360, 300, 0, '#F3ECE1') + rr(0, 214, 360, 86, 0, '#E3C9A8') + rr(0, 214, 360, 6, 0, '#D2B48E') +
    edge(36, 56, 58, 44, 4, P.gold, P.goldD, 3) + rr(41, 61, 48, 34, 2, P.skyL) + p('M41 95l14-14 10 8 8-6 16 12z', P.leaf) + c(78, 70, 4.4, P.white) +
    '<ellipse cx="200" cy="262" rx="140" ry="20" fill="#CFE6C6"/>' +
    rr(150, 126, 172, 56, 18, P.tealD) + rr(144, 164, 184, 44, 14, P.teal) + rr(134, 152, 30, 58, 13, P.teal) + rr(310, 152, 30, 58, 13, P.teal) +
    rr(168, 172, 72, 18, 9, '#2BC4B3') + rr(246, 172, 72, 18, 9, '#2BC4B3') + rr(150, 208, 8, 12, 2, P.inkD) + rr(316, 208, 8, 12, 2, P.inkD) +
    rr(48, 174, 64, 9, 3, P.orangeD) + rr(54, 183, 6, 36, 2, P.orangeD) + rr(100, 183, 6, 36, 2, P.orangeD) +
    p('M66 140h28l8 22H58z', P.goldL) + rr(77, 162, 6, 12, 2, P.ink) + c(80, 174, 7, P.ink, ' opacity=".2"') +
    '</svg>';

  /* The lost reading glasses, placed beside the practice phone so no screen size crops them. */
  const glasses = () => '<svg class="ob-glasses-art" viewBox="0 0 70 44" aria-hidden="true" focusable="false"><ellipse cx="35" cy="38" rx="30" ry="3.5" fill="#25282B" opacity=".12"/>' +
    '<g fill="none" stroke="' + P.ink + '" stroke-width="3.6" stroke-linecap="round"><circle cx="20" cy="24" r="11"/><circle cx="50" cy="24" r="11"/><path d="M31 22q4-4 8 0M9 20l-7-6"/></g>' +
    c(20, 24, 9, P.skyL, ' opacity=".6"') + c(50, 24, 9, P.skyL, ' opacity=".6"') + '<path d="M14 19l5-4" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>' +
    g('ob-glasses-spark', spark(62, 6, 6, P.gold) + spark(6, 6, 4, P.gold) + spark(36, 4, 3.4, P.white)) + '</svg>';
  window.SageOnboardingArt = {phone, back, comfort, interest, goldLeaf, rays, room, glasses, P, keys: {comfort: Object.keys(COMFORT), interest: Object.keys(INTEREST)}};
})();
