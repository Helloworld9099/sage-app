/* Shared deterministic launcher, DOM and app event fixtures. */
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm');
const script=(n)=>fs.readFileSync(path.join(path.join(__dirname,'..','..'),'practice-phone',n),'utf8');
const decode=x=>x.replace(/&(amp|lt|gt|quot|#39);/g,(_,m)=>({amp:'&',lt:'<',gt:'>',quot:'"','#39':"'"}[m]));
class El {
 constructor(tag,txt='',attrs={}){this.tag=tag;this.own=txt;this.attrs=attrs;this.children=[];this.l={};this.value=attrs.value||'';this.checked=Object.hasOwn(attrs,'checked');this.disabled=Object.hasOwn(attrs,'disabled');this.hidden=false;this.className=attrs.class||'';this.isConnected=true;const d={};this.classes={};this.style={setProperty(){},removeProperty(){}};this.classList={add:x=>{this.classes[x]=true},remove:x=>{delete this.classes[x]},contains:x=>this.classes[x]||this.className.split(' ').includes(x),toggle:(x,on)=>{this.classes[x]=on??!this.classes[x]}};for(const [k,v] of Object.entries(attrs))if(k.startsWith('data-'))d[k.slice(5).replace(/-([a-z])/g,(_,a)=>a.toUpperCase())]=v;this.dataset=new Proxy(d,{set:(values,key,v)=>{values[key]=v;this.attrs['data-'+String(key).replace(/[A-Z]/g,ch=>'-'+ch.toLowerCase())]=String(v);return true;}});}
 set innerHTML(s){
  const els=[this]; this.children=[];
  const voids=new Set(['input','br','img','hr','meta','link','source']);
  for(const tok of s.match(/<!--[\s\S]*?-->|<\/?[a-zA-Z][^>]*>|[^<]+/g)||[]){
   if(tok.startsWith('</')){els.pop();continue;}
   if(tok.startsWith('<!--'))continue;
   const m=tok.match(/^<(\w[\w-]*)([\s\S]*?)\/?>$/);
   if(m){const attrs={};for(const a of m[2].matchAll(/([:\w-]+)(?:="([^"]*)")?/g))attrs[a[1]]=decode(a[2]||'');
    const e=new El(m[1],'',attrs);els.at(-1).append(e);
    if(!voids.has(m[1])&&!tok.endsWith('/>'))els.push(e);
   }else els.at(-1).append(new El('#text',decode(tok)));
  }
 }
 set textContent(v){this.own=v;this.children=[];}
 get textContent(){return this.own+this.children.map(x=>x.textContent).join('');}
 get previousElementSibling(){const siblings=this.parent?.children.filter(x=>x.tag!=="#text")||[];return siblings[siblings.indexOf(this)-1];}
 get firstChild(){return this.children[0];}
 get firstElementChild(){return this.children.find(x=>x.tag!=='#text');}
 get childElementCount(){return this.children.filter(x=>x.tag!=='#text').length;}
 get spoken(){if(this.attrs['aria-hidden']==='true')return '';return [this.own,...this.children.map(x=>x.spoken)].filter(Boolean).join(' ');}
 get label(){return this.attrs['aria-label']||this.spoken.trim();}
 append(...nodes){for(const n of nodes){this.children.push(n);n.parent=this;n.parentNode=this;}}
 replaceChildren(...nodes){this.children=[];this.append(...nodes);}
 setAttribute(k,v){this.attrs[k]=v;}
 hasAttribute(k){return Object.hasOwn(this.attrs,k);}
 removeAttribute(k){delete this.attrs[k];}
 cloneNode(deep){const c=new El(this.tag,this.own,{...this.attrs});c.className=this.className;if(deep)c.append(...this.children.map(x=>x.cloneNode(true)));return c;}
 addEventListener(k,f){(this.l[k]??=[]).push(f);}
 getBoundingClientRect(){return {left:0,top:0,width:360,height:690};}
 focus(){}
 checkValidity(){if((this.type||this.attrs.type)!=='email')return true;const parts=Object.hasOwn(this.attrs,'multiple')?this.value.split(','):[this.value];return parts.every(part=>/^\S+@\S+\.\S+$/.test(part.trim()));}
 select(){this.selectionStart=0;this.selectionEnd=this.value.length;}
 play(){this.played=(this.played||0)+1;return Promise.resolve();}
 pause(){this.paused=true;}
 setSelectionRange(start,end){this.selectionStart=start;this.selectionEnd=end;}
 contains(el){return this===el||this.children.some(c=>c.contains(el));}
 get desc(){return this.children.flatMap(e=>[e,...e.desc]);}
 matches(q){
  const attr=q.match(/^\[([^=\]]+)(?:="?([^"\]]+)"?)?\]$/);
  if(attr)return attr[2]?this.attrs[attr[1]]===attr[2]:Object.hasOwn(this.attrs,attr[1]);
  if(q.startsWith('.'))return this.className.split(' ').includes(q.slice(1));
  return this.tag===q;
 }
 closest(q){return this.matches(q)?this:this.parent?.closest(q);}
 querySelectorAll(q){return this.desc.filter(e=>q.split(',').some(term=>{const words=term.trim().match(/\[[^\]]+\]|[^\s]+/g)||[];return e.matches(words.at(-1))&&(words.length===1||e.parent?.closest(words[0]));}));}
 querySelector(q){return this.querySelectorAll(q)[0];}
 hit(k){if(k==='click'&&this.attrs.type==='checkbox')this.checked=!this.checked;this.fire(k,{target:this,preventDefault(){}});}
 fire(k,event){this['on'+k]?.(event);(this.l[k]||[]).forEach(f=>f(event));if(['click','input','keydown'].includes(k))this.parent?.fire(k,event);}
}
const makeTest=({realShell=false}={})=>{
 let room, leaves=[];
 const storage=new Map(), subscribers={}, state={}, timers=new Map();let time=0, nextTimer=0;
 const advance=(ms)=>{const target=time+ms;
  while(true){const eligible=[...timers].filter(([,value])=>value.at<=target).sort((a,b)=>a[1].at-b[1].at)[0];
   if(!eligible)break; timers.delete(eligible[0]);time=eligible[1].at;eligible[1].fn();}
  time=target;
 }; const nodes=Object.fromEntries('androidWorkbench androidComplete androidDevice androidGuide androidMenu androidFeedback androidTransfer androidReturn androidGoal androidPhase androidSteps androidStepsLabel androidInstructions androidNext androidReal androidTitle'.split(' ').map(id=>[id,new El('div')]));
 let hitTarget;
 const document={elementFromPoint:()=>hitTarget,createElement:t=>new El(t),createElementNS:(_,t)=>new El(t),createTextNode:t=>new El('#text',t),getElementById:id=>nodes[id],querySelectorAll:()=>[]};
 const window={addEventListener:(t,f)=>(subscribers[t]??=[]).push(f),dispatchEvent:e=>subscribers[e.type]?.forEach(f=>f(e)),scrollTo(){},setInterval(){},setTimeout(fn,ms){const i=++nextTimer;timers.set(i,{fn,at:time+ms});return i;},clearTimeout(i){timers.delete(i);},SageAndroidPhone:{mount(){return{reset(){leaves=[];room=null;for(const k of Object.keys(state))delete state[k];}};}}};
 const ctx=vm.createContext({window,document,location:{search:''},module:{exports:{}},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},performance:{now:()=>1000+time},setInterval:()=>0,clearInterval:()=>{},CustomEvent:class{constructor(type,{detail}){this.type=type;this.detail=detail;}},Event:class{constructor(type){this.type=type;}}});
 for(const n of ['sage-catalog.js','android-media-samples.js','android-call-samples.js','android-comms.js','android-productivity.js','android-google.js','android-privacy.js','android-draft-samples.js','android-device-samples.js','android-accessible-scenes.js','android-workspace.js',...(realShell?['android-shell.js']:[]),'android-experience.js']){
  const contents=script(n);
  vm.runInContext(contents,ctx,{filename:n});
 }
 const events=[], notes=[];
 if(realShell)window.addEventListener('sage-android-action', e=>events.push(e.detail));
 function emit(type,d={}){const detail={type,...d};events.push(detail);window.dispatchEvent({type:'sage-android-action',detail});}
 function open(id,params={},keep=true){
  if(keep&&room)leaves.push([room.id,room.params]);
  const shell=new El('section');room={id,params,shell,back:null};
  window.SageAndroidApps[id].render(shell,{params,state:state[id]||={},open,back,emit,announce:m=>notes.push(m),onBack:f=>room.back=f});
  emit('app-open',{id});
 }
 function back(){if(room?.back?.()===true)return;const last=leaves.pop();if(last)open(...last,false);else room=null;}
 const home=()=>{leaves=[];room=null;};
 function control(label){
  const list=room.shell.desc.filter(x=>x.tag==='button');
  return list.find(e=>e.label===label||e.label.startsWith(label));
 }
 const click=label=>{const e=control(label);assert.ok(e,`No ${label} on ${room.id}: ${room.shell.desc.filter(x=>x.tag==='button').map(e=>e.label).join(',')}`);e.hit('click');};
 const progress=id=>window.SageAndroidProgress.get(id);
 const notPassed=()=>assert.equal(nodes.androidNext.hidden,true,'unexpectedly advanced the guided round');
 if(realShell){
   const device=nodes.androidDevice;
   const current=()=>{const entry=device.querySelector('.px-stage')?.firstElementChild;const shell=entry?.dataset.androidApp?entry:null;return {id:shell?.dataset.androidApp||'home',shell:shell||device};};
   const realControl=label=>current().shell.desc.find(e=>e.tag==='button'&&(e.label===label||e.label.startsWith(label)));
   const realClick=label=>{const e=realControl(label);assert.ok(e,`Missing ${label} in ${current().id}: ${current().shell.desc.filter(e=>e.tag==='button').map(e=>e.label).join(', ')}`);assert.ok(!e.disabled,'Control is disabled: '+label);e.hit('click');};
   return {open:id=>device.sageAndroid.open(id),back:()=>device.sageAndroid.back(),home:()=>device.sageAndroid.home(),click:realClick,control:realControl,
     progress,notPassed,window,nodes,events,notes,advance,setHit:e=>{hitTarget=e;},get room(){return current();}};
 }
 return {open,back,home,click,control,progress,notPassed,window,nodes,events,notes,get room(){return room;}};
};


module.exports={makeTest};
