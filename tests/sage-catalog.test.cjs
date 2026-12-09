'use strict';

// Catalog, problem search, and progress summaries used by the SAGE hub.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..', 'practice-phone');
const C = require(path.join(root, 'sage-catalog.js'));

function loadLessons() {
  const window = {};
  window.window = window;
  const context = vm.createContext({window, location: {search: ''}, document: {getElementById: () => null}, console});
  for (const file of ['lessons-01-20.js', 'lessons-21-40.js', 'lessons-41-60.js', 'lessons-61-80.js', 'lessons-81-100.js', 'simulator-lessons.js', 'android-curriculum.js', 'android-experience.js']) {
    vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context);
  }
  return {sets: window.SageLessonSets, rounds: window.SageSimulatorLessons.rounds, android: window.SageAndroidLessonCatalog};
}
const data = loadLessons();
const iphone = C.iphoneCatalog(data.sets, data.rounds);
const android = C.androidCatalog(data.android);
const iphoneDocs = [...C.introDocs(), ...iphone];

test('the iPhone catalog keeps all 104 lessons in 10 topics', () => {
  assert.equal(iphone.length, 104);
  assert.equal(new Set(iphone.map(l => l.id)).size, 104);
  assert.deepEqual([...new Set(iphone.map(l => l.topic))].sort((a, b) => a - b), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  assert.equal(iphone.filter(l => l.kind === 'drill').length, 100);
  assert.deepEqual(iphone.filter(l => l.kind === 'sim').map(l => l.id), [101, 102, 103, 104]);
  // Simplified lessons keep their original topic folders (ten per topic).
  for (const l of iphone.filter(x => x.kind === 'drill')) assert.equal(l.topic, Math.floor((l.id - 1) / 10));
});

test('every simplified lesson still has a valid answer on every step', () => {
  for (const l of data.sets) for (const s of l.steps) assert.ok(s.actions.includes(s.answer), 'lesson ' + l.id);
});

test('Android covers every iPhone skill and preserves all existing full-phone lessons', () => {
  assert.equal(android.length, 107);
  assert.equal(new Set(android.map(l => l.id)).size, android.length);
  assert.deepEqual(C.ANDROID_UNITS.map(u => u.n), C.TOPICS.map(u => u.n));
  const pairs = new Map(android.filter(l => l.iphoneId).map(l => [l.iphoneId, l]));
  assert.equal(pairs.size, 104);
  assert.deepEqual(Array.from(iphone, l => l.id).sort((a,b)=>a-b), [...pairs.keys()].sort((a,b)=>a-b));
  for (const l of iphone) assert.equal(pairs.get(l.id).topic, l.topic, l.title);
  const legacy = Array.from(data.android).filter(l => !l.choices);
  assert.deepEqual(legacy.map(l => l.id).sort(), ['send-photo','find-app','save-contact','flashlight','timer','mail','note','file','tabs','directions','install'].sort());
  assert.ok(legacy.every(l => l.tests.length === 2 && l.event));
  const drills = Array.from(data.android).filter(l => l.choices);
  assert.equal(drills.length, 96);
  assert.ok(drills.every(l => l.choices.length >= 2 && l.choices.every(a => new Set(a).size === 3)));
  assert.ok(android.every(l => /^[a-z][a-z0-9-]{0,29}$/.test(l.id) && l.realPractice && l.topicTitle));
});

test('curated problems only point at lessons that exist on that device', () => {
  const iphoneIds = new Set(iphoneDocs.map(d => String(d.id)));
  const androidIds = new Set(android.map(d => d.id));
  for (const p of C.PROBLEMS) {
    for (const id of p.iphone) assert.ok(iphoneIds.has(String(id)), p.id + ' → ' + id);
    for (const id of p.android) assert.ok(androidIds.has(id), p.id + ' → ' + id);
  }
  for (const device of ['iphone', 'android']) for (const id of C.COMMON[device]) assert.ok(C.PROBLEMS.some(p => p.id === id));
});

test('everyday wording finds the right iPhone lessons first', () => {
  const top = (q, n = 3) => C.search(iphoneDocs, q, 'iphone').results.slice(0, n).map(d => d.id);
  assert.deepEqual(top("My phone won't ring", 2), [95, 20]);
  assert.ok(top('Make words bigger').includes(12));
  assert.deepEqual(top('I lost my photos', 2), [49, 48]);
  assert.ok(top('Too many notifications').includes(35));
  assert.ok(top("I can't find my apps").includes(3));
  assert.deepEqual(top('My battery is dying', 1), [99]);
  assert.ok(top('Someone sent me a suspicious text').includes(71));
  assert.deepEqual(top('the screen is too dark', 1), [11]);
  assert.deepEqual(top('wifi', 1), [91]);
});

test('search is honest when nothing matches and stays on the chosen device', () => {
  assert.equal(C.search(iphoneDocs, 'printer', 'iphone').results.length, 0);
  assert.equal(C.search(android, "My phone won't ring", 'android').results[0].id, 'skill-95');
  const results = C.search(android, 'send a photo', 'android').results;
  assert.equal(results[0].id, 'send-photo');
  assert.ok(results.every(r => r.kind === 'android'));
  assert.equal(C.search(iphoneDocs, '', 'iphone').results.length, 0);
});

function fakeProgress({done = [], saved = []} = {}) {
  return {completed: () => done, list: () => saved};
}

test('progress summaries use saved checkpoints and ignore stale ones', () => {
  const status = C.iphoneStatus(iphone, fakeProgress({
    done: [12, 103, 999],
    saved: [
      {id: 22, title: 'Return a missed call', step: 1, total: 2},
      {id: 31, title: 'Wrong step count', step: 0, total: 8},
      {id: 12, title: 'Already finished', step: 0, total: 4}
    ]
  }));
  assert.deepEqual([...status.done].sort((a, b) => a - b), [12, 103]);
  assert.deepEqual([...status.saved.keys()], [22]);
  const summary = C.summarize(iphone, status, C.TOPICS);
  assert.equal(summary.total, 104);
  assert.equal(summary.done, 2);
  assert.equal(summary.started, 1);
  assert.equal(summary.byTopic[1].done, 1);
  assert.equal(summary.byTopic[8].done, 1);
  assert.equal(C.lessonState(iphone.find(l => l.id === 22), status), 'started');
});

test('the recommendation continues the topic already begun', () => {
  const status = C.iphoneStatus(iphone, fakeProgress({done: [12]}));
  assert.equal(C.recommend(iphone, status, C.TOPICS).id, 11);
  const fresh = C.iphoneStatus(iphone, fakeProgress());
  assert.equal(C.recommend(iphone, fresh, C.TOPICS).id, 1);
  const all = C.iphoneStatus(iphone, fakeProgress({done: iphone.map(l => l.id)}));
  assert.equal(C.recommend(iphone, all, C.TOPICS), null);
});

test('Android progress reads the original guided/independent/completed states', () => {
  const states = {timer: 'completed', mail: 'independent', note: 'guided', file: 'bogus'};
  const status = C.androidStatus(android, id => states[id] ?? null);
  assert.deepEqual([...status.done], ['timer']);
  assert.deepEqual([...status.saved.keys()].sort(), ['mail', 'note']);
  assert.equal(status.saved.get('mail').step, 1);
});

test('milestones are derived only from completed counts', () => {
  const ms = C.milestones({done: 5, total: 104, topicsDone: 0}, 'iphone');
  assert.equal(ms.find(m => m.key === 'count-1').earned, true);
  assert.equal(ms.find(m => m.key === 'count-5').earned, true);
  assert.equal(ms.find(m => m.key === 'count-10').earned, false);
  assert.equal(ms.find(m => m.key === 'topic').earned, false);
  const androidMs = C.milestones({done: 11, total: 107, topicsDone: 4}, 'android');
  assert.ok(androidMs.find(m => m.key === 'count-11').earned);
  assert.equal(androidMs.find(m => m.key === 'count-107').earned, false);
  assert.ok(C.milestones({done: 107, total: 107, topicsDone: 10}, 'android').every(m => m.earned));
});

test('lesson links keep the existing routes', () => {
  const drill = iphone.find(l => l.id === 42), sim = iphone.find(l => l.id === 101);
  assert.equal(C.lessonHref(drill, false), './lessons.html#lesson-42');
  assert.equal(C.lessonHref(drill, true), './lessons.html#resume-42');
  assert.equal(C.lessonHref(sim, false), './index.html?practice=share-contact');
  assert.equal(C.lessonHref(sim, true), './index.html?practice=share-contact&resume=1');
  assert.equal(C.guideHref(drill), './lessons.html#guide-42');
});

test('streaks count local calendar days, deduplicate visits and preserve the best after gaps', () => {
  const a = C.localDay(new Date(2026, 2, 7, 23));
  const b = C.localDay(new Date(2026, 2, 8, 1));
  const c = C.localDay(new Date(2026, 2, 9, 0));
  assert.deepEqual([b - a, c - b], [1, 1]);
  assert.deepEqual(C.streakStats([b, a, b, c, c + 20, 'bad'], c), {current: 3, best: 3});
  assert.deepEqual(C.streakStats([a, b, c], c + 1), {current: 3, best: 3});
  assert.deepEqual(C.streakStats([a, b, c], c + 2), {current: 0, best: 3});
  assert.deepEqual(C.streakStats([a, b, c, c + 2], c + 2), {current: 1, best: 3});
  assert.equal(C.streakMilestones({current: 1, best: 3})[1].need, 6);
  const long = C.streakMilestones({current: 730, best: 730});
  for (const n of [3,7,30,365,730]) assert.equal(long.find(m => m.key === 'streak-' + n).earned, true);
  assert.equal(long.find(m => m.key === 'streak-1095').earned, false);
});
