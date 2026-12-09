'use strict';

// V3 identity checks that run in Node: the original artwork is well-formed,
// unit colours stay legible, every character mood exists, and bundled fonts
// ship with their licence.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..', 'practice-phone');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
function load(...files) {
  const window = {matchMedia: () => ({matches: false})};
  const context = vm.createContext({window, document: {documentElement: {classList: {contains: () => false}}, querySelectorAll: () => []}, Math, JSON, String, Number, Array, Object, Set, Map});
  for (const f of files) vm.runInContext(read(f), context);
  return window;
}
// Every opened element is closed (self-closing tags excepted).
function balanced(svg) {
  const stack = [];
  for (const m of svg.matchAll(/<(\/?)([a-zA-Z]+)[^>]*?(\/?)>/g)) {
    const [, close, name, self] = m;
    if (self) continue;
    if (close) { if (stack.pop() !== name) return false; } else stack.push(name);
  }
  return stack.length === 0;
}
const lin = c => { c /= 255; return c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; };
const lum = hex => { const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)); return .2126 * lin(r) + .7152 * lin(g) + .0722 * lin(b); };
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };

test('every unit illustration, medal and the garden are well-formed SVG', () => {
  const {SageArt} = load('sage-art.js');
  assert.equal(SageArt.names.length, 11);
  for (const name of SageArt.names) assert.ok(balanced(SageArt.unit(name, 120)), name);
  assert.ok(balanced(SageArt.medal({icon: 'leaf'})));
  assert.ok(balanced(SageArt.medal({icon: 'star', earned: false})));
  assert.ok(balanced(SageArt.garden([{done: 3, total: 10}, {done: 10, total: 10}, {done: 0, total: 4}])));
  assert.ok(balanced(SageArt.practicePhone('android')));
});

test('unit colours: white icons on faces reach 3:1 and text on edges reaches 4.5:1', () => {
  const {SageArt} = load('sage-art.js');
  for (const [hue, c] of Object.entries(SageArt.HUES)) {
    assert.ok(contrast(c.face, '#FFFFFF') >= 3, hue + ' face ' + contrast(c.face, '#FFFFFF').toFixed(2));
    assert.ok(contrast(c.edge, '#FFFFFF') >= 4.5, hue + ' edge ' + contrast(c.edge, '#FFFFFF').toFixed(2));
  }
  for (let n = -1; n < 10; n += 1) assert.ok(SageArt.unitStyle('iphone', n).face, 'iPhone unit ' + n);
  for (let n = 0; n < 10; n += 1) assert.deepEqual(SageArt.unitStyle('android', n), SageArt.unitStyle('iphone', n), 'Android unit ' + n);
});

test('Sage has eight distinct, well-formed moods and keeps the legacy names working', () => {
  const {SageMascot} = load('sage-mascot.js');
  assert.deepEqual(Array.from(SageMascot.MOODS), ['idle', 'welcome', 'teach', 'point', 'demo', 'think', 'encourage', 'celebrate']);
  for (const mood of [...SageMascot.MOODS, 'happy', 'wave', 'cheer']) {
    const svg = SageMascot.svg({mood});
    assert.ok(balanced(svg), mood);
    assert.match(svg, /data-mood="[a-z]+"/);
  }
  assert.match(SageMascot.svg({mood: 'cheer'}), /data-mood="celebrate"/);
  assert.match(SageMascot.svg({label: 'Sage'}), /role="img" aria-label="Sage"/);
  assert.match(SageMascot.svg({}), /aria-hidden="true"/);
  const css = read('sage-mascot.css');
  for (const mood of SageMascot.MOODS.filter(m => m !== 'idle')) assert.match(css, new RegExp('data-mood="' + mood + '"'), mood + ' has its own styling');
  assert.match(css, /prefers-reduced-motion: reduce/);
});

test('bundled fonts are present, local and licensed', () => {
  for (const f of ['fonts/FredokaOne-Regular.ttf', 'fonts/Nunito-Regular.ttf', 'fonts/OFL.txt']) assert.ok(fs.existsSync(path.join(root, f)), f);
  assert.match(read('fonts/OFL.txt'), /SIL OPEN FONT LICENSE Version 1\.1/);
  assert.match(read('sage-ui.css'), /url\("\.\/fonts\/FredokaOne-Regular\.ttf"\)/);
  for (const page of ['index.html', 'android.html', 'lessons.html']) {
    const html = read(page);
    assert.ok(html.indexOf('sage-mascot.js') < html.indexOf('sage-icons.js'), page + ' loads the character before the icons that use it');
    assert.match(html, /sage-motion\.js/);
  }
});
