'use strict';

// Contracts the redesign must keep: stored progress formats, element IDs the
// simulators depend on, and the script order each page relies on.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..', 'practice-phone');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

function storage(initial = {}, {failWrites = false} = {}) {
  const map = new Map(Object.entries(initial));
  return {
    map,
    getItem: k => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => { if (failWrites) throw new Error('QuotaExceeded'); map.set(k, String(v)); },
    removeItem: k => { if (failWrites) throw new Error('QuotaExceeded'); map.delete(k); }
  };
}
function loadProgress(localStorage) {
  const events = [];
  const window = {localStorage, dispatchEvent: e => events.push(e.type), addEventListener() {}};
  const context = vm.createContext({window, document: {getElementById: () => null}, Event: class { constructor(type) { this.type = type; } }, Date, JSON, Number, Set, Map, Array});
  vm.runInContext(read('lesson-progress.js'), context);
  return {api: window.SageLessonProgress, events};
}

test('existing progress records are read unchanged after the redesign', () => {
  const ls = storage({
    'practice-phone-skills-complete-v1': '[3,7]',
    'practice-phone-lesson-progress-v2:migrated': '1',
    'practice-phone-lesson-progress-v2:done:12': '1',
    'practice-phone-lesson-progress-v2:active:22': JSON.stringify({id: 22, title: 'Return a missed call', step: 1, total: 2, updatedAt: 5}),
    'practice-phone-lesson-progress-v2:active:101': JSON.stringify({id: 101, title: 'Share a contact card', step: 1, total: 2, updatedAt: 9})
  });
  const {api} = loadProgress(ls);
  assert.deepEqual(Array.from(api.completed()).sort((a, b) => a - b), [3, 7, 12]);
  assert.deepEqual(Array.from(api.list(), e => e.id), [101, 22]);
  assert.equal(api.read(22).step, 1);
});

test('the legacy single checkpoint still migrates once', () => {
  const ls = storage({'practice-phone-active-skill-v1': JSON.stringify({id: 40, title: 'Find and finish a lost email draft', step: 2, total: 4})});
  const {api} = loadProgress(ls);
  assert.equal(api.read(40).step, 2);
  assert.equal(ls.getItem('practice-phone-lesson-progress-v2:migrated'), '1');
});

test('completing a lesson keeps every original record and adds a separate history entry', () => {
  const ls = storage({'practice-phone-lesson-progress-v2:migrated': '1'});
  const {api, events} = loadProgress(ls);
  api.save({id: 12, title: 'Make text larger and read a message', step: 2, total: 4});
  assert.equal(api.read(12).step, 2);
  api.complete(12);
  assert.equal(ls.getItem('practice-phone-lesson-progress-v2:done:12'), '1');
  assert.deepEqual(Array.from(JSON.parse(ls.getItem('practice-phone-skills-complete-v1'))), [12]);
  assert.equal(api.read(12), null);
  const history = JSON.parse(ls.getItem('sage-progress-history-v1'));
  assert.equal(history.length, 1);
  assert.equal(history[0].d, 'iphone');
  assert.equal(history[0].id, 12);
  assert.ok(events.includes('sage-progress-change'));
  api.complete(12);
  assert.equal(JSON.parse(ls.getItem('sage-progress-history-v1')).length, 1, 'repeat completions are not duplicated');
});

test('progress still works for this visit when storage is full or blocked', () => {
  const {api} = loadProgress(storage({}, {failWrites: true}));
  api.save({id: 5, title: 'Go back one Settings screen', step: 1, total: 2});
  assert.equal(api.read(5).step, 1);
  api.complete(5);
  assert.ok(api.completed().includes(5));
});

// Every element a page's scripts look up by ID must exist in that page or be
// created by one of its scripts.
function scriptsOf(html) {
  return [...html.matchAll(/<script src="\.\/([^"?]+)(?:\?[^"]*)?"/g)].map(m => m[1]);
}
function lookups(js) {
  const ids = new Set();
  for (const m of js.matchAll(/(?:\$|getElementById)\(\s*'([A-Za-z][\w-]*)'\s*\)/g)) ids.add(m[1]);
  return ids;
}
for (const page of ['index.html', 'android.html', 'lessons.html']) {
  test(page + ' contains every element its scripts look up', () => {
    const html = read(page);
    const files = scriptsOf(html);
    const sources = files.map(read).join('\n');
    const missing = [];
    for (const file of files) {
      for (const id of lookups(read(file))) {
        const inHtml = new RegExp('id="' + id + '"').test(html);
        const created = new RegExp('id=\\\\?["\']' + id + '\\\\?["\']|\\.id\\s*=\\s*[\'"]' + id + '[\'"]|id:\\s*[\'"]' + id + '[\'"]').test(sources);
        if (!inHtml && !created) missing.push(file + ': ' + id);
      }
    }
    // Lookups that only run when their element exists: lesson-progress.js stops
    // before the old resume card's children when that card is absent, and
    // simulator-lessons.js only queries the practice stage inside init(), which
    // only index.html calls (lessons.html reads its lesson data).
    const optional = file => file.startsWith('lesson-progress.js: lessonResume') || file === 'device-choice.js: deviceChoiceGear' ||
      (page === 'lessons.html' && file.startsWith('simulator-lessons.js: '));
    assert.deepEqual(missing.filter(m => !optional(m)), []);
  });
}

