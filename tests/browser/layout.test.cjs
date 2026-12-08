'use strict';

// Browser geometry checks: the things a learner must reach are on screen at
// ordinary phone sizes, nothing overlaps, and nothing scrolls sideways.
// Skips when Chrome or Chromium is not installed (set CHROME_PATH to use one).
const test = require('node:test');
const assert = require('node:assert/strict');
const {serve, launch, findChrome, sleep} = require('./harness.cjs');

const PHONES = [[320, 568], [360, 640], [375, 812], [390, 844], [430, 932]];
const ALL = [...PHONES, [768, 1024], [1440, 900]];
const skip = !findChrome() && 'Chrome is not installed';
let server, origin, browser;

test.before(async () => { if (skip) return; ({server, origin} = await serve()); browser = await launch(); });
test.after(async () => { await browser?.close(); server?.close(); });

async function fresh(page, seed = {}) {
  await page.goto(origin + '/sage-access.js');
  await page.eval('localStorage.clear(); sessionStorage.clear(); localStorage.setItem("practice-phone-lesson-progress-v2:migrated","1");' +
    Object.entries(seed).map(([k, v]) => 'localStorage.setItem(' + JSON.stringify(k) + ',' + JSON.stringify(v) + ');').join(''));
}
const noSideways = 'document.documentElement.scrollWidth <= innerWidth + 1';

// Where is the control for the current step's answer, and is it actually visible?
const ANSWER = `(() => {
  const id = +location.hash.split('-')[1];
  const k = +document.querySelector('#playerCount').textContent.match(/Step (\\d+)/)[1] - 1;
  const s = SageLessonSets.find(l => l.id === id).steps[k];
  const area = document.querySelector('.sg-scene-area');
  const t = SageSceneKit.targetFor(area, s.actions.indexOf(s.answer));
  const el = t ? t.el : area.querySelector('[data-confirm]') || area.querySelector('.sk-hw[data-hw]');
  if (!el) return {missing: true};
  const r = el.getBoundingClientRect();
  let clip = {top: 0, bottom: innerHeight, left: 0, right: innerWidth};
  for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
    const cs = getComputedStyle(p);
    if (/(auto|scroll|hidden)/.test(cs.overflowY + ' ' + cs.overflowX)) {
      const q = p.getBoundingClientRect();
      clip = {top: Math.max(clip.top, q.top), bottom: Math.min(clip.bottom, q.bottom), left: Math.max(clip.left, q.left), right: Math.min(clip.right, q.right)};
    }
  }
  const h = Math.min(r.bottom, clip.bottom) - Math.max(r.top, clip.top), w = Math.min(r.right, clip.right) - Math.max(r.left, clip.left);
  const dock = document.querySelector('.sg-dock').getBoundingClientRect(), box = document.querySelector('.sg-scene-box').getBoundingClientRect();
  return {visible: h >= Math.min(20, r.height * .6) && w >= Math.min(20, r.width * .6), dockOnScreen: dock.bottom <= innerHeight + 1 && dock.top >= 0,
    overlap: box.bottom > dock.top + 1 && box.right > dock.left && box.left < dock.right && getComputedStyle(document.querySelector('.sg-stage')).gridTemplateAreas.includes('"dock"'), label: s.answer};
})()`;
async function openStep(page, id, k) {
  await page.eval('(() => { const l = SageLessonSets.find(x => x.id === ' + id + '); SageLessonProgress.save({id: ' + id + ', title: l.title, step: ' + k + ', total: l.steps.length}); location.hash = "#guide-1"; })()');
  await sleep(15);
  await page.eval('location.hash = "#resume-' + id + '"');
  for (let i = 0; i < 40; i += 1) {
    await sleep(15);
    if (await page.eval('document.querySelector("#playerCount").textContent === "Step ' + (k + 1) + ' of " + SageLessonSets.find(l => l.id === ' + id + ').steps.length && Boolean(document.querySelector(".sk-scene"))')) break;
  }
  await sleep(20);
}
async function sweep(page, filter = () => true) {
  const steps = await page.eval('SageLessonSets.flatMap(l => l.steps.map((s, k) => [l.id, k]))');
  const problems = [];
  for (const [id, k] of steps.filter(filter)) {
    await openStep(page, id, k);
    const a = await page.eval(ANSWER);
    if (a.missing) problems.push(id + '.' + k + ' no control for the answer');
    else {
      if (!a.visible) problems.push(id + '.' + k + ' answer control not visible: ' + a.label);
      if (!a.dockOnScreen) problems.push(id + '.' + k + ' hint/feedback area off screen');
      if (a.overlap) problems.push(id + '.' + k + ' scene overlaps the dock');
    }
    if (!await page.eval(noSideways)) problems.push(id + '.' + k + ' sideways scrolling');
  }
  return problems;
}

for (const [w, h] of [[390, 844], [320, 568]]) {
  test('every lesson step fits a ' + w + '×' + h + ' phone with its answer control visible', {skip, timeout: 240000}, async () => {
    const page = await browser.newPage({width: w, height: h, dpr: 1});
    await fresh(page);
    await page.goto(origin + '/lessons.html#lesson-1');
    await sleep(300);
    assert.deepEqual(await sweep(page), []);
    assert.deepEqual(page.errors, []);
    await page.close();
  });
}

