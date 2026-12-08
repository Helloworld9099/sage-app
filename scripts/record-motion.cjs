'use strict';

// Records short motion previews of SAGE with headless Chrome: frames are
// captured continuously in real time while the script performs real taps,
// drags and swipes, then ffmpeg assembles them with their true timing.
// Usage: node scripts/record-motion.cjs <output-dir> [name-filter]
// Needs Chrome (or CHROME_PATH) and ffmpeg on the PATH.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const {serve, launch, sleep} = require('../tests/browser/harness.cjs');

const out = path.resolve(process.argv[2] || 'docs/motion');
const only = process.argv[3] || '';
const at = (id, step, total) => ['practice-phone-lesson-progress-v2:active:' + id, JSON.stringify({id, title: 'Lesson', step, total, updatedAt: 9})];
const answer = (id, k) => 'SageLessonSets.find(l => l.id === ' + id + ').steps[' + k + '].actions.indexOf(SageLessonSets.find(l => l.id === ' + id + ').steps[' + k + '].answer)';

const CLIPS = [
  {name: '01-open-app', url: '/index.html?device=iphone#learn', seed: [], run: async p => { await sleep(2600); }},
  {name: '02-learning-path', url: '/index.html?device=iphone#learn', seed: [['practice-phone-lesson-progress-v2:done:1', '1'], ['practice-phone-lesson-progress-v2:done:2', '1'], ['sage-ui-v1:seen-done:iphone', '["i1","i2"]']], run: async p => {
    await sleep(700);
    for (let i = 0; i < 6; i += 1) { await p.eval('window.scrollBy({top: 150, behavior: "smooth"})'); await sleep(260); }
    await sleep(400);
    await p.eval('document.querySelector(".sg-stop.is-here .sg-node").scrollIntoView({block: "center", behavior: "smooth"})');
    await sleep(900);
    await p.click('.sg-stop.is-here .sg-node');
    await sleep(1400);
  }},
  {name: '03-start-lesson', url: '/index.html?device=iphone#topic-2', seed: [['practice-phone-lesson-progress-v2:done:11', '1'], ['sage-ui-v1:seen-done:iphone', '["i11"]']], run: async p => {
    await sleep(600);
    await p.click('.sg-stop[data-key="i12"] .sg-node');
    await sleep(900);
    await p.click('.sg-pop .sg-pop-go');
    await sleep(2600);
  }},
  {name: '04-mascot-show-me', url: '/lessons.html#resume-8', seed: [at(8, 1, 3)], run: async p => {
    await sleep(1600);
    await p.click('#showMe');
    await sleep(3200);
  }},
  {name: '05-guided-gesture', url: '/lessons.html#resume-1', seed: [at(1, 1, 2)], run: async p => {
    await sleep(1400);
    await p.click('#showMe');
    await sleep(2200);
    const r = await p.rect('.sk-surface');
    await p.drag(r.x + r.w / 2, r.y + r.h * .97, r.x + r.w / 2, r.y + r.h * .45, {steps: 18});
    await sleep(2200);
  }},
  {name: '06-direct-manipulation', url: '/lessons.html#resume-8', seed: [at(8, 1, 3)], run: async p => {
    await sleep(1300);
    const a = await p.rect('.is-src .sk-tile'), b = await p.rect('[data-drop] .sk-tile');
    await p.drag(a.x + a.w / 2, a.y + a.h / 2, b.x + b.w / 2, b.y + b.h / 2, {steps: 30, hold: 300});
    await sleep(2400);
  }},
  {name: '07-slider', url: '/lessons.html#resume-12', seed: [at(12, 2, 4)], run: async p => {
    await sleep(1300);
    const r = await p.rect('.sk-slider .sk-thumb');
    await p.drag(r.x + r.w / 2, r.y + r.h / 2, r.x + r.w / 2 + 130, r.y + r.h / 2, {steps: 30});
    await sleep(2400);
  }},
  {name: '08-recover-from-mistake', url: '/lessons.html#lesson-12', seed: [], run: async p => {
    await sleep(1400);
    const pos = sel => p.eval('(() => { const r = ' + sel + '.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()');
    const s = 'SageLessonSets.find(l => l.id === 12).steps[0]';
    const wrong = await pos('document.querySelector("[data-act=\\"" + ' + s + '.actions.findIndex(a => a !== ' + s + '.answer && document.querySelector("[data-act=\\"" + ' + s + '.actions.indexOf(a) + "\\"]:not(.sk-alt-btn)")) + "\\"]:not(.sk-alt-btn)")');
    await p.tap(wrong[0], wrong[1]);
    await sleep(2000);
    const right = await pos('document.querySelector("[data-act=\\"" + ' + s + '.actions.indexOf(' + s + '.answer) + "\\"]:not(.sk-alt-btn)")');
    await p.tap(right[0], right[1]);
    await sleep(2200);
  }},
  {name: '09-complete-lesson', url: '/lessons.html#resume-25', seed: [at(25, 1, 2)], run: async p => {
    await sleep(1200);
    await p.eval('document.querySelector("[data-act=\\"" + SageLessonSets.find(l => l.id === 25).steps[1].actions.indexOf("Unmute") + "\\"]").click()');
    await sleep(1500);
    await p.click('#continueBtn');
    await sleep(3800);
  }},
  {name: '10-path-updates', url: '/index.html?device=iphone#learn', seed: [['practice-phone-lesson-progress-v2:done:21', '1'], ['practice-phone-lesson-progress-v2:done:22', '1'], ['practice-phone-lesson-progress-v2:done:23', '1'], ['practice-phone-lesson-progress-v2:done:24', '1'], ['sage-ui-v1:seen-done:iphone', '["i21","i22","i23"]']], run: async () => {
    // The path opens on the lesson finished since the last visit and celebrates it once.
    await sleep(4200);
  }},
  {name: '11-full-phone', url: '/index.html?device=iphone#explore', seed: [], run: async p => {
    await sleep(700);
    await p.click('[data-lesson="explore"]');
    await sleep(1400);
    const app = await p.eval('(() => { const b = [...document.querySelectorAll("#screen button")].find(x => /Settings/.test(x.textContent)); const r = b.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()');
    await p.tap(app[0], app[1]);
    await sleep(1600);
    await p.click('#home');
    await sleep(1500);
  }}
];