test('pages load shared SAGE modules before the scripts that use them', () => {
  const order = (html, a, b) => scriptsOf(html).indexOf(a) < scriptsOf(html).indexOf(b);
  const index = read('index.html'), android = read('android.html'), lessons = read('lessons.html');
  for (const html of [index, android]) {
    assert.ok(order(html, 'sage-catalog.js', 'sage-app.js'));
    assert.ok(order(html, 'sage-icons.js', 'sage-app.js'));
    assert.ok(/<script src="\.\/sage-access\.js\?v=\d+"><\/script>/.test(html), 'display preferences apply before first paint');
  }
  assert.ok(order(index, 'lessons-81-100.js', 'sage-app.js'));
  assert.ok(order(index, 'sage-app.js', 'phone.js'));
  assert.ok(order(android, 'android-experience.js', 'sage-app.js'));
  assert.ok(order(lessons, 'sage-lesson-ui.js', 'skills-library.js'));
  assert.match(index, /data-sage-hub="iphone"/);
  assert.match(android, /data-sage-hub="android"/);
});

test('device choice redirect and query parameters are unchanged', () => {
  const js = read('device-choice.js');
  assert.match(js, /const key='sage-practice-device-v1'/);
  assert.match(js, /here==='iphone'&&!query\.has\('practice'\)&&query\.get\('device'\)!=='iphone'&&choose\(\)==='android'/);
  assert.match(js, /location\.assign\(setting==='android'\?'\.\/android\.html':'\.\/index\.html\?device=iphone'\)/);
});

test('Android progress keys and states are unchanged', () => {
  const js = read('android-experience.js');
  assert.match(js, /const prefix='sage-android-progress-v1:'/);
  assert.match(js, /\['guided','independent','completed'\]/);
  assert.match(js, /window\.SageAndroidLessonCatalog=lessons/);
});

test('learner display preferences keep the original storage record', () => {
  assert.match(read('sage-access.js'), /const KEY = 'practice-phone-access-v1'/);
  assert.match(read('phone.js'), /const accessKey='practice-phone-access-v1'/);
});

test('every local stylesheet and script a page references exists (works offline)', () => {
  for (const page of ['index.html', 'android.html', 'lessons.html']) {
    const html = read(page);
    for (const m of html.matchAll(/(?:href|src)="\.\/([^"?#]+)(?:[?#][^"]*)?"/g)) {
      if (m[1].endsWith('.html')) continue;
      assert.ok(fs.existsSync(path.join(root, m[1])), page + ' → ' + m[1]);
    }
    assert.doesNotMatch(html, /(?:href|src)="(?:https?:)?\/\//, page + ' must not load remote assets');
  }
});

test('phone.js only uses the browser history object explicitly', () => {
  // phone.js declares its own `history` for simulated message threads.
  assert.doesNotMatch(read('phone.js'), /(?<![.\w])history\.(?:replaceState|pushState|back|forward|go)\b/);
});

test('system Back on SAGE screens steps up the hub instead of doing nothing', () => {
  assert.match(read('phone.js'), /if \(practiceStage\.hidden\) \{ window\.SageHub\?\.back\?\.\(\); return true; \}/);
  assert.match(read('android-experience.js'), /window\.SageHub\?\.back\?\.\(\);\s*return true;\s*\};/);
  // V3: the learning path is home, so every other hub view steps back to it.
  assert.match(read('sage-app.js'), /const PARENT = \{help: 'learn', explore: 'learn', progress: 'learn', settings: 'learn'/);
});

test('every practice-phone script compiles', () => {
  for (const file of fs.readdirSync(root).filter(f => f.endsWith('.js'))) {
    assert.doesNotThrow(() => new vm.Script(read(file), {filename: file}), file);
  }
});