test('a sample of steps fits every other required size, including landscape', {skip, timeout: 240000}, async () => {
  const sample = new Set(['1.1', '8.1', '11.1', '12.2', '17.3', '21.2', '24.1', '26.1', '31.2', '33.1', '41.1', '45.2', '47.3', '50.0', '52.1', '52.2', '55.3', '59.1', '62.1', '67.2', '72.0', '75.0', '85.0', '91.1', '93.1', '94.0']);
  const problems = [];
  for (const [w, h] of [[360, 640], [375, 812], [430, 932], [768, 1024], [1440, 900], [844, 390], [932, 430]]) {
    const page = await browser.newPage({width: w, height: h, dpr: 1, mobile: w < 700 || h < 500});
    await fresh(page);
    await page.goto(origin + '/lessons.html#lesson-1');
    await sleep(300);
    for (const p of await sweep(page, ([id, k]) => sample.has(id + '.' + k))) problems.push(w + '×' + h + ' ' + p);
    await page.close();
  }
  assert.deepEqual(problems, []);
});

test('with larger text, lessons scroll gracefully and the hint/feedback area stays reachable', {skip, timeout: 120000}, async () => {
  const page = await browser.newPage({width: 390, height: 844, dpr: 1});
  await fresh(page, {'practice-phone-access-v1': '{"large":true,"motion":false}'});
  await page.goto(origin + '/lessons.html#lesson-1');
  await sleep(300);
  for (const [id, k] of [[12, 2], [21, 1], [31, 2], [72, 0], [93, 1]]) {
    await openStep(page, id, k);
    const dock = await page.rect('.sg-dock');
    assert.ok(dock.bottom <= 844 + 1, id + '.' + k + ' dock reachable without scrolling the page first');
    assert.ok(await page.eval(noSideways), id + '.' + k + ' sideways');
  }
  await page.close();
});

test('the learning path opens on the next lesson with the navigation in view on every size', {skip, timeout: 160000}, async () => {
  const returning = {'practice-phone-lesson-progress-v2:done:1': '1', 'practice-phone-lesson-progress-v2:active:13': JSON.stringify({id: 13, title: 'Compare Bold Text', step: 1, total: 3, updatedAt: 5})};
  for (const [w, h] of ALL) {
    for (const [label, seed] of [['first visit', {}], ['returning', returning]]) {
      for (const pageName of ['index.html?device=iphone', 'android.html']) {
        const page = await browser.newPage({width: w, height: h, dpr: 1, mobile: w < 700});
        await fresh(page, {...seed, ...(pageName.startsWith('android') ? {'sage-practice-device-v1': 'android'} : {})});
        await page.goto(origin + '/' + pageName + '#learn');
        await sleep(300);
        const r = await page.eval('(() => { const nav = document.querySelector(".sg-nav"); const limit = innerWidth >= 900 ? innerHeight : nav.getBoundingClientRect().top; const n = document.querySelector(".sg-stop.is-here .sg-node"); const b = n && n.getBoundingClientRect(); const items = [...nav.querySelectorAll(".sg-nav-item")].filter(a => a.offsetParent).map(a => { const q = a.getBoundingClientRect(); return q.bottom <= innerHeight + 1 && q.top >= 0; }); return {here: Boolean(n), inView: Boolean(b) && b.top >= 0 && b.bottom <= limit + 1, items}; })()');
        assert.ok(r.here, pageName + ' ' + label + ' highlights a next lesson at ' + w + '×' + h);
        assert.ok(r.inView, pageName + ' ' + label + ' next lesson in view at ' + w + '×' + h);
        assert.ok(r.items.length >= 4 && r.items.every(Boolean), 'navigation visible at ' + w + '×' + h);
        if (label === 'returning' && pageName.startsWith('index')) {
          assert.equal(await page.eval('document.querySelector(".sg-stop.is-here").dataset.key'), 'i13', 'the unfinished lesson is the one emphasised');
        }
        assert.ok(await page.eval(noSideways), 'no sideways scroll ' + w + '×' + h);
        await page.close();
      }
    }
  }
});

test('the completion screen shows its actions without scrolling', {skip, timeout: 120000}, async () => {
  for (const [w, h] of PHONES) {
    const page = await browser.newPage({width: w, height: h, dpr: 1});
    await fresh(page, {'practice-phone-lesson-progress-v2:active:25': JSON.stringify({id: 25, title: 'Mute and unmute a call', step: 1, total: 2, updatedAt: 9})});
    await page.goto(origin + '/lessons.html#resume-25');
    await sleep(300);
    await page.eval('document.querySelector("[data-act=\\"" + SageLessonSets.find(l => l.id === 25).steps[1].actions.indexOf("Unmute") + "\\"]").click()');
    await sleep(100);
    await page.click('#continueBtn');
    await sleep(300);
    const buttons = await page.eval('[...document.querySelectorAll(".sg-complete-actions .sg-btn")].slice(0, 3).map(b => { const r = b.getBoundingClientRect(); return r.bottom <= innerHeight && r.top >= 0; })');
    assert.deepEqual(buttons, [true, true, true], w + '×' + h);
    await page.close();
  }
});

test('hub screens and the real-phone guide never scroll sideways', {skip, timeout: 120000}, async () => {
  const page = await browser.newPage({width: 320, height: 568, dpr: 1});
  await fresh(page);
  for (const route of ['index.html?device=iphone#learn', 'index.html?device=iphone#lessons', 'index.html?device=iphone#explore', 'index.html?device=iphone#topic-3', 'index.html?device=iphone#help/' + encodeURIComponent('my phone won’t ring'), 'index.html?device=iphone#progress', 'index.html?device=iphone#settings', 'lessons.html#guide-22', 'lessons.html#guide-104']) {
    await page.goto(origin + '/' + route);
    await sleep(250);
    assert.ok(await page.eval(noSideways), route);
  }
  assert.deepEqual(page.errors, []);
  await page.close();
});
