'use strict';
// Renders lesson steps headlessly and saves a screenshot of each, for visual
// review. Usage: node scripts/scene-sweep.cjs <out-dir> <lesson.step,...|all> [width] [height]
const path = require('node:path');
const fs = require('node:fs');
const vm = require('node:vm');
const {serve, launch, sleep, ROOT} = require('../tests/browser/harness.cjs');
const out = path.resolve(process.argv[2] || 'sweep');
const which = process.argv[3] || 'all';
const W = Number(process.argv[4] || 390), H = Number(process.argv[5] || 844);
const ctx = vm.createContext({window: {}});
for (const f of ['lessons-01-20.js', 'lessons-21-40.js', 'lessons-41-60.js', 'lessons-61-80.js', 'lessons-81-100.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx);
const lessons = ctx.window.SageLessonSets;
const list = which === 'all' ? lessons.flatMap(l => l.steps.map((s, k) => [l.id, k])) : which.split(',').map(x => x.split('.').map(Number));
(async () => {
  const {server, origin} = await serve();
  const browser = await launch();
  const page = await browser.newPage({width: W, height: H, dpr: 1});
  const problems = [];
  try {
    for (const [id, k] of list) {
      const l = lessons.find(x => x.id === id);
      await page.goto(origin + '/sage-access.js');
      await page.eval('localStorage.clear(); localStorage.setItem("practice-phone-lesson-progress-v2:migrated","1"); localStorage.setItem("practice-phone-lesson-progress-v2:active:' + id + '", ' + JSON.stringify(JSON.stringify({id, title: l.title, step: k || 0, total: l.steps.length, updatedAt: 1})) + ')');
      await page.goto(origin + '/lessons.html#resume-' + id);
      await sleep(500);
      const geo = await page.eval(`(() => { const r = s => document.querySelector(s)?.getBoundingClientRect(); const scene = r('.sk-scene'), dock = r('.sg-dock'), area = r('.sg-scene-box');
        return {scene: scene && [scene.top, scene.bottom, scene.left, scene.right], dock: dock && [dock.top, dock.bottom], vh: innerHeight, vw: innerWidth, sx: document.documentElement.scrollWidth, fallback: Boolean(document.querySelector('.is-fallback')) }; })()`);
      if (!geo.scene) problems.push(id + '.' + k + ' no scene');
      else {
        if (geo.dock[1] > geo.vh + 1) problems.push(id + '.' + k + ' dock below fold ' + Math.round(geo.dock[1]));
        if (geo.sx > geo.vw + 1) problems.push(id + '.' + k + ' horizontal overflow ' + geo.sx);
        if (geo.scene[1] > geo.dock[0] + 1) problems.push(id + '.' + k + ' scene overlaps dock');
      }
      if (geo.fallback) problems.push(id + '.' + k + ' fallback');
      if (page.errors.length) { problems.push(id + '.' + k + ' errors ' + page.errors.join(' | ')); page.errors.length = 0; }
      await page.screenshot(path.join(out, String(id).padStart(3, '0') + '-' + k + '.png'));
    }
  } finally { await browser.close(); server.close(); }
  console.log(problems.length ? problems.join('\n') : 'no problems');
})().catch(e => { console.error(e); process.exit(1); });
