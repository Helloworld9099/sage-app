'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const {launch, findChrome, sleep} = require('./harness.cjs');
const skip = !findChrome() && 'Chrome is not installed';
const root = path.resolve(__dirname, '../..');
const cfg = require('../../vercel.json');
const demo = path.join(root, 'dist');
const mime = {'.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.ttf':'font/ttf', '.svg':'image/svg+xml'};
let app, browser, origin;
const mock = `
window.supabase = {createClient() {
  return {async rpc(name) { window.lastRpc = name; if(name !== 'delete_my_account' || window.failDeletion || !sessionStorage.getItem('fixture-session'))return {error:{code:'fixture_error'}}; sessionStorage.removeItem('fixture-session'); return {data:null}; }, auth: {
    async getSession() { return {data: {session: JSON.parse(sessionStorage.getItem('fixture-session'))}}; },
    async signInWithOtp(args) { window.lastOtp = args; return {}; },
    async verifyOtp({email, token}) {
      if (token !== '123456') return {error: {code: 'otp_expired'}};
      const session = {user:{email}};
      sessionStorage.setItem('fixture-session', JSON.stringify(session));
      return {data:{session}};
    },
    async signOut() { sessionStorage.removeItem('fixture-session'); return {}; },
    onAuthStateChange() {}
  }};
}};`;
test.before(async () => {
  if (skip) return;
  assert.ok(fs.existsSync(path.join(demo, 'index.html')), 'run npm run build:web before web-release tests');
  app = http.createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const pathname = url.pathname;
    const headers = Object.fromEntries(cfg.headers[0].headers.map(({key,value}) => [key,value]));
    const old = cfg.redirects.find(x => x.source === pathname);
    if (old) { res.writeHead(307, {...headers, Location: old.destination + url.search}); res.end(); return; }
    const route = cfg.rewrites.find(x => x.source === pathname);
    const requested = route?.destination || (pathname === '/' ? '/index.html' : pathname.replace(/^\/practice-phone\//, '/'));
    if (requested === '/vendor/supabase-2.120.0.js') { res.writeHead(200,{...headers,'Content-Type':'text/javascript'});res.end(mock);return; }
    if (requested === '/sage-account-config.js' && req.headers.cookie?.includes('account-fixture=yes')) {
      res.writeHead(200,{...headers,'Content-Type':'text/javascript'});
      res.end("window.SageAccountConfig = {url:'https://test.supabase.co',key:'sb_publishable_fixture'};");return;
    }
    const file = path.join(demo, requested);
    if (!file.startsWith(demo + path.sep)) { res.writeHead(404,headers); res.end(); return; }
    fs.readFile(file,(error,bytes) => {
      if (error) { res.writeHead(404,headers); res.end(); return; }
      res.writeHead(200,{...headers,'Content-Type':mime[path.extname(file)] || 'application/octet-stream','Cache-Control':'no-store'});
      res.end(bytes);
    });
  });
  await new Promise(resolve => app.listen(0,'127.0.0.1',resolve));
  origin = 'http://127.0.0.1:' + app.address().port;
  browser = await launch();
});
test.after(async () => { await browser?.close(); app?.close(); });

test('built SAGE keeps the bare homepage and works with enforced CSP and old links', {skip}, async () => {
  const p = await browser.newPage({width: 390,height: 844});
  try {
    await p.goto(origin + '/practice-phone/index.html#learn');
    assert.equal(await p.eval('location.href'), origin + '/');
    assert.equal(await p.eval('document.querySelector("#sgView").dataset.view'),'learn');
    assert.ok(await p.eval('document.querySelectorAll(".sg-node").length') > 100);
    await p.eval('document.querySelector(".sg-nav-item[data-nav=help]").click()');
    await sleep(440);
    assert.equal(await p.eval('document.querySelector("#sgView").dataset.view'),'help');
    await p.eval('document.querySelector(".sg-nav-item[data-nav=learn]").click()');
    await sleep(440);
    assert.equal(await p.eval('location.href'),origin + '/');
    await p.goto(origin + '/practice-phone/android.html#settings');
    assert.equal(await p.eval('location.href'), origin + '/lessons-android#settings');
    assert.equal(await p.eval('document.querySelector("#sgView").dataset.view'),'settings');
    assert.equal(await p.eval('Boolean(document.querySelector("#sgSetAccount"))'),false);
    await p.eval('document.querySelector(".sg-faq-toggle").click()');
    assert.equal(await p.eval('document.querySelector(".sg-faq-toggle").getAttribute("aria-expanded")'),'true');
    await p.goto(origin + '/account.html');
    assert.match(await p.eval('document.querySelector("#account-status").textContent'),/not available yet/);
    assert.deepEqual(p.errors,[]);
  } finally { await p.close(); }
});

