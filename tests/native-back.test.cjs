'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const script = fs.readFileSync(path.join(root, 'practice-phone/native-back.js'), 'utf8');

function mount({pathname = '/index.html', hash = '', onBack, canGoBack = true, dialog, platform = 'android'} = {}) {
  let listener;
  const events = [];
  const location = {
    pathname,
    hash,
    assign(url) { events.push(['assign', url]); },
  };
  const app = {
    addListener(name, fn) {
      assert.equal(name, 'backButton');
      listener = fn;
      return Promise.resolve();
    },
  };
  const window = {
    Capacitor: {getPlatform: () => platform, Plugins: {App: app}},
    SagePracticeNativeBack: onBack,
    location,
    history: {length: 2, back() { events.push(['history.back']); }},
  };
  const document = {querySelector: () => dialog || null};
  vm.runInNewContext(script, {window, document, console: {error() {}}});
  return {
    events, location,
    registered: () => typeof listener === 'function',
    pressBack: () => {
      assert.equal(typeof listener, 'function');
      listener({canGoBack});
    },
  };
}

test('system back delegates to the iPhone/Android simulator rather than leaving the app', () => {
  let count = 0;
  const h = mount({onBack: () => {count += 1; return true;}});
  h.pressBack(); h.pressBack();
  assert.equal(count, 2);
  assert.deepEqual(h.events, []);
});

test('on the lesson menu back stays in SAGE instead of exiting', () => {
  const h = mount({onBack: () => true});
  h.pressBack();
  assert.deepEqual(h.events, []);
});

test('an open standalone dialog is dismissed before browser history', () => {
  const h = mount({dialog: {close() { h.events.push(['dialog.close']); }}});
  h.pressBack();
  assert.deepEqual(h.events, [['dialog.close']]);
});

test('skills library goes from a lesson hash to catalog and then returns to the simulator', () => {
  const h = mount({pathname:'/lessons.html',hash:'#lesson-42'});
  h.pressBack();
  assert.equal(h.location.hash, '');
  assert.deepEqual(h.events, []);
  h.pressBack();
  assert.deepEqual(h.events, [['assign', './index.html?device=iphone']]);
});

test('real WebView history is only used when no simulator navigation handles back', () => {
  const h = mount({onBack: () => false});
  h.pressBack();
  assert.deepEqual(h.events, [['history.back']]);
});

test('browser-only demo does not register a native listener', () => {
  const h = mount({platform: 'web'});
  assert.equal(h.registered(), false);
});

test('all three entry points load the same native back listener', () => {
  for (const file of ['index.html','android.html','lessons.html']) {
    const html = fs.readFileSync(path.join(root, 'practice-phone', file), 'utf8');
    assert.match(html, /<script src="\.\/native-back\.js\?v=1" defer><\/script>/);
  }
});

test('both practice simulators expose back navigation to the listener', () => {
  const iphone = fs.readFileSync(path.join(root,'practice-phone/phone.js'), 'utf8');
  const android = fs.readFileSync(path.join(root,'practice-phone/android-experience.js'), 'utf8');
  const shell = fs.readFileSync(path.join(root,'practice-phone/android-shell.js'), 'utf8');
  assert.match(iphone, /window\.SagePracticeNativeBack\s*=\s*\(\)\s*=>/);
  assert.match(android, /window\.SagePracticeNativeBack\s*=\s*\(\)\s*=>/);
  assert.match(shell, /back:nativeBack/);
});
