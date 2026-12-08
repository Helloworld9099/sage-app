'use strict';

// V3 regression checks: the learning path is home, every lesson stays one tap
// away, Sage reacts to what the learner does, and motion always has a static
// alternative. Skips when Chrome or Chromium is not installed.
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

test('the path is home: every lesson is a labelled node, with no locks', {skip}, async () => {
  for (const hash of ['', '#home', '#learn']) {
    const page = await open('/index.html?device=iphone' + hash);
    const info = await page.eval('({view: document.querySelector("#sgView").dataset.view, nodes: document.querySelectorAll(".sg-node").length, lessons: SageCatalog.iphoneCatalog(SageLessonSets, SageSimulatorLessons.rounds).length + SageCatalog.introDocs().length, unlabeled: [...document.querySelectorAll(".sg-node")].filter(n => !n.getAttribute("aria-label")).length, locked: document.querySelectorAll("[aria-disabled=true], .is-locked").length, units: document.querySelectorAll(".sg-unit").length})');
    assert.equal(info.view, 'learn', 'opens on the path for "' + hash + '"');
    assert.equal(info.nodes, info.lessons, 'one node per lesson');
    assert.equal(info.unlabeled, 0);
    assert.equal(info.locked, 0, 'nothing is locked');
    assert.equal(info.units, 11);
    assert.deepEqual(page.errors, []);
    await page.close();
  }
});

test('the navigation has four short labels and Settings in the header', {skip}, async () => {
  const page = await open('/index.html?device=iphone#learn');
  const labels = await page.eval('[...document.querySelectorAll(".sg-nav li .sg-nav-item")].map(a => a.textContent.trim())');
  assert.deepEqual(labels, ['Learn', 'Help', 'Practice', 'Progress']);
  assert.ok(await page.eval('Boolean(document.querySelector(".sg-top a[href=\\"#settings\\"][aria-label=\\"Settings\\"]"))'));
  await page.close();
});

