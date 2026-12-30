'use strict';

// A small, dependency-free browser harness: a static file server for
// practice-phone/ and a Chrome DevTools Protocol client over Node's built-in
// WebSocket. Used by the browser-level layout tests and the screenshot script.
// Set CHROME_PATH to use a specific Chrome or Chromium binary.
const {spawn} = require('node:child_process');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..', '..', 'practice-phone');
const TYPES = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json', '.webp': 'image/webp'};

function serve() {
  const server = http.createServer((req, res) => {
    const url = new URL(req.url, 'http://x');
    let file = path.normalize(path.join(ROOT, decodeURIComponent(url.pathname)));
    if (!file.startsWith(ROOT)) { res.writeHead(403); res.end(); return; }
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    fs.readFile(file, (err, body) => {
      if (err) { res.writeHead(404); res.end('Not found'); return; }
      res.writeHead(200, {'content-type': TYPES[path.extname(file)] || 'application/octet-stream', 'cache-control': 'no-store'});
      res.end(body);
    });
  });
  return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve({server, origin: 'http://127.0.0.1:' + server.address().port})));
}

function findChrome() {
  const candidates = [process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'].filter(Boolean);
  return candidates.find(p => { try { return fs.statSync(p).isFile(); } catch { return false; } }) || null;
}

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function launch() {
  const chrome = findChrome();
  if (!chrome) return null;
  if (typeof WebSocket !== 'function') throw new Error('Node 22+ with a global WebSocket is required');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sage-cdp-'));
  const proc = spawn(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check',
    '--disable-extensions', '--mute-audio', '--remote-debugging-port=0', '--user-data-dir=' + dir, 'about:blank'], {stdio: 'ignore'});
  const portFile = path.join(dir, 'DevToolsActivePort');
  for (let i = 0; i < 200 && !fs.existsSync(portFile); i += 1) await sleep(50);
  await sleep(50);
  const [port, wsPath] = fs.readFileSync(portFile, 'utf8').trim().split('\n');
  const ws = new WebSocket('ws://127.0.0.1:' + port + wsPath);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  let nextId = 1;
  const waiting = new Map(), listeners = new Set();
  ws.onmessage = event => {
    const msg = JSON.parse(event.data);
    if (msg.id && waiting.has(msg.id)) {
      const {resolve, reject} = waiting.get(msg.id);
      waiting.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message)); else resolve(msg.result);
    } else for (const fn of listeners) fn(msg);
  };
  const send = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
    const id = nextId++;
    waiting.set(id, {resolve, reject});
    ws.send(JSON.stringify({id, method, params, ...(sessionId ? {sessionId} : {})}));
  });
  const browser = {
    send,
    async newPage(opts = {}) { return page(browser, listeners, opts); },
    async close() {
      try { await Promise.race([send('Browser.close'), sleep(1500)]); } catch { /* already closed */ }
      await sleep(100);
      proc.kill();
      try { ws.close(); } catch { /* already closed */ }
      try { fs.rmSync(dir, {recursive: true, force: true}); } catch { /* temp */ }
    }
  };
  return browser;
}

