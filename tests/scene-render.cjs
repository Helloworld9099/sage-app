'use strict';

// Renders every simplified-lesson scene in Node (no browser) so tests and the
// coverage report can check how each original action is presented.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..', 'practice-phone');
const FILES = ['lessons-01-20.js', 'lessons-21-40.js', 'lessons-41-60.js', 'lessons-61-80.js', 'lessons-81-100.js',
  'sage-scene-kit.js', 'sage-scene-templates.js', 'sage-scene-templates-apps.js', 'sage-scene-data.js', 'sage-scene-data-2.js'];

function load() {
  const window = {matchMedia: () => ({matches: false})};
  window.window = window;
  const context = vm.createContext({window, document: {documentElement: {classList: {contains: () => false}}}, console});
  for (const f of FILES) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), context, {filename: f});
  return {lessons: window.SageLessonSets, data: window.SageSceneData, S: window.SageSceneTemplates};
}

const unescape = s => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');

/* How the learner performs one action in a rendered scene. */
function placement(html, i, spec, s) {
  const kinds = [];
  for (const m of html.matchAll(/data-gestures="([^"]*)"/g)) {
    const z = JSON.parse(unescape(m[1])).find(x => x.i === i);
    if (z) kinds.push(z.dir === 'tap' || z.dir === 'double' ? 'gesture-tap' : 'swipe');
  }
  if (new RegExp('data-(inc|dec)="' + i + '"').test(html)) kinds.push('slider');
  if (new RegExp('data-drop="' + i + '"').test(html)) kinds.push('drag');
  if (new RegExp('data-hold="' + i + '"').test(html)) kinds.push('hold');
  const a = s.actions[i];
  if (spec.combos && a in spec.combos) kinds.push(spec.t === 'picker' ? 'picker' : 'select');
  if (spec.combo && a in spec.combo) kinds.push('buttons');
  const tag = new RegExp('<[^>]*data-act="' + i + '"[^>]*>').exec(html)?.[0] || '';
  if (tag) kinds.push(/role="switch"/.test(tag) ? 'toggle' : /sk-option/.test(tag) ? 'decision' : /sk-chip/.test(tag) ? 'chip' : 'tap');
  return kinds;
}

function renderAll() {
  const {lessons, data, S} = load();
  const out = [];
  for (const l of lessons) {
    l.steps.forEach((s, k) => {
      const spec = data[l.id]?.[k];
      const T = spec && S.T[spec.t];
      if (!T) { out.push({l, s, k, spec, error: 'no scene'}); return; }
      const ctx = S.context(l, s, spec);
      const r = T(ctx);
      const html = r.html + (r.hw || '') + (r.below || '');
      const answer = s.actions.indexOf(s.answer);
      out.push({l, s, k, spec, html, frame: r.frame || 'screen', answerKinds: placement(html, answer, spec, s), actionKinds: s.actions.map((a, i) => placement(html, i, spec, s))});
    });
  }
  return {lessons, data, S, steps: out};
}

/* One label per step for the coverage report. */
function interaction(step) {
  const k = step.answerKinds;
  const typed = step.s.entry ? ' + typing' : '';
  if (k.includes('swipe')) return 'swipe gesture' + typed;
  if (k.includes('gesture-tap')) return 'tap gesture' + typed;
  if (k.includes('slider')) return 'slider' + typed;
  if (k.includes('drag')) return 'drag and drop' + typed;
  if (k.includes('hold')) return 'touch and hold' + typed;
  if (k.includes('picker')) return 'time/date picker' + typed;
  if (k.includes('select')) return 'multi-select' + typed;
  if (k.includes('buttons')) return 'hardware buttons' + typed;
  if (k.includes('toggle')) return 'switch' + typed;
  if (k.includes('decision')) return 'decision (choice)' + typed;
  if (k.includes('tap')) return 'tap control' + typed;
  if (k.includes('chip')) return 'labeled button' + typed;
  return 'unplaced';
}

module.exports = {load, renderAll, placement, interaction, ROOT};