test('optional account UI creates and verifies using provider calls, rejects wrong codes and signs out', {skip}, async () => {
  const p = await browser.newPage({width: 320,height: 780});
  try {
    await p.goto(origin + '/');
    await p.eval('document.cookie = "account-fixture=yes; Path=/"');
    await p.goto(origin + '/#settings');
    await p.goto(origin + '/android.html#settings');
    assert.equal(await p.eval('document.querySelector("a[href^=\\"/account?\\"]")?.textContent.trim()'),'Create account or sign in');
    await p.goto(origin + '/account.html');
    await sleep(150);
    await p.eval('document.querySelector("#account-email").value="learner@example.test"; document.querySelector("#account-email-form").requestSubmit()');
    await sleep(80);
    assert.equal(await p.eval('window.lastOtp.options.shouldCreateUser'),true);
    for (const code of ['000000','123456']) {
      await p.eval('document.querySelector("#account-code").value=' + JSON.stringify(code) + ';document.querySelector("#account-code-form").requestSubmit()');
      await sleep(80);
      assert.match(await p.eval('document.querySelector("#account-status").textContent'),code === '000000' ? /not accepted/ : /signed in/);
    }
    await p.goto(origin + '/account.html?device=android');
    await sleep(100);
    assert.equal(await p.eval('document.querySelector("#account-identity").textContent'),'learner@example.test');
    await p.eval('document.querySelector("#sign-out").click()');
    await sleep(80);
    assert.match(await p.eval('document.querySelector("#account-status").textContent'),/signed out/);
    await p.eval('document.querySelector("#account-email").value="learner@example.test"; document.querySelector("#account-email-form").requestSubmit()');
    await sleep(80);
    assert.equal(await p.eval('window.lastOtp.options.shouldCreateUser'),false);
    assert.deepEqual(p.errors,[]);
  } finally { await p.close(); }
});

test('clean pages retain legacy query and fragment and use clean internal links', {skip}, async () => {
  const p = await browser.newPage({width: 390,height: 844});
  try {
    await p.goto(origin + '/android.html#lessons');
    assert.equal(await p.eval('location.pathname'), '/lessons-android');
    assert.equal(await p.eval('location.hash'), '#lessons');
    assert.equal(await p.eval('document.querySelectorAll("[data-sg-lesson][data-android-start]").length'), 108);
    assert.equal(await p.eval('new URL(document.querySelector("link[rel=canonical]").href).pathname'), '/lessons-android');
    await p.goto(origin + '/practice-phone/account.html?device=android#info');
    assert.equal(await p.eval('location.pathname + location.search + location.hash'), '/account?device=android#info');
    assert.equal(await p.eval('document.querySelector("#go-back").pathname'), '/lessons-android');
    await p.goto(origin + '/lessons.html#guide-12');
    assert.equal(await p.eval('location.pathname + location.hash'), '/lessons#guide-12');
    assert.equal(await p.eval('document.querySelector("#mastCatalog").pathname'), '/');
    assert.deepEqual(p.errors, []);
  } finally { await p.close(); }
});

test('legal pages use clean routes and link from both Settings screens', {skip}, async () => {
 const p=await browser.newPage({width:320,height:780});
 try{
   for(const route of ['/#settings','/lessons-android#settings']){
     await p.goto(origin+route);
     assert.equal(await p.eval('document.querySelectorAll("#sgSetLegal").length'),1);
     for(const name of ['privacy','terms','support','data-rights']) assert.ok(await p.eval('Array.from(document.querySelectorAll("#sgSetLegal + div a, [aria-labelledby=sgSetLegal] a")).some(a=>a.pathname==='+JSON.stringify('/'+name)+')'));
   }
   for(const name of ['privacy','terms','support','data-rights']){
     await p.goto(origin+'/practice-phone/'+name+'.html');
     assert.equal(await p.eval('location.pathname'),'/'+name);
     assert.ok(await p.eval('Boolean(document.querySelector(".legal-main h1"))'));
     assert.equal(await p.eval('document.querySelectorAll(".legal-main aside").length'),0);
     assert.ok(await p.eval('document.documentElement.scrollWidth<=window.innerWidth'));
   }
   assert.ok(await p.eval('Array.from(document.querySelectorAll("a")).some(a=>a.pathname==="/account")'));
   assert.deepEqual(p.errors,[]);
 }finally{await p.close();}
});
test('account deletion requires confirmation and server success; it preserves local progress', {skip}, async()=>{
 const p=await browser.newPage({width:390,height:844});
 try {
   await p.goto(origin+'/');
   await p.eval('document.cookie="account-fixture=yes; Path=/";sessionStorage.setItem("fixture-session",JSON.stringify({user:{email:"learner@example.test"}}));localStorage.setItem("sage-android-progress-v1:find-app","completed")');
   await p.goto(origin+'/account');
   await sleep(120);
   await p.eval('document.querySelector("#delete-account").click();document.querySelector("#cancel-delete").click()');
   assert.equal(await p.eval('Boolean(window.lastRpc)'),false);
   await p.eval('window.failDeletion=true;document.querySelector("#delete-account").click();document.querySelector("#confirm-delete").click()');
   await sleep(80);
   assert.match(await p.eval('document.querySelector("#account-status").textContent'),/could not be confirmed/);
   assert.equal(await p.eval('document.querySelector("#account-signed-in").hidden'),false);
   await p.eval('window.failDeletion=false;document.querySelector("#confirm-delete").click()');
   await sleep(80);
   assert.equal(await p.eval('window.lastRpc'),'delete_my_account');
   assert.match(await p.eval('document.querySelector("#account-status").textContent'),/account was deleted/);
   assert.equal(await p.eval('document.querySelector("#account-signed-in").hidden'),true);
   assert.equal(await p.eval('localStorage.getItem("sage-android-progress-v1:find-app")'),'completed');
   assert.deepEqual(p.errors,[]);
 }finally{await p.close();}
});

