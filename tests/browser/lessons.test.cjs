'use strict';

// Functional browser checks: learners really drag, toggle, swipe, type and
// hold; mistakes are gentle; progress, resume and guides keep working.
const test = require('node:test');
const assert = require('node:assert/strict');
const {serve, launch, findChrome, sleep} = require('./harness.cjs');

const skip = !findChrome() && 'Chrome is not installed';
let server, origin, browser;
test.before(async () => { if (skip) return; ({server, origin} = await serve()); browser = await launch(); });
test.after(async () => { await browser?.close(); server?.close(); });

async function open(url, seed = {}, opts = {}) {
  const page = await browser.newPage({width: 390, height: 844, dpr: 1, ...opts});
  await page.goto(origin + '/sage-access.js');
  await page.eval('localStorage.clear(); sessionStorage.clear(); localStorage.setItem("practice-phone-lesson-progress-v2:migrated","1");' +
    Object.entries(seed).map(([k, v]) => 'localStorage.setItem(' + JSON.stringify(k) + ',' + JSON.stringify(v) + ');').join(''));
  await page.goto(origin + url);
  await sleep(350);
  return page;
}
const at = (id, step, total, title = 'Lesson') => ({['practice-phone-lesson-progress-v2:active:' + id]: JSON.stringify({id, title, step, total, updatedAt: 9})});
const actIndex = (id, k, text) => 'SageLessonSets.find(l => l.id === ' + id + ').steps[' + k + '].actions.indexOf(' + JSON.stringify(text) + ')';
const sel = (id, k, text) => '[data-act="" + ' + actIndex(id, k, text) + ' + ""]';
const tap = (page, id, k, text) => page.eval('document.querySelector("[data-act=\\"" + ' + actIndex(id, k, text) + ' + "\\"]:not(.sk-alt-btn)").click()');
const ok = page => page.eval('Boolean(document.querySelector(".sg-dock.is-ok"))');
const message = page => page.eval('document.querySelector("#dockMsg")?.hidden ? "" : document.querySelector("#dockMsg")?.textContent || ""');
async function center(page, selector) { const r = await page.rect(selector); assert.ok(r, 'element ' + selector); return [r.x + r.w / 2, r.y + r.h / 2, r]; }
void sel;

test('a real slider changes the sample text and completes the step', {skip}, async () => {
  const page = await open('/lessons.html#resume-12', at(12, 2, 4));
  const before = await page.eval('parseFloat(getComputedStyle(document.querySelector(".sk-sample")).fontSize)');
  const [x, y] = await center(page, '.sk-slider .sk-thumb');
  await page.drag(x, y, x + 120, y);
  assert.ok(await ok(page), 'success');
  const after = await page.eval('parseFloat(getComputedStyle(document.querySelector(".sk-sample")).fontSize)');
  assert.ok(after > before + 2, 'sample text grew from ' + before + ' to ' + after);
  await page.click('#continueBtn');
  await sleep(150);
  assert.equal(await page.eval('JSON.parse(localStorage.getItem("practice-phone-lesson-progress-v2:active:12")).step'), 3);
  await page.close();
});

test('dragging the slider the wrong way is gentle and never counts as done', {skip}, async () => {
  const page = await open('/lessons.html#resume-20', at(20, 1, 2));
  const [x, y] = await center(page, '.sk-slider .sk-thumb');
  await page.drag(x, y, x - 60, y);
  assert.equal(await ok(page), false);
  assert.match(await message(page), /other way/i);
  await page.close();
});

test('a switch really flips, and a wrong tap gives a gentle retry without a dialog', {skip}, async () => {
  const page = await open('/lessons.html#resume-13', at(13, 1, 3));
  await tap(page, 13, 1, 'Open Larger Text');
  assert.equal(await ok(page), false);
  assert.match(await message(page), /Not quite/);
  assert.equal(await page.eval('document.querySelectorAll("dialog[open], .sg-feedback:not([hidden])").length'), 0, 'no blocking panel');
  await tap(page, 13, 1, 'Turn on Bold Text');
  assert.ok(await ok(page));
  assert.equal(await page.eval('document.querySelector("[aria-label=\\"Bold Text\\"]").getAttribute("aria-checked")'), 'true');
  assert.equal(await page.eval('getComputedStyle(document.querySelector(".sk-sample")).fontWeight'), '700');
  await page.close();
});

