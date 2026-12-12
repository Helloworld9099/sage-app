'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const root = path.resolve(__dirname, '..');
const web = name => fs.readFileSync(path.join(root, 'web', name));
const rgb = hex => hex.match(/../g).map(i => Number.parseInt(i, 16) / 255);
const lum = hex => rgb(hex).map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4).reduce((s,v,i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);

test('web-only overrides improve action contrast and preserve visible keyboard and state cues', () => {
  const css = web('site-polish.css').toString();
  const old = fs.readFileSync(path.join(root, 'practice-phone', 'sage-ui.css'), 'utf8');
  const get = s => s.match(/--sg-action:\s*#([0-9a-f]{6})/i)[1];
  assert.ok(1.05 / (lum(get(old)) + 0.05) < 4.5);
  assert.ok(1.05 / (lum(get(css)) + 0.05) > 5);
  assert.match(css, /\.sg-input:focus-visible\s*{\s*outline:\s*3px/);
  assert.match(css, /content:\s*"Completed"/);
  assert.match(css, /content:\s*"In progress"/);
  assert.match(css, /min-height:\s*100svh/);
});

test('web share card is a 1200 by 630 PNG', () => {
  const image = web('share-card.png');
  assert.equal(image.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(image.readUInt32BE(16), 1200);
  assert.equal(image.readUInt32BE(20), 630);
  assert.ok(image.length < 250000);
});