test('navigation keeps the new content opaque and removes the old launch cover', {skip}, async () => {
  const p = await browser.newPage({width:390,height:844});
  try {
    await p.goto(origin + '/');
    await p.eval('document.querySelector(".sg-nav-item[data-nav=help]").click()');
    await p.eval('new Promise((resolve,reject)=>{let n=0;function check(){const view=document.querySelector(".sg-view-help");if(view){resolve();return;}if(++n>120){reject(Error("Help did not open"));return;}requestAnimationFrame(check);}check();})');
    assert.equal(await p.eval('getComputedStyle(document.querySelector(".sg-view-help")).opacity'),'1');
    assert.equal(await p.eval('getComputedStyle(document.querySelector(".sg-view-help")).animationName'),'none');
    assert.deepEqual(await p.eval('(()=>{let calls=0;SageMotion.launch(document.querySelector(".sg-view"),"#fff",()=>calls++);return {calls,covers:document.querySelectorAll(".sg-fx-launch,.sg-launch-veil").length};})()'),{calls:1,covers:0});
    await p.goto(origin + '/lessons#lesson-12');
    assert.equal(await p.eval('document.querySelectorAll(".sg-launch-veil").length'),0);
    for(const selector of ['.sg-coach-line','.sg-scene-box','.sg-dock']){
      assert.equal(await p.eval('getComputedStyle(document.querySelector('+JSON.stringify(selector)+')).opacity'),'1');
    }
    await p.goto(origin + '/privacy');
    assert.ok(await p.eval('Array.from(document.styleSheets).some(s=>s.href?.includes("site-polish.css?v=2"))'));
    assert.deepEqual(p.errors,[]);
  }finally{await p.close();}
});

test('onboarding verifies email in place, then continues without losing learning setup', {skip}, async () => {
  const p = await browser.newPage({width:390,height:844});
  try {
    await p.goto(origin + '/');
    await p.eval('document.cookie="account-fixture=yes; Path=/"; localStorage.setItem("sage-onboarding-v1", JSON.stringify({status:"active",step:"backup"})); localStorage.setItem("sage-profile-v1",JSON.stringify({device:"iphone",deviceSource:"chosen",comfort:"apps",interest:"photos",warmup:{id:"flashlight",doneAt:1}}))');
    await p.goto(origin + '/?device=iphone');
    await sleep(250);
    assert.equal(await p.eval('document.querySelector("#sgOnboarding").dataset.step'),'backup');
    await p.eval('document.querySelector("[data-auth-email-input]").value="learner@example.test";document.querySelector("[data-auth-email]").requestSubmit()');
    await sleep(120);
    assert.equal(await p.eval('window.lastOtp.options.shouldCreateUser'),true);
    assert.equal(await p.eval('document.querySelector("[data-auth-code]").hidden'),false);
    await p.eval('document.querySelector("[data-auth-code-input]").value="000000";document.querySelector("[data-auth-code]").requestSubmit()');
    await sleep(100);
    assert.match(await p.eval('document.querySelector("[data-auth-status]").textContent'),/not accepted/);
    await p.eval('document.querySelector("[data-auth-code-input]").value="123456";document.querySelector("[data-auth-code]").requestSubmit()');
    await sleep(100);
    assert.equal(await p.eval('document.querySelector("[data-auth-identity]").textContent'),'learner@example.test');
    assert.equal(await p.eval('location.pathname'),'/');
    await p.eval('document.querySelector("[data-auth-continue]").click()');
    await sleep(900);
    assert.equal(await p.eval('SageProfile.onboarding().status'),'done');
    assert.equal(await p.eval('SageProfile.profile().interest'),'photos');
    assert.equal(await p.eval('SageProfile.profile().warmup.id'),'flashlight');
    assert.deepEqual(p.errors,[]);
  } finally { await p.close(); }
});
test('onboarding guest option works even when auth never loads', {skip}, async () => {
  const p=await browser.newPage({width:320,height:780});
  try {
    await p.goto(origin+'/');
    await p.eval('document.cookie="account-fixture=yes; Path=/"; localStorage.setItem("sage-onboarding-v1", JSON.stringify({status:"active",step:"backup"}));localStorage.setItem("sage-profile-v1",JSON.stringify({device:"iphone",deviceSource:"chosen",comfort:"apps"}))');
    await p.goto(origin+'/?device=iphone');
    await sleep(250);
    await p.eval('document.querySelector("[data-auth-guest]").click()');
    await sleep(800);
    assert.equal(await p.eval('SageProfile.onboarding().status'),'done');
    assert.equal(await p.eval('Boolean(sessionStorage.getItem("fixture-session"))'),false);
    assert.deepEqual(p.errors,[]);
  }finally{await p.close();}
});
