'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const {serve,launch,findChrome,sleep}=require('./harness.cjs');
const skip=!findChrome()&&'Chrome not installed';
let server,origin,browser;
test.before(async()=>{if(skip)return;({server,origin}=await serve());browser=await launch();});
test.after(async()=>{await browser?.close();server?.close();});
const mock=`window.SpeechRecognition=class {constructor(){window.__recognizer=this;} start(){window.__starts=(window.__starts||0)+1;this.onstart?.();} abort(){window.__stops=(window.__stops||0)+1;} };window.__say=(text)=>{const result=[{transcript:text}];result.isFinal=true;window.__recognizer.onresult?.({resultIndex:0,results:[result]});};`;
async function open(device,mocked=true){
 const p=await browser.newPage({width:390,height:844,dpr:1});
 await p.send('Page.addScriptToEvaluateOnNewDocument',{source:mocked?mock:'delete window.SpeechRecognition; delete window.webkitSpeechRecognition;'});
 await p.goto(origin+(device==='android'?'/android.html?device=android':'/index.html?device=iphone')+'#learn');
 await sleep(180);
 return p;
}
for(const d of ['iphone','android']) test(d+' voice wake, recognized command, and real practice lesson navigation',{skip},async()=>{
 const p=await open(d);
 try{
 assert.equal(await p.eval('window.__starts||0'),0,'no microphone before opt-in');
 await p.click('[data-sg-voice-toggle]');
 assert.equal(await p.eval('document.querySelector("#sgVoicePanel").hidden'),false);
 await p.click('[data-voice-wake]');
 assert.equal(await p.eval('window.__starts'),1);
 assert.equal(await p.eval('document.querySelector("#sgVoicePanel").hidden'),true);
 await p.eval('__say("random conversation")');
 assert.equal(await p.eval('document.querySelector("#sgVoicePanel").hidden'),true);
 await p.eval('__say("Hey Sage")');
 assert.equal(await p.eval('document.querySelector("#sgVoicePanel").hidden'),false);
 await p.eval('__say("help me make text larger")');
 assert.equal(await p.eval('window.__stops'),1);
 const labels=await p.eval('[...document.querySelectorAll(".sg-voice-result")].map(x=>x.textContent)');
 assert.ok(labels.length>0);
 assert.match(labels[0],/text|display/i);
 await p.click('.sg-voice-result');
 await sleep(350);
 if(d==='iphone') assert.match(await p.eval('location.pathname+location.hash'),/lessons\.html#lesson-/);
 else assert.equal(await p.eval('document.querySelector("[data-sage-hub]").hidden'),true);
 assert.deepEqual(p.errors,[]);
 }finally{await p.close();}
});
test('voice denial and no recognizer retain typed fallback; closing aborts microphone',{skip},async()=>{
 const p=await open('iphone');
 try{
 await p.click('[data-sg-voice-toggle]');await p.eval('document.querySelector("[data-voice-talk]").click()');
 assert.equal(await p.eval('window.__starts'),1);
 await p.eval('__recognizer.onerror({error:"not-allowed"})');
 assert.match(await p.eval('document.querySelector("[data-voice-status]").textContent'),/denied/);
 await p.eval('document.querySelector("#sgVoiceQuery").value="send a photo";document.querySelector("[data-voice-form]").requestSubmit()');
 assert.ok(await p.eval('document.querySelectorAll(".sg-voice-result").length'));
 await p.click('[data-voice-close]');
 assert.equal(await p.eval('document.querySelector("#sgVoicePanel").hidden'),true);
 assert.equal(await p.eval('document.querySelector("#sgVoiceQuery").value'),'');
 assert.deepEqual(p.errors,[]);
 }finally{await p.close();}
 const other=await open('android',false);
 try{
 await other.click('[data-sg-voice-toggle]');
 assert.equal(await other.eval('document.querySelector("[data-voice-talk]").disabled'),true);
 await other.eval('document.querySelector("#sgVoiceQuery").value="send a photo";document.querySelector("[data-voice-form]").requestSubmit()');
 assert.ok(await other.eval('document.querySelectorAll(".sg-voice-result").length'));
 }finally{await other.close();}
});
test('native bridge uses permission gate, local recognition if available, and stops on background',{skip},async()=>{
 const p=await browser.newPage({width:390,height:844,dpr:1});
 const nativeMock=`window.__nativeStarts=0;window.__nativeStops=0;window.__permissionRequests=0;
 const speech={available:async()=>({available:true}),checkPermissions:async()=>({speechRecognition:"prompt"}),requestPermissions:async()=>{window.__permissionRequests++;return {speechRecognition:"granted"}},isOnDeviceRecognitionAvailable:async()=>({available:true}),start:opts=>{window.__nativeStarts++;window.__nativeOptions=opts;return new Promise(resolve=>{window.__nativeSay=t=>resolve({matches:[t]})})},stop:async()=>{window.__nativeStops++}};
 window.Capacitor={getPlatform:()=>"android",isPluginAvailable:n=>n==="SpeechRecognition",Plugins:{SpeechRecognition:speech,App:{addListener:async(n,cb)=>{if(n==="appStateChange")window.__background=()=>cb({isActive:false});return {remove:async()=>{}};}}}};`;
 await p.send('Page.addScriptToEvaluateOnNewDocument',{source:nativeMock});
 await p.goto(origin+'/android.html?device=android#learn');
 await sleep(200);
 try{
 assert.equal(await p.eval('__nativeStarts'),0);
 await p.eval('document.querySelector("[data-sg-voice-toggle]").click();document.querySelector("[data-voice-wake]").click()');
 await sleep(120);
 assert.equal(await p.eval('__permissionRequests'),1);
 assert.equal(await p.eval('__nativeOptions.useOnDeviceRecognition'),true);
 await p.eval('__nativeSay("Hey Sage")');
 await sleep(800);
 assert.equal(await p.eval('__nativeStarts'),2);
 await p.eval('__nativeSay("help me send a photo")');
 await sleep(100);
 assert.ok(await p.eval('document.querySelectorAll(".sg-voice-result").length'));
 assert.equal(await p.eval('location.hash'),'#learn','transcript stays out of URL');
 await p.eval('document.querySelector("[data-voice-talk]").click()'); await sleep(100);
 await p.eval('__background()'); await sleep(100);
 assert.equal(await p.eval('__nativeStops'),1);
 assert.equal(await p.eval('document.querySelector("#sgVoicePanel").hidden'),true);
 assert.equal(await p.eval('document.querySelector("#sgVoiceQuery").value'),'');
 assert.deepEqual(p.errors,[]);
 }finally{await p.close();}
});