test('hints grow with repeated mistakes, and Show me highlights without doing it for you', {skip}, async () => {
  const page = await open('/lessons.html#lesson-12');
  await tap(page, 12, 0, 'Motion');
  assert.equal(await page.eval('document.querySelector("#sceneHint").hidden'), true);
  await tap(page, 12, 0, 'VoiceOver');
  assert.equal(await page.eval('document.querySelector("#sceneHint").hidden'), false, 'hint opens after two misses');
  await page.click('#showMe');
  assert.ok(await page.eval('Boolean(document.querySelector(".sk-target")) && Boolean(document.querySelector(".sk-finger"))'));
  assert.equal(await ok(page), false, 'Show me does not complete the step');
  assert.equal(await page.eval('JSON.parse(localStorage.getItem("practice-phone-lesson-progress-v2:active:12")).step'), 0);
  await page.close();
});

test('Show me respects reduced motion', {skip}, async () => {
  const page = await open('/lessons.html#resume-1', at(1, 1, 2), {reducedMotion: true});
  await page.click('#showMe');
  assert.equal(await page.eval('getComputedStyle(document.querySelector(".sk-finger")).animationName'), 'none');
  await page.close();
});

test('a real swipe from the bottom edge goes Home; a swipe elsewhere only explains', {skip}, async () => {
  const page = await open('/lessons.html#resume-1', at(1, 1, 2));
  const [, , r] = await center(page, '.sk-surface');
  await page.drag(r.x + r.w / 2, r.y + r.h * .5, r.x + r.w / 2, r.y + r.h * .2);
  assert.equal(await ok(page), false);
  assert.match(await message(page), /swipe up from the middle/i);
  const [, , r2] = await center(page, '.sk-surface'); // the message can shift the layout
  await page.drag(r2.x + r2.w / 2, r2.y + r2.h * .97, r2.x + r2.w / 2, r2.y + r2.h * .45);
  assert.ok(await ok(page));
  await page.close();
});

test('dragging Notes onto Calendar makes the folder', {skip}, async () => {
  const page = await open('/lessons.html#resume-8', at(8, 1, 3));
  const [x1, y1] = await center(page, '.is-src .sk-tile');
  const [x2, y2] = await center(page, '[data-drop] .sk-tile');
  await page.drag(x1, y1, x2, y2, {steps: 16});
  assert.ok(await ok(page));
  assert.ok(await page.eval('Boolean(document.querySelector(".sk-app.is-folder"))'));
  await page.close();
});

test('typing is checked like before, and the sent message appears', {skip}, async () => {
  const page = await open('/lessons.html#resume-31', at(31, 2, 3));
  await page.eval('document.querySelector("[data-entry]").focus()');
  await page.type('See you later');
  await tap(page, 31, 2, 'Send');
  assert.equal(await ok(page), false);
  assert.match(await message(page), /Check the typing/);
  await page.eval('const i = document.querySelector("[data-entry]"); i.value = ""; i.focus()');
  await page.type('see you at the LIBRARY');
  await tap(page, 31, 2, 'Send');
  assert.ok(await ok(page), 'case and spacing are forgiven, as before');
  assert.equal(await page.eval('document.querySelector(".sk-bubble.is-me").textContent'), 'see you at the LIBRARY');
  await page.close();
});

test('a time picker sets the alarm; a wrong time counts as a miss', {skip}, async () => {
  const page = await open('/lessons.html#resume-52', at(52, 1, 4));
  const pick = (col, val) => page.eval('document.querySelector(".sk-wheel-opt[data-col=\\"' + col + '\\"][data-val=\\"' + val + '\\"]").click()');
  await pick(0, '7'); await pick(1, '00'); await pick(2, 'PM');
  await page.click('[data-confirm]');
  assert.equal(await ok(page), false);
  assert.match(await message(page), /Not quite/);
  await pick(2, 'AM');
  await page.click('[data-confirm]');
  assert.ok(await ok(page));
  await page.close();
});

test('touch and hold opens message actions; a quick tap explains', {skip}, async () => {
  const page = await open('/lessons.html#resume-33', at(33, 1, 4));
  const bubble = '[data-hold="' + await page.eval(actIndex(33, 1, 'Hold Maya’s tape question')) + '"]';
  let [x, y] = await center(page, bubble);
  await page.tap(x, y);
  assert.match(await message(page), /Touch and hold/);
  [x, y] = await center(page, bubble);
  await page.send('Input.dispatchMouseEvent', {type: 'mousePressed', x, y, button: 'left', clickCount: 1, buttons: 1});
  await sleep(650);
  await page.send('Input.dispatchMouseEvent', {type: 'mouseReleased', x, y, button: 'left', clickCount: 1});
  await sleep(100);
  assert.ok(await ok(page));
  await page.close();
});

