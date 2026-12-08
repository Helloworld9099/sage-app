'use strict';

// The interactive scenes keep every original lesson step, action and answer.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {renderAll, interaction, ROOT} = require('./scene-render.cjs');

const {lessons, data, steps} = renderAll();

test('all 100 simplified lessons have an explicit scene for every step', () => {
  assert.equal(lessons.length, 100);
  for (const l of lessons) {
    assert.ok(Array.isArray(data[l.id]), 'lesson ' + l.id + ' has scene data');
    assert.equal(data[l.id].length, l.steps.length, 'lesson ' + l.id + ' step count');
  }
  assert.equal(steps.length, 306);
  assert.deepEqual(steps.filter(s => s.error).map(s => s.l.id + '.' + s.k), []);
});

test('every original action is reachable, and every answer is a direct control', () => {
  const unplaced = [], answers = [];
  for (const st of steps) {
    st.actionKinds.forEach((k, i) => { if (!k.length) unplaced.push(st.l.id + '.' + st.k + ' ' + st.s.actions[i]); });
    if (!st.answerKinds.length) answers.push(st.l.id + '.' + st.k);
  }
  assert.deepEqual(unplaced, []);
  assert.deepEqual(answers, []);
});

test('scene data only names actions that exist in the original step', () => {
  const bad = [];
  for (const l of lessons) {
    (data[l.id] || []).forEach((spec, k) => {
      const actions = l.steps[k].actions;
      const named = [...Object.keys(spec.map || {}), ...Object.keys(spec.combos || {}), ...Object.keys(spec.combo || {}), ...Object.keys(spec.labels || {}),
        ...(spec.recents || []).flatMap(r => [r.call, r.info].filter(Boolean)), ...(spec.thread || []).flatMap(t => [t[2], t[3]].filter(Boolean)),
        ...(spec.spots || []).map(s => s[0]), ...(spec.sliders || []).flatMap(d => [d.inc, d.dec].filter(Boolean)), ...[spec.inc, spec.dec, spec.primary, spec.float, spec.backAct, spec.report].filter(Boolean)];
      for (const n of named) if (!actions.includes(n)) bad.push(l.id + '.' + k + ' ' + n);
    });
  }
  assert.deepEqual(bad, []);
});

test('most steps are direct manipulation; multiple choice is kept for decisions and reading checks', () => {
  const counts = {};
  for (const st of steps) { const k = interaction(st); counts[k] = (counts[k] || 0) + 1; }
  const choice = Object.entries(counts).filter(([k]) => k.startsWith('decision')).reduce((n, [, v]) => n + v, 0);
  assert.ok(choice <= 30, 'decisions: ' + choice);
  const decisionLessons = new Set(steps.filter(st => interaction(st).startsWith('decision')).map(st => st.l.id));
  for (const id of decisionLessons) assert.ok(id >= 71 && id <= 80 || data[id].some(s => s.t === 'choice'), 'choice in lesson ' + id);
  assert.equal(counts.unplaced, undefined);
});

test('the player no longer decides interaction design from punctuation', () => {
  const player = fs.readFileSync(path.join(ROOT, 'skills-library.js'), 'utf8');
  assert.doesNotMatch(player, /\\\?\\s\*\$/, 'no question-mark heuristic');
  assert.match(player, /SageSceneData/);
});

test('real-phone steps exist for every lesson and never repeat practice-phone details', () => {
  const R = require(path.join(ROOT, 'sage-real-steps.js'));
  for (let id = 1; id <= 104; id += 1) assert.ok(R.steps('iphone', id).length >= 1, 'iphone ' + id);
  for (const id of ['send-photo', 'find-app', 'save-contact', 'flashlight', 'timer', 'mail', 'note', 'file', 'tabs', 'directions', 'install']) assert.ok(R.steps('android', id).length >= 1, 'android ' + id);
  const fictional = /Ivy Chen|Mina Park|Maya|Noor|Casey|Sam Rivera|Cedar|Harbor|Puzzle Grove|example\.com|Paper Lantern|202-555/;
  for (const list of [...Object.values(R.iphone), ...Object.values(R.android)]) {
    for (const text of list) {
      assert.doesNotMatch(text, fictional, text);
      assert.ok(text.replace(/^\[[^\]]+\]\s*/, '').length <= 110, 'short step: ' + text);
    }
  }
});
