'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..','practice-phone'),read=n=>fs.readFileSync(path.join(root,n),'utf8');
test('all 104 iPhone and 108 Android lessons have unique objective icons',()=>{
 const C=require(path.join(root,'sage-catalog.js')),window={};
 const ctx=vm.createContext({window,document:{querySelectorAll:()=>[],getElementById:()=>null},location:{search:''}});
 for(const n of ['sage-icons.js','lessons-01-20.js','lessons-21-40.js','lessons-41-60.js','lessons-61-80.js','lessons-81-100.js','simulator-lessons.js','android-experience.js'])vm.runInContext(read(n),ctx);
 for(const [list,count] of [[C.iphoneCatalog(window.SageLessonSets,window.SageSimulatorLessons.rounds),104],[C.androidCatalog(window.SageAndroidLessonCatalog),108]]){
  assert.equal(list.length,count);assert.equal(new Set(list.map(l=>l.icon)).size,count);
  const svgs=list.map(l=>window.SageIcons.icon(l.icon));assert.equal(new Set(svgs).size,count);
  for(const l of list){assert.ok(window.SageIcons.names.includes(l.icon),l.title);assert.doesNotMatch(window.SageIcons.icon(l.icon),/undefined/);}
 }
});
test('the completed onboarding warmup does not appear on the learning path',()=>{
 const window={SageProfile:{profile:()=>({warmup:{id:'textsize',doneAt:1}})}};
 vm.runInNewContext(read('sage-hub-path.js'),{window});
 const view=window.SageHubPath({view:{},device:'iphone',everything:[],intros:[],lessons:[],topics:[],UNITS:[],stateOf:()=> 'new',C:{recommend:()=>null},topbar:()=>'',mascot:()=>'',headingId:'heading'});
 assert.doesNotMatch(view.learnView({status:{saved:new Map()},summary:{done:0}}),/sg-trailhead|data-node="warmup"|Your first lesson/);
 assert.equal(window.SageProfile.profile().warmup.doneAt,1);
});
test('phone cards choose immediately, including selecting the current phone',()=>{
 for(const here of ['iphone','android']){
  const handlers={},buttons=['iphone','android'].map(phone=>({dataset:{phone},attrs:{},setAttribute(k,v){this.attrs[k]=v},focus(){}}));
  const storage={},routes=[],opener={isConnected:true,focus(){this.focused=true}};
  const dialog={open:false,contains:t=>buttons.includes(t),querySelectorAll:()=>buttons,showModal(){this.open=true},close(){this.open=false},addEventListener(t,fn){handlers['dialog:'+t]=fn}};
  const document={documentElement:{dataset:{practiceDevice:here}},getElementById:id=>id==='deviceChoiceDialog'?dialog:opener,addEventListener(t,fn){handlers[t]=fn}};
  vm.runInNewContext(read('device-choice.js'),{window:{SageProfile:{saveProfile(p){storage.profile=p.device}}},document,localStorage:{getItem:k=>storage[k],setItem(k,v){storage[k]=v}},location:{search:'',hash:'',assign:u=>routes.push(u),replace:u=>routes.push(u)},URLSearchParams,queueMicrotask:fn=>fn()});
  const open=()=>handlers.click({target:{closest:()=>opener}}),pick=phone=>handlers['dialog:click']({target:{closest:()=>buttons.find(b=>b.dataset.phone===phone)}});
  open();assert.equal(dialog.open,true);assert.equal(buttons.find(b=>b.dataset.phone===here).attrs['aria-pressed'],'true');
  pick(here);assert.equal(dialog.open,false);assert.equal(opener.focused,true);assert.equal(routes.length,0);
  open();const other=here==='iphone'?'android':'iphone';pick(other);
  assert.equal(storage['sage-practice-device-v1'],other);assert.equal(storage.profile,other);assert.equal(routes[0],other==='android'?'./android.html':'./index.html?device=iphone');
 }
 for(const n of ['index.html','android.html']){
  const html=read(n).match(/<dialog id="deviceChoiceDialog"[\s\S]*?<\/dialog>/)[0];
  assert.equal((html.match(/data-phone="(?:iphone|android)"/g)||[]).length,2);assert.doesNotMatch(html,/Cancel|Use this phone|type="radio"/);
 }
});