test('scam decisions stay multiple choice beside a realistic message', {skip}, async () => {
  const page = await open('/lessons.html#lesson-72');
  assert.ok(await page.eval('Boolean(document.querySelector(".sk-sit.is-sms")) && document.querySelectorAll(".sk-option").length === 3'));
  await tap(page, 72, 0, 'Send Money Now');
  assert.equal(await ok(page), false);
  await tap(page, 72, 0, 'Pause Without Sending Money');
  assert.ok(await ok(page));
  await page.close();
});

test('every gesture has a plain-button alternative that works with a keyboard', {skip}, async () => {
  const page = await open('/lessons.html#resume-11', at(11, 1, 3));
  await page.eval('document.querySelector(".sk-alt summary").click()');
  await page.eval('document.querySelector(".sk-alt-btn[data-act=\\"" + ' + actIndex(11, 1, 'Drag sun slider down') + ' + "\\"]").focus()');
  await page.key('Enter');
  await sleep(100);
  assert.ok(await ok(page));
  await page.close();
});

test('resume returns to the saved step after a reload; finishing keeps the original records', {skip}, async () => {
  const page = await open('/lessons.html#lesson-25');
  await tap(page, 25, 0, 'Mute');
  await page.click('#continueBtn');
  await page.goto(origin + '/lessons.html#resume-25');
  await sleep(300);
  assert.match(await page.eval('document.querySelector("#playerCount").textContent'), /Step 2 of 2/);
  await tap(page, 25, 1, 'Unmute');
  await page.click('#continueBtn');
  await sleep(200);
  const stored = await page.eval('({done: localStorage.getItem("practice-phone-lesson-progress-v2:done:25"), list: JSON.parse(localStorage.getItem("practice-phone-skills-complete-v1")), active: localStorage.getItem("practice-phone-lesson-progress-v2:active:25"), history: JSON.parse(localStorage.getItem("sage-progress-history-v1"))[0]})');
  assert.equal(stored.done, '1');
  assert.ok(stored.list.includes(25));
  assert.equal(stored.active, null);
  assert.equal(stored.history.id, 25);
  assert.match(await page.eval('document.querySelector("#sgCompleteTitle").textContent'), /You did it/);
  assert.match(await page.eval('document.querySelector(".sg-complete-badge").textContent'), /Guided practice/);
  assert.doesNotMatch(await page.eval('document.querySelector(".sg-complete").textContent'), /verified|checked your phone/i);
  await page.close();
});

test('an older single checkpoint is still the lesson waiting on the path', {skip}, async () => {
  const page = await open('/index.html?device=iphone#learn', {'practice-phone-active-skill-v1': JSON.stringify({id: 40, title: 'Find and finish a lost email draft', step: 2, total: 4}), 'practice-phone-lesson-progress-v2:migrated': ''});
  await page.eval('localStorage.removeItem("practice-phone-lesson-progress-v2:migrated"); location.reload()');
  await sleep(400);
  assert.match(await page.eval('document.querySelector(".sg-stop.is-here .sg-node")?.getAttribute("aria-label") || ""'), /lost email draft.*In progress/);
  await page.eval('document.querySelector(".sg-stop.is-here .sg-node").click()');
  await sleep(100);
  assert.match(await page.eval('document.querySelector(".sg-pop .sg-pop-go").getAttribute("href")'), /resume-40/);
  await page.close();
});

test('the real-phone guide uses real-world steps and remembers one-step mode', {skip}, async () => {
  const page = await open('/lessons.html#guide-22');
  const text = await page.eval('document.querySelector(".sg-guide").textContent');
  assert.match(text, /Open the Phone app/);
  assert.doesNotMatch(text, /Ivy Chen/);
  await page.click('[data-guide="one"]');
  await page.click('[data-guide="next"]');
  await page.goto(origin + '/lessons.html#guide-22');
  await sleep(300);
  assert.match(await page.eval('document.querySelector(".sg-one-count").textContent'), /Step 2 of 4/);
  await page.close();
});

test('Read aloud is offered only where speech is available', {skip}, async () => {
  const page = await open('/lessons.html#lesson-1');
  const has = await page.eval('"speechSynthesis" in window && typeof SpeechSynthesisUtterance === "function"');
  assert.equal(await page.eval('Boolean(document.querySelector(".sg-speak"))'), has);
  await page.close();
});

test('problem search highlights a strong match and keeps device-specific results', {skip}, async () => {
  const page = await open('/index.html?device=iphone#help/' + encodeURIComponent('my text is too small'));
  assert.ok(await page.eval('Boolean(document.querySelector(".sg-best .sg-result-best"))'));
  const android = await open('/android.html#help/' + encodeURIComponent('send a photo'), {'sage-practice-device-v1': 'android'});
  assert.match(await android.eval('document.querySelector("#sgHelpResults").textContent'), /Send a photo/);
  await page.close(); await android.close();
});

