'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const {launch, findChrome, sleep} = require('./harness.cjs');
const root = path.resolve(__dirname, '../../dist');
const csp = require('../../vercel.json').headers[0].headers.find(x=>x.key==='Content-Security-Policy').value;
test('built Android website opens all 108 simulators without losing existing progress', {skip: !findChrome(), timeout:45000}, async () => {
  const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.ttf':'font/ttf','.png':'image/png'};
  let app = http.createServer((req,res)=>{
    const url = new URL(req.url,'http://localhost');
    const file = path.join(root,url.pathname==='/'?'index.html':url.pathname);
    if (!file.startsWith(root + path.sep)) {res.writeHead(404);res.end();return;}
    fs.readFile(file,(err,body)=>{
      res.writeHead(err?404:200, {'Content-Type':types[path.extname(file)]||'application/octet-stream','Content-Security-Policy':csp});
      res.end(err?'Missing':body);
    });
  });
  await new Promise(resolve=>app.listen(0,'127.0.0.1',resolve));
  let browser;
  try {
    browser = await launch();
    const page = await browser.newPage({width:390,height:844});
    const origin='http://127.0.0.1:'+app.address().port;
    await page.goto(origin+'/android.html#lessons');
    assert.equal(await page.eval('window.SageAndroidLessonCatalog.length'),108);
    assert.equal(await page.eval('document.querySelectorAll("[data-sg-lesson][data-android-start]").length'),108);
    const bounds = await page.eval('({scroll:document.documentElement.scrollWidth,width:innerWidth})');
    assert.ok(bounds.scroll<=bounds.width+1, JSON.stringify(bounds));
    await page.eval('document.querySelector("[data-android-start=wifi-reconnect]").click()');
    await sleep(60);
    assert.equal(await page.eval('document.querySelector("#androidWorkbench").hidden'),false);
    assert.match(await page.eval('document.querySelector("#androidGoal").textContent'),/wi-fi/i);
    const checks=await page.eval(`(() => {
      const failures=[]; const work=document.querySelector('#androidWorkbench');
      for (const lesson of window.SageAndroidLessonCatalog) {
        window.SageAndroidExperience.open(lesson.id);
        if (work.hidden || document.querySelector('#androidGoal').textContent!==lesson.guided ||
            !document.querySelector('#androidDevice button')) failures.push(lesson.id);
      }
      localStorage.setItem('sage-android-progress-v1:send-photo','completed');
      return failures;
    })()`);
    assert.deepEqual(checks,[]);
    await page.goto(origin+'/android.html#lessons');
    assert.equal(await page.eval('window.SageAndroidProgress.get("send-photo")'),'completed');
    assert.deepEqual(page.errors,[]);
    await page.close();
    const iphone = await browser.newPage({width:320,height:760});
    await iphone.goto(origin+'/?device=iphone#lessons');
    assert.ok(await iphone.eval('document.querySelectorAll("[data-sg-lesson]").length')>=104);
    assert.deepEqual(iphone.errors,[]);
    await iphone.close();
  } finally { await browser?.close(); await new Promise(resolve=>app.close(resolve)); }
});
