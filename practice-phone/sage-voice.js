/* Foreground-only, opt-in voice shortcut to existing SAGE lessons.
   Uses the browser's recognizer when available; text never requires a mic. */
(() => {
  'use strict';
  const hub = document.querySelector('[data-sage-hub]');
  const api = window.SageHub;
  if (!hub || !api) return;
  const cap = window.Capacitor;
  const isNative = ['android','ios'].includes(cap?.getPlatform?.());
  const native = isNative && cap.isPluginAvailable?.('SpeechRecognition')
    ? (cap.Plugins?.SpeechRecognition || cap.registerPlugin?.('SpeechRecognition')) : null;
  // Native recognition is a bounded one-shot session, not a device-wide
  // hotword listener. Prefer local recognition if the OS supports the locale.
  let nativeStopPending = Promise.resolve();
  class NativeSpeech {
    async start() {
      this.cancelled = false;
      this.running = false;
      try {
        await nativeStopPending;
        if (this.cancelled) return;
        const {available} = await native.available();
        if (this.cancelled) return;
        if (!available) {this.onerror?.({error:'service-not-allowed'}); return;}
        let p = await native.checkPermissions();
        if (this.cancelled) return;
        if (p.speechRecognition !== 'granted') p = await native.requestPermissions();
        if (this.cancelled) return;
        if (p.speechRecognition !== 'granted') {this.onerror?.({error:'not-allowed'}); return;}
        let local = false;
        try {local = (await native.isOnDeviceRecognitionAvailable({language:this.lang})).available === true;} catch {}
        if (this.cancelled) return;
        this.running = true;
        this.onstart?.();
        const {matches} = await native.start({language:this.lang, maxResults:1, popup:false, partialResults:false, useOnDeviceRecognition:local, contextualStrings:['Hey Sage']});
        this.running = false;
        if (this.cancelled) return;
        if (matches?.[0]) {
          const result=[{transcript:matches[0]}]; result.isFinal=true;
          this.onresult?.({resultIndex:0, results:[result]});
        }
        if (!this.cancelled) this.onend?.();
      } catch {this.running=false; if(!this.cancelled) this.onerror?.({error:'network'});}
    }
    abort() {
      this.cancelled=true;
      if(this.running) {this.running=false; nativeStopPending=Promise.resolve(native.stop()).catch(()=>{});}
    }
  }
  const Speech = native ? NativeSpeech : (isNative ? null : window.SpeechRecognition || window.webkitSpeechRecognition);
  const panel = document.createElement('section');
  panel.id = 'sgVoicePanel';
  panel.className = 'sg-voice-panel';
  panel.hidden = true;
  panel.setAttribute('role','dialog');
  panel.setAttribute('aria-label','Hey Sage');
  panel.innerHTML = `<header class="sg-voice-head"><span class="sg-voice-orb" aria-hidden="true">${window.SageMascot?.svg({mood:'idle',size:44}) || '🌿'}</span><div><strong>Hey Sage</strong><span data-voice-status role="status" aria-live="polite">How can I help?</span></div><button type="button" data-voice-close aria-label="Close Sage assistant">×</button></header>
    <form data-voice-form><label for="sgVoiceQuery">What do you want to learn?</label><div class="sg-voice-input"><input id="sgVoiceQuery" maxlength="120" autocomplete="off" placeholder="How do I send a photo?"><button type="submit">Go</button></div></form>
    <div data-voice-results aria-live="polite"></div>
    <div class="sg-voice-actions"><button type="button" data-voice-talk>Speak now</button><button type="button" data-voice-wake>Enable “Hey Sage”</button></div>
    <p class="sg-voice-disclosure">Voice is optional. Your speech service may process audio online. Sage doesn’t save recordings or transcripts. Listening works only while this page is open.</p>`;
  document.body.append(panel);
  const standby = document.createElement('div');
  standby.className = 'sg-voice-standby';
  standby.hidden = true;
  standby.innerHTML = '<span role="status">Listening for “Hey Sage”</span><button type="button" aria-label="Stop Hey Sage listening">Stop</button>';
  document.body.append(standby);
  const q = panel.querySelector('#sgVoiceQuery');
  const status = panel.querySelector('[data-voice-status]');
  const results = panel.querySelector('[data-voice-results]');
  const wakeBtn = panel.querySelector('[data-voice-wake]');
  const talkBtn = panel.querySelector('[data-voice-talk]');
  let recognition = null, mode = '', waiting = false, timer = 0, restart = 0, generation = 0;
  const visible = () => !document.hidden && !hub.hidden && hub.getAttribute('aria-hidden') !== 'true';
  const buttons = () => [...hub.querySelectorAll('[data-sg-voice-toggle]')];
  function sync() {
    for (const b of buttons()) {
      b.setAttribute('aria-expanded', String(!panel.hidden));
      b.setAttribute('aria-pressed', String(Boolean(mode)));
      b.classList.toggle('is-listening', Boolean(mode));
      b.setAttribute('aria-label', mode ? 'Hey Sage: microphone enabled' : 'Hey Sage voice assistant');
    }
    standby.hidden = !(mode === 'wake' && panel.hidden);
    talkBtn.disabled = !Speech;
    wakeBtn.disabled = !Speech;
    talkBtn.textContent = mode ? 'Stop listening' : 'Speak now';
    wakeBtn.textContent = mode === 'wake' ? 'Waiting for Hey Sage' : 'Enable “Hey Sage”';
  }
  function stop(message) {
    generation++;
    clearTimeout(timer); clearTimeout(restart);
    const old = recognition;
    recognition = null; mode = ''; waiting = false;
    if (old) { old.onend = old.onresult = old.onerror = old.onstart = null; try {old.abort();} catch {} }
    if (message) status.textContent = message;
    sync();
  }
  function open(message) {
    if (!visible()) return;
    panel.hidden = false;
    if (message) status.textContent = message;
    sync();
  }
  function close(focus = true) {
    stop('How can I help?'); panel.hidden = true; q.value = ''; results.replaceChildren(); sync();
    if (focus && visible()) buttons()[0]?.focus();
  }
  function search(text) {
    const query = String(text || '').trim().slice(0, 120);
    if (!query) return;
    stop('Here’s what I found'); open(); q.value = query;
    results.replaceChildren();
    const match = api.voiceSearch(query);
    const title = document.createElement('p');
    title.textContent = match.lessons.length ? (match.exact ? 'Choose a practice lesson' : 'These are the closest lessons') : 'I don’t have a matching lesson yet. Try different words.';
    results.append(title);
    for (const l of match.lessons) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'sg-voice-result'; b.textContent = l.title;
      b.addEventListener('click', () => { close(false); api.voiceStart(l.key); });
      results.append(b);
    }
  }
  const wakePattern = /^\s*(?:(?:hey|hi|okay|ok)\s+)?sage\b[\s,!.?:-]*/i;
  function hear(text) {
    const utterance = String(text || '').trim();
    if (!utterance || !visible() || !mode) return;
    if (mode === 'wake' && !waiting) {
      if (!wakePattern.test(utterance)) return;
      waiting = true;
      const command = utterance.replace(wakePattern,'').trim();
      if (command) search(command);
      else { open('I’m listening…'); status.textContent = 'What can I help you with?'; }
      return;
    }
    const command = utterance.replace(wakePattern,'').trim();
    if (command) search(command);
  }
  function listen(kind) {
    if (!Speech || !visible()) {open('Voice is unavailable here. Type your question instead.'); return;}
    stop(); mode = kind; waiting = kind === 'talk';
    if (kind === 'wake') {panel.hidden = true; status.textContent = 'Listening for Hey Sage';}
    else open('Starting microphone…');
    sync();
    const token = generation;
    timer = setTimeout(() => {stop('Listening timed out. Tap Speak now to try again.'); if (visible()) open();}, 60000);
    function start() {
      if (token !== generation || !mode || !visible()) return;
      let r;
      try {r = new Speech();} catch {stop('Voice is unavailable here. Type your question instead.'); open(); return;}
      recognition = r; r.lang = 'en-US'; r.continuous = kind === 'wake'; r.interimResults = false; r.maxAlternatives = 1;
      r.onstart = () => {if(token===generation && waiting) status.textContent='I’m listening…';};
      r.onresult = e => {if(token!==generation)return; for(let i=e.resultIndex;i<e.results.length;i++){if(e.results[i].isFinal){hear(e.results[i][0].transcript); if(token!==generation)break;}}};
      r.onerror = e => {
        if(token!==generation)return;
        if (e.error === 'no-speech' && kind === 'wake') return;
        stop(e.error === 'not-allowed' || e.error === 'service-not-allowed' ? 'Microphone access was denied. You can type instead.' : 'Voice unavailable. Try again or type your question.');
        open();
      };
      r.onend = () => {
        if(token!==generation)return;
        recognition=null;
        if(kind==='wake' && visible() && (!native || waiting)) restart=setTimeout(start,native ? 600 : 300);
        else {stop('Try speaking again or type your question.'); open();}
      };
      try {r.start();} catch {stop('Could not start voice. Type your question instead.'); open();}
    }
    start();
  }
  hub.addEventListener('click', e => {
    if (!e.target.closest('[data-sg-voice-toggle]')) return;
    if (mode) {stop('Microphone off'); open();} else if(panel.hidden) open(Speech ? 'How can I help?' : 'Voice is unavailable here. Type your question instead.'); else close();
  });
  panel.querySelector('[data-voice-close]').addEventListener('click',()=>close());
  standby.querySelector('button').addEventListener('click',()=>{stop('Microphone off');open();});
  talkBtn.addEventListener('click',()=>mode ? stop('Microphone off') : listen('talk'));
  wakeBtn.addEventListener('click',()=>mode ? stop('Microphone off') : listen('wake'));
  panel.querySelector('[data-voice-form]').addEventListener('submit',e=>{e.preventDefault();search(q.value);});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&(!panel.hidden||mode)){e.preventDefault();close();}});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)close(false);});
  window.addEventListener('pagehide',()=>close(false));
  if (isNative) {
    const app = cap.Plugins?.App || cap.registerPlugin?.('App');
    Promise.resolve(app?.addListener?.('appStateChange', state => {if(!state.isActive)close(false);})).catch(()=>{});
  }
  new MutationObserver(()=>{if(!visible())close(false);else sync();}).observe(hub,{attributes:true,attributeFilter:['hidden','aria-hidden']});
  // Hub re-renders header controls. Update only on structural changes, avoiding a mutation loop.
  const view=hub.querySelector('#sgView');
  if(view) new MutationObserver(sync).observe(view,{childList:true});
  if(!Speech) status.textContent='Voice is unavailable here. Type your question instead.';
  sync();
})();