test('the Android hub, guide and a lesson work with the shared screens', {skip}, async () => {
  const guide = await open('/android.html#guide-timer', {'sage-practice-device-v1': 'android'});
  assert.match(await guide.eval('document.querySelector(".sg-guide").textContent'), /Open Clock and tap Timer/);
  await guide.close();
  const page = await open('/android.html#start-timer', {'sage-practice-device-v1': 'android'});
  await sleep(600);
  assert.equal(await page.eval('document.querySelector("#androidWorkbench").hidden'), false);
  assert.deepEqual(page.errors, []);
  await page.close();
});

test('choosing Android in Settings opens the Android practice phone', {skip}, async () => {
  const page = await open('/index.html?device=iphone#settings');
  await page.eval('document.querySelector("[data-device-choice-open]").click()');
  await sleep(150);
  await page.eval('document.querySelector("input[value=android]").click(); document.querySelector("#deviceChoiceDialog form").requestSubmit()');
  await sleep(700);
  assert.match(await page.eval('location.pathname'), /android\.html/);
  await page.close();
});

test('all added Android lessons open and complete both rounds without changing iPhone progress', {skip}, async () => {
  const page = await open('/android.html#start-skill-12', {
    'sage-practice-device-v1': 'android',
    'sage-android-progress-v1:timer': 'completed',
    'practice-phone-lesson-progress-v2:complete:12': 'keep'
  }, {width:320,height:640,reducedMotion:true});
  const out = await page.eval(`(() => {
    const get = id => document.getElementById(id);
    const list = window.SageAndroidLessonCatalog.filter(l=>l.choices);
    const visible = () => !get('androidDrill').hidden && !get('androidWorkbench').hidden;
    let touched = 0;
    for (const l of list) {
      window.SageAndroidExperience.open(l.id);
      if (!visible() || !get('androidDevice').hidden) throw Error('missing focused drill: '+l.id);
      for (let round=0;round<2;round++) {
        const opts = ()=>[...get('androidDrillActions').querySelectorAll('button')];
        opts().find(b=>b.textContent===l.choices[0][1]).click();
        if (!get('androidFeedback').textContent.startsWith('Not quite')) throw Error('wrong answer accepted: '+l.id);
        for (const step of l.choices) {
          const b = opts().find(x=>x.textContent===step[0]);
          if (!b) throw Error('step not reachable: '+l.id);
          b.click();touched++;
        }
        if (!round) {
          if (get('androidNext').hidden) throw Error('no independent round: '+l.id);
          get('androidNext').click();
        }
      }
      if (get('androidComplete').hidden || localStorage.getItem('sage-android-progress-v1:'+l.id)!=='completed') throw Error('not completed: '+l.id);
      get('androidReturn').click();
    }
    return {count:list.length,touched,legacy:localStorage.getItem('sage-android-progress-v1:timer'),iphone:localStorage.getItem('practice-phone-lesson-progress-v2:complete:12'),wide:document.documentElement.scrollWidth>innerWidth};
  })()`);
  assert.equal(out.count, 96);
  assert.ok(out.touched >= out.count*4);
  assert.equal(out.legacy, 'completed');
  assert.equal(out.iphone, 'keep');
  assert.equal(out.wide, false);
  assert.deepEqual(page.errors, []);
  await page.close();
});

test('Android drills resume the exact step and real-phone guide keeps the Android route', {skip}, async () => {
  const page = await open('/android.html#start-skill-12', {'sage-practice-device-v1':'android'});
  await page.eval(`[...document.querySelectorAll('#androidDrillActions button')].find(b=>b.textContent.includes('Font size')&&b.textContent.startsWith('Open')).click()`);
  assert.match(await page.eval('document.querySelector("#androidDrillHeading").textContent'), /Step 2 of 3/);
  await page.goto(origin+'/android.html#start-skill-12');
  assert.match(await page.eval('document.querySelector("#androidDrillHeading").textContent'), /Step 2 of 3/);
  await page.goto(origin+'/android.html#guide-skill-12');
  assert.match(await page.eval('document.querySelector("#sgGuideTitle").textContent'), /Make text larger/);
  assert.equal(await page.eval('document.querySelectorAll(".sg-steps .sg-step").length'),3);
  await page.eval('document.querySelector("a[href=\\"#start-skill-12\\"]").click()');
  await sleep(100);
  assert.match(await page.eval('document.querySelector("#androidDrillHeading").textContent'), /Step 2 of 3/);
  assert.deepEqual(page.errors, []);
  await page.close();
});
