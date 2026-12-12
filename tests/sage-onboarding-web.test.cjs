'use strict';

// Onboarding foundations: who meets Sage, how the phone is recognised, how
// answers become a personal plan, and how progress merges without loss.
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..', 'practice-phone');

function memoryStore(seed = {}) {
  const m = new Map(Object.entries(seed));
  return {
    get length() { return m.size; },
    key: i => [...m.keys()][i] ?? null,
    getItem: k => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => { m.set(k, String(v)); },
    removeItem: k => { m.delete(k); },
    clear: () => m.clear(),
    dump: () => Object.fromEntries(m)
  };
}
function load(seed) {
  const store = memoryStore(seed);
  globalThis.localStorage = store;
  for (const f of ['sage-profile.js']) delete require.cache[path.join(ROOT, f)];
  const Profile = require(path.join(ROOT, 'sage-profile.js'));
  return {store, Profile};
}
function catalog() {
  globalThis.window = globalThis;
  for (const f of ['lessons-01-20.js', 'lessons-21-40.js', 'lessons-41-60.js', 'lessons-61-80.js', 'lessons-81-100.js', 'simulator-lessons.js']) require(path.join(ROOT, f));
  const C = require(path.join(ROOT, 'sage-catalog.js'));
  const iphone = C.iphoneCatalog(globalThis.SageLessonSets, globalThis.SageSimulatorLessons.rounds);
  const androidWindow = {};
  const androidSrc = fs.readFileSync(path.join(ROOT, 'android-experience.js'), 'utf8');
  vm.runInNewContext(androidSrc, {window: androidWindow, document: {getElementById: () => null}});
  return {C, iphone, android: C.androidCatalog(androidWindow.SageAndroidLessonCatalog)};
}

test('a brand-new learner meets Sage; an existing learner never does', () => {
  let {Profile} = load();
  assert.equal(Profile.needsOnboarding({search: ''}), true);
  ({Profile} = load({'practice-phone-lesson-progress-v2:done:4': '1'}));
  assert.equal(Profile.needsOnboarding({search: ''}), false);
  assert.equal(Profile.onboarding().status, 'skipped', 'remembered so the check is not repeated');
  ({Profile} = load({'sage-android-progress-v1:timer': 'guided'}));
  assert.equal(Profile.needsOnboarding({search: ''}), false);
  ({Profile} = load({'practice-phone-skills-complete-v1': '[3,7]'}));
  assert.equal(Profile.needsOnboarding({search: ''}), false);
  ({Profile} = load({'practice-phone-active-skill-v1': '{"id":3}'}));
  assert.equal(Profile.needsOnboarding({search: ''}), false);
  // A launch link into a lesson is never interrupted, but the introduction waits for next time.
  ({Profile} = load());
  assert.equal(Profile.needsOnboarding({search: '?practice=share-contact'}), false);
  assert.equal(Profile.onboarding().status, 'new');
});

test('closing SAGE halfway resumes the introduction where it stopped', () => {
  const {Profile, store} = load();
  Profile.saveOnboarding({status: 'active', step: 'interest'});
  Profile.saveProfile({device: 'android', deviceSource: 'chosen', comfort: 'apps'});
  // Even if lessons were saved meanwhile, an introduction in progress resumes.
  store.setItem('practice-phone-lesson-progress-v2:done:1', '1');
  assert.equal(Profile.needsOnboarding({search: ''}), true);
  assert.equal(Profile.onboarding().step, 'interest');
  assert.deepEqual({d: Profile.profile().device, c: Profile.profile().comfort}, {d: 'android', c: 'apps'});
  Profile.saveOnboarding({status: 'done', completedAt: 5});
  assert.equal(Profile.needsOnboarding({search: ''}), false);
});

test('stored answers are validated: unknown values are dropped, never trusted', () => {
  const {Profile} = load({'sage-profile-v1': JSON.stringify({device: 'nokia', comfort: '<script>', interest: 'photos', warmup: {id: 'hack', doneAt: -1}, name: 'Ann'})});
  const p = Profile.profile();
  assert.equal(p.device, null);
  assert.equal(p.comfort, null);
  assert.equal(p.interest, 'photos');
  assert.equal(p.warmup, null);
  assert.equal('name' in p, false, 'no personal fields are kept');
});

test('the phone is recognised where reliable, and tablets are asked', () => {
  const {Profile} = load();
  const d = env => Profile.detectDevice({platform: 'web', screen: {width: 390, height: 844}, maxTouchPoints: 5, ...env});
  assert.deepEqual(d({ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)'}), {device: 'iphone', tablet: false, confident: true});
  assert.deepEqual(d({ua: 'Mozilla/5.0 (Linux; Android 15; Pixel 9) Mobile Safari'}), {device: 'android', tablet: false, confident: true});
  assert.equal(d({ua: 'Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X)'}).confident, false);
  assert.equal(d({ua: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari', maxTouchPoints: 5}).confident, false, 'iPadOS reports a Mac');
  assert.equal(d({ua: 'Mozilla/5.0 (Linux; Android 15; SM-X710) Safari'}).confident, false, 'Android tablet');
  assert.equal(d({ua: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', maxTouchPoints: 0}).device, null, 'a computer is asked');
  assert.deepEqual(d({platform: 'android', ua: 'x', screen: {width: 412, height: 915}}), {device: 'android', tablet: false, confident: true});
  assert.equal(d({platform: 'ios', ua: 'x', screen: {width: 820, height: 1180}}).confident, false);
});