// Frames arrive from Chrome's screencast with their own timestamps, so the
// recording keeps real timing even while the page navigates.
async function startRecording(page, frames) {
  const off = page.on(msg => {
    if (msg.method !== 'Page.screencastFrame') return;
    frames.push({t: msg.params.metadata.timestamp * 1000, data: msg.params.data});
    page.send('Page.screencastFrameAck', {sessionId: msg.params.sessionId}).catch(() => {});
  });
  await page.send('Page.startScreencast', {format: 'jpeg', quality: 74, everyNthFrame: 1});
  return async () => { await page.send('Page.stopScreencast').catch(() => {}); off(); };
}

(async () => {
  fs.mkdirSync(out, {recursive: true});
  const {server, origin} = await serve();
  const browser = await launch();
  if (!browser) { console.error('Chrome not found. Set CHROME_PATH.'); process.exit(1); }
  try {
    for (const clip of CLIPS) {
      if (only && !clip.name.includes(only)) continue;
      const page = await browser.newPage({width: 390, height: 844, dpr: 1.5, mobile: true});
      await page.goto(origin + '/sage-access.js');
      await page.eval('localStorage.clear(); sessionStorage.clear(); localStorage.setItem("practice-phone-lesson-progress-v2:migrated","1");' + clip.seed.map(([k, v]) => 'localStorage.setItem(' + JSON.stringify(k) + ',' + JSON.stringify(v) + ');').join(''));
      await page.goto('about:blank');
      const frames = [];
      const stop = await startRecording(page, frames);
      await page.goto(origin + clip.url);
      await clip.run(page);
      await sleep(150);
      await stop();
      // Drop the blank frames before the first paint of the page.
      while (frames.length > 1 && frames[0].data.length < 6000) frames.shift();
      const t0 = frames.length ? frames[0].t : 0;
      for (const f of frames) f.t -= t0;
      const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sage-rec-'));
      let list = '';
      frames.forEach((f, i) => {
        const file = path.join(dir, String(i).padStart(5, '0') + '.jpg');
        fs.writeFileSync(file, Buffer.from(f.data, 'base64'));
        const next = frames[i + 1] ? frames[i + 1].t : f.t + 100;
        list += "file '" + file + "'\nduration " + ((next - f.t) / 1000).toFixed(3) + '\n';
      });
      list += "file '" + path.join(dir, String(frames.length - 1).padStart(5, '0') + '.jpg') + "'\n";
      fs.writeFileSync(path.join(dir, 'list.txt'), list);
      const mp4 = path.join(out, clip.name + '.mp4'), gif = path.join(out, clip.name + '.gif');
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(dir, 'list.txt'), '-vf', 'fps=30,scale=trunc(iw/2)*2:trunc(ih/2)*2', '-pix_fmt', 'yuv420p', '-c:v', 'libx264', '-crf', '24', '-movflags', '+faststart', mp4]);
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', mp4, '-vf', 'fps=15,scale=300:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128[p];[b][p]paletteuse=dither=bayer:bayer_scale=4', gif]);
      fs.rmSync(dir, {recursive: true, force: true});
      const secs = frames.length ? frames[frames.length - 1].t / 1000 : 0;
      console.log('recorded', clip.name, frames.length + ' frames over ' + secs.toFixed(1) + 's (' + (frames.length / Math.max(secs, .1)).toFixed(0) + ' fps)', page.errors.length ? 'page errors: ' + page.errors : '');
      await page.close();
    }
  } finally {
    await browser.close();
    server.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
