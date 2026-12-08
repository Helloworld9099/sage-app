'use strict';

// Captures the main SAGE screens with headless Chrome for review and docs.
// Usage: node scripts/capture-screens.cjs <output-dir> [name-filter]
const path = require('node:path');
const {serve, launch, sleep} = require('../tests/browser/harness.cjs');

const out = path.resolve(process.argv[2] || 'docs/screenshots/after');
const only = process.argv[3] || '';

const done = ids => ids.map(id => ['practice-phone-lesson-progress-v2:done:' + id, '1']);
const at = (id, title, step, total) => ['practice-phone-lesson-progress-v2:active:' + id, JSON.stringify({id, title, step, total, updatedAt: 9})];
const RETURNING = [['sage-ui-v1:welcome', 'seen'], ['practice-phone-lesson-progress-v2:migrated', '1'], ...done([1, 2, 3, 11, 12, 21, 22]), at(13, 'Compare Bold Text', 1, 3)];
const ANDROID = [['sage-practice-device-v1', 'android'], ['sage-ui-v1:welcome', 'seen']];
// Page-side helpers: the control for the current step's answer, or a wrong one.
const control = wrong => '(() => { const id = +location.hash.split("-")[1]; const k = +document.querySelector("#playerCount").textContent.match(/Step (\\d+)/)[1] - 1;' +
  ' const s = SageLessonSets.find(l => l.id === id).steps[k]; const i = ' + (wrong ? 's.actions.findIndex(a => a !== s.answer && document.querySelector("[data-act=\\"" + s.actions.indexOf(a) + "\\"]:not(.sk-alt-btn)"))' : 's.actions.indexOf(s.answer)') +
  '; return document.querySelector("[data-act=\\"" + i + "\\"]:not(.sk-alt-btn)"); })()';
const tapAnswer = {eval: control(false) + '?.click()'};
const tapWrong = {eval: control(true) + '?.click()'};
const cont = {click: '#continueBtn'};

const SHOTS = [
  {name: 'home-first-visit', url: '/index.html?device=iphone#home'},
  {name: 'home-returning', url: '/index.html?device=iphone#home', seed: RETURNING},
  {name: 'problem-search', url: '/index.html?device=iphone#help/' + encodeURIComponent("my phone won't ring"), seed: RETURNING},
  {name: 'topic-path', url: '/index.html?device=iphone#topic-2', seed: RETURNING},
  {name: 'learn-topics', url: '/index.html?device=iphone#lessons', seed: RETURNING},
  {name: 'path-popover', url: '/index.html?device=iphone#learn', seed: RETURNING, steps: [{eval: 'document.querySelector(".sg-stop.is-here .sg-node").click()'}, 'wait:500']},
  {name: 'explore-tab', url: '/index.html?device=iphone#explore', seed: RETURNING},
  {name: 'settings', url: '/index.html?device=iphone#settings', seed: RETURNING},
  {name: 'progress', url: '/index.html?device=iphone#progress', seed: RETURNING},
  {name: 'lesson-slider', url: '/lessons.html#resume-12', seed: [at(12, 'Make text larger and read a message', 2, 4)], steps: [{drag: ['.sk-slider .sk-thumb', 120, 0]}, 'wait:400']},
  {name: 'lesson-brightness', url: '/lessons.html#resume-11', seed: [at(11, 'Dim and restore brightness', 1, 3)], steps: [{drag: ['.sk-cc-slider', 0, 90, .25]}, 'wait:400']},
  {name: 'lesson-gesture-showme', url: '/lessons.html#lesson-1', steps: [tapAnswer, 'wait:300', cont, 'wait:500', {click: '#showMe'}, 'wait:700']},
  {name: 'lesson-gesture-done', url: '/lessons.html#resume-2', seed: [at(2, 'Wake and unlock', 1, 2)], steps: [{swipe: ['.sk-surface', .5, .97, .5, .45]}, 'wait:400']},
  {name: 'lesson-drag', url: '/lessons.html#resume-8', seed: [at(8, 'Make a Daily folder', 1, 3)], steps: [{dragTo: ['.is-src .sk-tile', '[data-drop] .sk-tile']}, 'wait:500']},
  {name: 'lesson-messaging', url: '/lessons.html#resume-31', seed: [at(31, 'Start a text to the correct Sam', 2, 3)], steps: [{type: ['[data-entry]', 'See you at the library']}, tapAnswer, 'wait:500']},
  {name: 'lesson-incorrect', url: '/lessons.html#lesson-12', steps: [tapWrong, 'wait:400']},
  {name: 'lesson-correct', url: '/lessons.html#resume-13', seed: [at(13, 'Compare Bold Text', 1, 3)], steps: [tapAnswer, 'wait:500']},
  {name: 'lesson-choice', url: '/lessons.html#lesson-72'},
  {name: 'lesson-complete', url: '/lessons.html#resume-25', seed: [at(25, 'Mute and unmute a call', 1, 2)], steps: [tapAnswer, 'wait:300', cont, 'wait:2600']},
  {name: 'real-phone-guide', url: '/lessons.html#guide-22'},
  {name: 'real-phone-guide-one-step', url: '/lessons.html#guide-12', steps: [{click: '[data-guide="one"]'}, 'wait:200', {click: '[data-guide="next"]'}, 'wait:200']},
  {name: 'iphone-sim-lesson', url: '/index.html?practice=share-contact', steps: ['wait:800']},
  {name: 'iphone-free-explore', url: '/index.html?device=iphone#explore', seed: [['sage-ui-v1:welcome', 'seen']], steps: [{click: '[data-lesson="explore"]'}, 'wait:900']},
  {name: 'android-home', url: '/android.html#home', seed: ANDROID},
  {name: 'android-lesson', url: '/android.html#start-flashlight', seed: ANDROID, steps: ['wait:1000']},
  {name: 'small-320-home', url: '/index.html?device=iphone#home', size: [320, 568]},
  {name: 'small-320-lesson', url: '/lessons.html#resume-12', size: [320, 568], seed: [at(12, 'Make text larger and read a message', 2, 4)]},
  {name: 'large-text-lesson', url: '/lessons.html#lesson-21', seed: [['practice-phone-access-v1', '{"large":true,"motion":false}']]},
  {name: 'landscape-lesson', url: '/lessons.html#resume-11', size: [844, 390], seed: [at(11, 'Dim and restore brightness', 1, 3)]},
  {name: 'tablet-lesson', url: '/lessons.html#lesson-41', size: [768, 1024], mobile: false},
  {name: 'desktop-home', url: '/index.html?device=iphone#home', seed: RETURNING, size: [1440, 900], mobile: false},
  {name: 'desktop-lesson', url: '/lessons.html#resume-11', size: [1440, 900], mobile: false, seed: [at(11, 'Dim and restore brightness', 1, 3)]}
];