async function page(browser, listeners, {width = 390, height = 844, dpr = 2, mobile = true, reducedMotion = false, freshOnboarding = false} = {}) {
  const {targetId} = await browser.send('Target.createTarget', {url: 'about:blank'});
  const {sessionId} = await browser.send('Target.attachToTarget', {targetId, flatten: true});
  const send = (method, params) => browser.send(method, params, sessionId);
  const events = [];
  const onEvent = msg => { if (msg.sessionId === sessionId) events.push(msg); };
  listeners.add(onEvent);
  await send('Page.enable');
  if (!freshOnboarding) await send('Page.addScriptToEvaluateOnNewDocument', {source: 'try { if (!localStorage.getItem("sage-onboarding-v1")) localStorage.setItem("sage-onboarding-v1", JSON.stringify({status:"skipped", reason:"browser-test-fixture"})); } catch {}'});
  await send('Runtime.enable');
  const errors = [];
  listeners.add(msg => {
    if (msg.sessionId !== sessionId) return;
    if (msg.method === 'Runtime.exceptionThrown') errors.push(msg.params.exceptionDetails?.exception?.description || msg.params.exceptionDetails?.text);
  });
  const p = {
    send, errors,
    // Subscribe to this page's DevTools events (used by the motion recorder).
    on(fn) { const h = msg => { if (msg.sessionId === sessionId) fn(msg); }; listeners.add(h); return () => listeners.delete(h); },
    async size(w, h, opts2 = {}) {
      width = w; height = h;
      await send('Emulation.setDeviceMetricsOverride', {width: w, height: h, deviceScaleFactor: opts2.dpr ?? dpr, mobile: opts2.mobile ?? mobile});
      await send('Emulation.setTouchEmulationEnabled', {enabled: opts2.mobile ?? mobile, maxTouchPoints: 5});
    },
    async media(features) { await send('Emulation.setEmulatedMedia', {features}); },
    async goto(url) {
      events.length = 0;
      await send('Page.navigate', {url});
      for (let i = 0; i < 200; i += 1) {
        if (events.some(e => e.method === 'Page.loadEventFired')) break;
        await sleep(25);
      }
      await sleep(120);
    },
    async eval(expression) {
      const r = await send('Runtime.evaluate', {expression, returnByValue: true, awaitPromise: true});
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
      return r.result.value;
    },
    async rect(selector) {
      return p.eval('(() => { const el = document.querySelector(' + JSON.stringify(selector) + '); if (!el) return null; const r = el.getBoundingClientRect(); return {x: r.x, y: r.y, w: r.width, h: r.height, bottom: r.bottom, right: r.right}; })()');
    },
    async click(selector) {
      const r = await p.rect(selector);
      if (!r) throw new Error('No element: ' + selector);
      await p.tap(r.x + r.w / 2, r.y + r.h / 2);
    },
    async tap(x, y) {
      await send('Input.dispatchMouseEvent', {type: 'mouseMoved', x, y});
      await send('Input.dispatchMouseEvent', {type: 'mousePressed', x, y, button: 'left', clickCount: 1, buttons: 1});
      await send('Input.dispatchMouseEvent', {type: 'mouseReleased', x, y, button: 'left', clickCount: 1});
      await sleep(80);
    },
    async drag(x1, y1, x2, y2, {steps = 12, hold = 0} = {}) {
      await send('Input.dispatchMouseEvent', {type: 'mouseMoved', x: x1, y: y1});
      await send('Input.dispatchMouseEvent', {type: 'mousePressed', x: x1, y: y1, button: 'left', clickCount: 1, buttons: 1});
      if (hold) await sleep(hold);
      for (let i = 1; i <= steps; i += 1) {
        await send('Input.dispatchMouseEvent', {type: 'mouseMoved', x: x1 + (x2 - x1) * i / steps, y: y1 + (y2 - y1) * i / steps, button: 'left', buttons: 1});
        await sleep(16);
      }
      await send('Input.dispatchMouseEvent', {type: 'mouseReleased', x: x2, y: y2, button: 'left', clickCount: 1});
      await sleep(120);
    },
    async type(text) { await send('Input.insertText', {text}); await sleep(60); },
    async key(key) {
      const code = {Enter: 13, ' ': 32, Tab: 9, ArrowRight: 39, ArrowLeft: 37, ArrowUp: 38, ArrowDown: 40}[key] || 0;
      const text = key === 'Enter' ? '\r' : key === ' ' ? ' ' : undefined;
      await send('Input.dispatchKeyEvent', {type: 'keyDown', key, code: key === ' ' ? 'Space' : key, windowsVirtualKeyCode: code, ...(text ? {text} : {})});
      await send('Input.dispatchKeyEvent', {type: 'keyUp', key, code: key === ' ' ? 'Space' : key, windowsVirtualKeyCode: code});
      await sleep(60);
    },
    async screenshot(file) {
      const {data} = await send('Page.captureScreenshot', {format: file.endsWith('.jpg') ? 'jpeg' : 'png', quality: file.endsWith('.jpg') ? 82 : undefined});
      fs.mkdirSync(path.dirname(file), {recursive: true});
      fs.writeFileSync(file, Buffer.from(data, 'base64'));
    },
    async close() { listeners.delete(onEvent); await browser.send('Target.closeTarget', {targetId}); }
  };
  await p.size(width, height, {mobile, dpr});
  if (reducedMotion) await p.media([{name: 'prefers-reduced-motion', value: 'reduce'}]);
  return p;
}

module.exports = {serve, launch, findChrome, sleep, ROOT};