test('tapping a node reveals just its title and how to begin; Escape returns focus', {skip}, async () => {
  const page = await open('/index.html?device=iphone#topic-2', {'practice-phone-lesson-progress-v2:done:11': '1'});
  await page.eval('document.querySelector(".sg-stop[data-key=\\"i12\\"] .sg-node").click()');
  await sleep(120);
  const pop = await page.eval('(() => { const p = document.querySelector(".sg-pop"); const r = p.getBoundingClientRect(); return {title: p.querySelector("h3").textContent, go: p.querySelector(".sg-pop-go").getAttribute("href"), text: p.textContent, inside: r.left >= 0 && r.right <= innerWidth}; })()');
  assert.match(pop.title, /Make text larger/);
  assert.match(pop.go, /lessons\.html#lesson-12$/);
  assert.ok(pop.inside, 'the popover stays on screen');
  assert.ok(pop.text.length < 80, 'no description, just the title and the action: ' + pop.text);
  await page.key('Escape');
  await sleep(200);
  assert.equal(await page.eval('document.querySelector(".sg-pop")'), null);
  assert.equal(await page.eval('document.activeElement.dataset.node'), 'i12');
  // A finished lesson offers practice again and the real-phone steps.
  await page.eval('document.querySelector(".sg-stop[data-key=\\"i11\\"] .sg-node").click()');
  await sleep(120);
  assert.match(await page.eval('document.querySelector(".sg-pop").textContent'), /Practice again.*On my phone/);
  await page.close();
});

test('the lesson list is a plain alternative to the path', {skip}, async () => {
  const page = await open('/index.html?device=iphone#lessons');
  const n = await page.eval('document.querySelectorAll("#sgListResults .sg-row").length');
  assert.equal(n, await page.eval('SageCatalog.iphoneCatalog(SageLessonSets, SageSimulatorLessons.rounds).length + SageCatalog.introDocs().length'));
  await page.close();
});

test('a lesson finished since the last visit turns gold on the path, once', {skip}, async () => {
  const page = await open('/index.html?device=iphone#learn', {'sage-ui-v1:seen-done:iphone': '[]', 'practice-phone-lesson-progress-v2:done:1': '1'});
  assert.equal(await page.eval('document.querySelector(".sg-stop[data-key=\\"i1\\"] .sg-node").classList.contains("is-fresh")'), true);
  assert.deepEqual(await page.eval('JSON.parse(localStorage.getItem("sage-ui-v1:seen-done:iphone"))'), ['i1']);
  await page.eval('location.reload()');
  await sleep(500);
  assert.equal(await page.eval('Boolean(document.querySelector(".is-fresh"))'), false, 'the celebration plays only once');
  await page.close();
});

test('Sage reacts: welcome on a new lesson, celebrate on success, encourage after a miss', {skip}, async () => {
  const page = await open('/lessons.html#lesson-13');
  const mood = () => page.eval('document.querySelector(".sg-coach-mascot .sg-m").dataset.mood');
  assert.equal(await mood(), 'welcome');
  const s = 'SageLessonSets.find(l => l.id === 13).steps[0]';
  await page.eval('document.querySelector("[data-act=\\"" + ' + s + '.actions.findIndex(a => a !== ' + s + '.answer && document.querySelector("[data-act=\\"" + ' + s + '.actions.indexOf(a) + "\\"]:not(.sk-alt-btn)")) + "\\"]:not(.sk-alt-btn)").click()');
  assert.equal(await mood(), 'encourage');
  await page.eval('document.querySelector("[data-act=\\"" + ' + s + '.actions.indexOf(' + s + '.answer) + "\\"]:not(.sk-alt-btn)").click()');
  assert.equal(await mood(), 'celebrate');
  assert.match(await page.eval('document.querySelector(".sg-dock-ok h2").textContent'), /!/);
  await page.close();
});

test('every mood is a distinct pose, and reduced motion stops all character movement', {skip}, async () => {
  const page = await open('/lessons.html#lesson-1', {}, {reducedMotion: true});
  const poses = await page.eval('SageMascot.MOODS.map(m => { const d = document.createElement("div"); d.innerHTML = SageMascot.svg({mood: m, size: 80}); document.body.append(d); const svg = d.firstChild; const arms = [...svg.querySelectorAll(".m-arm")].map(a => getComputedStyle(a).transform).join("|"); const shown = [...svg.querySelectorAll(".m-eyes-happy,.m-open,.m-o,.m-phone,.m-sparkles,.m-think,.m-waves,.m-finger")].map(e => getComputedStyle(e).display).join(""); const anim = [...svg.querySelectorAll("*")].some(e => getComputedStyle(e).animationName !== "none"); d.remove(); return arms + shown + "|" + anim; })');
  assert.equal(new Set(poses.map(p => p.replace(/\|(true|false)$/, ''))).size, poses.length, 'each mood looks different');
  assert.ok(poses.every(p => p.endsWith('|false')), 'no animation with reduced motion');
  await page.close();
});

test('completion: a short celebration, the unit filling up, and Continue first', {skip}, async () => {
  const page = await open('/lessons.html#resume-25', {'practice-phone-lesson-progress-v2:active:25': JSON.stringify({id: 25, title: 'Mute and unmute a call', step: 1, total: 2, updatedAt: 9})});
  await page.eval('document.querySelector("[data-act=\\"" + SageLessonSets.find(l => l.id === 25).steps[1].actions.indexOf("Unmute") + "\\"]").click()');
  await sleep(150);
  await page.click('#continueBtn');
  await sleep(900);
  const c = await page.eval('({first: document.querySelector(".sg-complete-actions .sg-btn").textContent.trim(), cel: Boolean(document.querySelector(".sg-cel")), unit: document.querySelector(".sg-complete-unit")?.textContent || "", real: document.querySelector(".sg-complete-actions").textContent, honest: document.querySelector(".sg-complete-honest").textContent})');
  assert.equal(c.first, 'Continue');
  assert.ok(c.cel, 'a celebration plays');
  assert.match(c.unit, /Calls and contacts/);
  assert.match(c.real, /Try it on my phone/);
  assert.match(c.honest, /real phone hasn’t changed/);
  await page.close();
});

test('motion helpers do nothing with reduced motion, so nothing waits on animation', {skip}, async () => {
  const page = await open('/index.html?device=iphone#learn', {'practice-phone-access-v1': '{"large":false,"motion":true}'});
  const r = await page.eval('(() => { let went = false; SageMotion.launch(document.querySelector(".sg-node"), "#000", () => { went = true; }); SageMotion.burst(document.querySelector(".sg-node"), "big"); return {went, pieces: document.querySelectorAll(".sg-fx-piece,.sg-fx-ring,.sg-fx-launch").length}; })()');
  assert.deepEqual(r, {went: true, pieces: 0});
  await page.close();
});

test('Help shows titles only, and the practice tab opens free exploration', {skip}, async () => {
  const page = await open('/index.html?device=iphone#help/' + encodeURIComponent('my phone won’t ring'));
  const sub = await page.eval('document.querySelectorAll("#sgHelpResults .sg-row .sg-muted").length');
  assert.equal(sub, 0, 'no descriptions under results');
  await page.goto(origin + '/index.html?device=iphone#explore');
  await sleep(300);
  await page.eval('document.querySelector("[data-lesson=\\"explore\\"]").click()');
  await sleep(500);
  assert.equal(await page.eval('document.querySelector("#practiceStage").hidden'), false);
  await page.close();
});

test('Settings FAQ has larger keyboard-operated disclosures on both phones', {skip}, async () => {
  for (const [url, width] of [['/index.html?device=iphone#settings', 320], ['/android.html#settings', 1100]]) {
    const page = await open(url, {}, {width, mobile: width < 900});
    const selector = '.sg-faq-item:first-child';
    const height = () => page.eval('document.querySelector(' + JSON.stringify(selector) + ').offsetHeight');
    try {
      assert.equal(await page.eval('document.querySelector("#sgSetHelp").textContent'), 'FAQ');
      assert.equal(await page.eval('document.querySelectorAll(".sg-faq-toggle[aria-expanded=false]").length'), 5);
      const closed = await height();
      assert.ok(closed >= 64);
      await page.eval('document.querySelector(".sg-faq-toggle").focus()');
      await page.key('Enter');
      assert.equal(await page.eval('document.querySelector(".sg-faq-toggle").getAttribute("aria-expanded") === "true"'), true);
      await sleep(455);
      assert.ok((await height()) > closed + 24, 'the answer is fully visible');
      await page.key('Enter');
      await sleep(455);
      assert.equal(await page.eval('document.querySelector(".sg-faq-toggle").getAttribute("aria-expanded") === "true"'), false);
      assert.equal(await height(), closed);
      await page.media([{name: 'prefers-reduced-motion', value: 'reduce'}]);
      await page.eval('document.querySelector(".sg-faq-toggle").click()');
      assert.ok((await height()) > closed + 24, 'reduced motion shows the answer immediately');
      assert.deepEqual(page.errors, []);
    } finally {
      await page.close();
    }
  }
});

test('opening and closing FAQ keeps the settings column fixed and moves lower rows gradually', {skip}, async () => {
  for (const [url, width, height] of [['/index.html?device=iphone#settings', 1220, 940], ['/android.html#settings', 1024, 850], ['/index.html?device=iphone#settings', 390, 844]]) {
    const page = await open(url, {}, {width, height, mobile: width < 900});
    try {
      const record = () => page.eval(`(async () => {
        const row = document.querySelector('.sg-faq-item :is(summary,button)');
        const column = document.querySelector('#sgView');
        const next = document.querySelector('.sg-faq-item:nth-child(2)');
        const sample = () => [column.getBoundingClientRect().x, column.getBoundingClientRect().width, next.offsetTop];
        const frames = [sample()];
        row.click();
        for (let i = 0; i < 34; i++) {
          await new Promise(requestAnimationFrame);
          frames.push(sample());
        }
        return frames;
      })()`);
      for (const direction of [1, -1]) {
        const frames = await record();
        assert.ok(frames.every(([x, w]) => Math.abs(x - frames[0][0]) < 1 && Math.abs(w - frames[0][1]) < 1), 'Settings geometry stays fixed: ' + JSON.stringify(frames));
        assert.ok(direction * (frames.at(-1)[2] - frames[0][2]) > 24, 'the lower row moves vertically');
        assert.ok(new Set(frames.map(f => f[2])).size >= 10, 'the row slides over multiple frames');
      }
      assert.deepEqual(page.errors, []);
    } finally { await page.close(); }
  }
});

test('Settings hides its redundant header gear and footer copy without hiding Settings elsewhere', {skip}, async () => {
  for (const entry of ['/index.html?device=iphone', '/android.html']) {
    const page = await open(entry + '#settings');
    try {
      assert.equal(await page.eval('Boolean(document.querySelector(".sg-top [data-sg-focus=\\"top:settings\\"]"))'), false);
      assert.equal(await page.eval('Boolean(document.querySelector(".sg-top [data-device-choice-open]"))'), true);
      assert.doesNotMatch(await page.eval('document.querySelector("#sgView").innerText'), /Progress is saved in this browser|SAGE Practice · Works offline · No account/);
      await page.eval('location.hash = "#learn"');
      await sleep(400);
      assert.equal(await page.eval('Boolean(document.querySelector(".sg-top [data-sg-focus=\\"top:settings\\"]"))'), true);
      assert.deepEqual(page.errors, []);
    } finally { await page.close(); }
  }
});

test('daily streak badges count one visit per day and work across iPhone and Android', {skip}, async () => {
  const page = await open('/index.html?device=iphone#progress');
  try {
    await page.eval('(() => { const day = SageCatalog.localDay(); localStorage.setItem("sage-ui-v1:active-days", JSON.stringify([day - 2, day - 1])); })()');
    await page.goto(origin + '/android.html#progress');
    const badges = () => page.eval('document.querySelector("[aria-label=\\"Daily streak badges\\"]").innerText');
    assert.match(await badges(), /3 days\s+Earned/);
    assert.match(await badges(), /1 week\s+4 days to go/);
    await page.goto(origin + '/index.html?device=iphone#progress');
    assert.match(await badges(), /3 days\s+Earned/);
    assert.equal(await page.eval('JSON.parse(localStorage.getItem("sage-ui-v1:active-days")).length'), 3);
    assert.deepEqual(page.errors, []);
  } finally { await page.close(); }
});