async function run(page, step) {
  if (typeof step === 'string' && step.startsWith('wait:')) return sleep(Number(step.slice(5)));
  if (step.eval) return page.eval(step.eval);
  if (step.click) return page.click(step.click);
  if (step.type) { await page.eval('document.querySelector(' + JSON.stringify(step.type[0]) + ').focus()'); return page.type(step.type[1]); }
  if (step.drag) {
    const [sel, dx, dy, fy = .5] = step.drag, r = await page.rect(sel);
    const x = r.x + r.w / 2, y = r.y + r.h * fy;
    return page.drag(x, y, x + dx, y + dy);
  }
  if (step.swipe) {
    const [sel, x1, y1, x2, y2] = step.swipe, r = await page.rect(sel);
    return page.drag(r.x + r.w * x1, r.y + r.h * y1, r.x + r.w * x2, r.y + r.h * y2);
  }
  if (step.dragTo) {
    const a = await page.rect(step.dragTo[0]), b = await page.rect(step.dragTo[1]);
    return page.drag(a.x + a.w / 2, a.y + a.h / 2, b.x + b.w / 2, b.y + b.h / 2, {steps: 16});
  }
  return null;
}

(async () => {
  const {server, origin} = await serve();
  const browser = await launch();
  if (!browser) { console.error('Chrome not found. Set CHROME_PATH.'); process.exit(1); }
  try {
    for (const shot of SHOTS) {
      if (only && !shot.name.includes(only)) continue;
      const [w, h] = shot.size || [390, 844];
      const page = await browser.newPage({width: w, height: h, mobile: shot.mobile !== false, dpr: 2});
      await page.goto(origin + '/sage-access.js');
      await page.eval('localStorage.clear(); sessionStorage.clear(); localStorage.setItem("practice-phone-lesson-progress-v2:migrated","1");' + (shot.seed || []).map(([k, v]) => 'localStorage.setItem(' + JSON.stringify(k) + ',' + JSON.stringify(v) + ');').join(''));
      await page.goto(origin + shot.url);
      await sleep(900);
      for (const step of shot.steps || []) { await run(page, step); await sleep(120); }
      if (!shot.keepFocus) await page.eval('document.activeElement?.blur?.()');
      await page.screenshot(path.join(out, shot.name + '.jpg'));
      if (page.errors.length) console.warn(shot.name, 'page errors:', page.errors);
      console.log('captured', shot.name);
      await page.close();
    }
  } finally {
    await browser.close();
    server.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
