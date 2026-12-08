/* Practice-only Clock: page memory and synthesized audio. No device APIs, notification, or network. */
(() => {
'use strict';

const titles = {world:'World Clock',alarm:'Alarms',watch:'Stopwatch',timer:'Timers'};
const glyphs = {
 world:'<circle cx="12" cy="12" r="8.8"/><path d="M3.5 12h17M12 3.2c4.8 4.4 4.8 13.2 0 17.6-4.8-4.4-4.8-13.2 0-17.6Z"/>',
 alarm:'<circle cx="12" cy="13" r="7.5"/><path d="M12 8.6v4.6l2.7 2M4 5l3-2m10 0 3 2M7 19l-2 2m12-2 2 2"/>',
 watch:'<circle cx="12" cy="13" r="7.5"/><path d="M12 5.5V2.5m-2 0h4m3.8 4.6 1.4-1.4M12 9v4l2.5 1.5"/>',
 timer:'<path d="M12 3a9 9 0 1 1-7.8 4.5M12 7v5l3 2"/><path d="M3.5 3.5v5h5"/>'
};
const songs = {
 morning:{name:'Morning Light',notes:[523.25,659.25,783.99,659.25,880,783.99],step:.22,type:'sine'},
 waves:{name:'Ocean Bells',notes:[392,523.25,587.33,698.46,587.33,523.25],step:.29,type:'sine'},
 spark:{name:'Bright Chimes',notes:[660,880,660,988,880,660,988],step:.18,type:'triangle'},
 none:{name:'None',notes:[]}
};
const cities = Object.freeze({
 Cupertino:'America/Los_Angeles',Denver:'America/Denver',Chicago:'America/Chicago',
 'New York':'America/New_York',Toronto:'America/Toronto','Mexico City':'America/Mexico_City',
 'São Paulo':'America/Sao_Paulo',London:'Europe/London',Paris:'Europe/Paris',Berlin:'Europe/Berlin',
 Rome:'Europe/Rome',Cairo:'Africa/Cairo',Lagos:'Africa/Lagos',Dubai:'Asia/Dubai',Mumbai:'Asia/Kolkata',
 Singapore:'Asia/Singapore',Beijing:'Asia/Shanghai','Hong Kong':'Asia/Hong_Kong',Seoul:'Asia/Seoul',
 Tokyo:'Asia/Tokyo',Sydney:'Australia/Sydney',Auckland:'Pacific/Auckland',Honolulu:'Pacific/Honolulu'
});
const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const fullDays = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const defaultAlarm = {time:'07:30',label:'Alarm',song:'morning',days:[],on:true};
let screen,paint,context,voices=[],audioEpoch=0,tab='alarm',view='',edit=false,draft=null,counter=1,citiesEdit=false;
let selected=['Cupertino','New York'];
let alarms=[{...defaultAlarm,id:counter,due:nextAlarm(defaultAlarm)}], alert=null, notice='';
let clock={base:0,from:null,laps:[]};
let timer={entered:[0,1,0],label:'',song:'waves',left:null,end:null,ended:false};
let timerReturnTab='alarm', recentTimers=[], timerDrag=null, wheelDeltas=[0,0,0];
let lastCityMinute=-1;
const formats=new Map();
const safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const pad=(n,w=2)=>String(n).padStart(w,'0');
const button=(action,body,{label='',className='',value='',disabled=false,attrs=''}={}) =>
  '<button type="button" data-clock="'+action+'"'+(value!==''?' data-value="'+safe(value)+'"':'')+
  (label?' aria-label="'+safe(label)+'"':'')+' class="'+className+'"'+(disabled?' disabled':'')+(attrs?' '+attrs:'')+'>'+body+'</button>';
const svg=name=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+glyphs[name]+'</svg>';
const formatAlarm=value=>{
 const [h,m]=value.split(':').map(Number);
 return [String(h%12||12)+':'+pad(m),h>=12?'PM':'AM'];
};
function nextAlarm(a,after=Date.now()){
 const [h,m]=a.time.split(':').map(Number);
 for(let i=0;i<8;i++){
  const when=new Date(after);
  when.setDate(when.getDate()+i);when.setHours(h,m,0,0);
  if(when.getTime()>after&&(!a.days.length||a.days.includes(when.getDay())))return when.getTime();
 }
 return Infinity;
}
function unlockAudio(){
 try {
  const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
  context??=new C();context.resume().catch(()=>{});
 }catch{}
}
function stopSound(){
 audioEpoch++;
 for(const voice of voices){try{voice.stop();}catch{} try{voice.disconnect();}catch{}}
 voices=[];
}
function playSong(key,{fromGesture=false}={}){
 stopSound();
 const epoch=audioEpoch;
 if(fromGesture)unlockAudio();
 if(!context || !Object.hasOwn(songs,key) || key==='none')return;
 function play(){
  if(epoch!==audioEpoch||!current()||document.hidden||context.state!=='running')return;
  const {notes,step,type}=songs[key], t=context.currentTime+.025;
  for(const [i,freq] of notes.entries()){
   const gain=context.createGain(), osc=context.createOscillator(), start=t+i*step;
   gain.gain.setValueAtTime(.0001,start);
   gain.gain.exponentialRampToValueAtTime(.085,start+.022);
   gain.gain.exponentialRampToValueAtTime(.0001,start+.21);
   osc.frequency.value=freq;osc.type=type;
   osc.connect(gain);gain.connect(context.destination);osc.start(start);osc.stop(start+.22);
   voices.push(osc);osc.onended=()=>{osc.disconnect();gain.disconnect();voices=voices.filter(v=>v!==osc);};
  }
 }
 if(fromGesture&&context.state!=='running')context.resume().then(play).catch(()=>{});
 else play();
}
function liveTime(city,now=new Date()){
 let format=formats.get(city);
 if(!format&&Object.hasOwn(cities,city)){
  format=new Intl.DateTimeFormat('en-US',{hour:'numeric',minute:'2-digit',hour12:true,timeZone:cities[city]});
  formats.set(city,format);
 }
 return format?.format(now)||'—';
}
function values(ms,showHours=false){
 const cs=Math.floor(Math.max(0,ms)/10), seconds=Math.floor(cs/100), h=Math.floor(seconds/3600);
 const main=showHours||h?pad(h)+':'+pad(Math.floor(seconds/60)%60)+':'+pad(seconds%60):pad(Math.floor(seconds/60))+':'+pad(seconds%60);
 return [main,pad(cs%100)];
}
function count(ms){
 const s=Math.ceil(Math.max(0,ms)/1000),h=Math.floor(s/3600);
 return (h?pad(h)+':':'')+pad(Math.floor(s/60)%60)+':'+pad(s%60);
}
const elapsed=()=>clock.base+(clock.from===null?0:Math.max(0,performance.now()-clock.from));
const remaining=()=>timer.end===null?(timer.left??0):Math.max(0,timer.end-Date.now());
function current(){return screen?.querySelector('.pc-clock');}
function alarmList(){
 const rows=alarms.map(a=>{
  const [time,ampm]=formatAlarm(a.time);
  const repeat=a.days.length?(a.days.length===7?'Every day':a.days.map(d=>days[d]).join(', ')):'';
  const text='<span class="pc-time"><span>'+time+'</span> <small>'+ampm+'</small></span><span class="pc-name">'+safe(a.label)+(repeat?' · '+repeat:'')+'</span>';
  return '<div class="pc-alarm-row">'+button('openAlarm',text,{value:a.id,label:'Edit '+a.label+' at '+time+' '+ampm,className:'pc-alarm-main'})+
   (edit?button('removeAlarm','Delete',{value:a.id,className:'pc-danger pc-small',label:'Delete '+a.label+' at '+time+' '+ampm}):
    button('toggleAlarm','<span aria-hidden="true"></span>',{value:a.id,label:(a.label+' at '+time+' '+ampm),className:'pc-switch',attrs:'role="switch" aria-checked="'+a.on+'"'}))+'</div>';
 }).join('');
 return '<p class="pc-muted pc-section-label">Other</p>'+ (rows||'<p class="pc-muted">No alarms yet.</p>')+
  '<p class="pc-muted pc-note">Alarms are for practice only. Nothing is scheduled on your phone.</p>';
}
function editingAlarm(){
 const a=draft;
 return '<form data-clock-form="alarm"><label class="pc-form-row pc-time-entry"><span>Time</span><input type="time" data-clock-input="alarmTime" value="'+safe(a.time)+'" required></label>'+
  '<div class="pc-group"><span class="pc-group-title">Repeat</span><div class="pc-days">'+days.map((d,i)=>
    button('alarmDay',d,{value:String(i),label:fullDays[i],attrs:'aria-pressed="'+a.days.includes(i)+'"'})).join('')+'</div></div>'+
  '<label class="pc-form-row"><span>Label</span><input maxlength="48" type="text" data-clock-input="alarmLabel" value="'+safe(a.label)+'" placeholder="Alarm"></label>'+
  button('openSounds','<span>Sound</span><span>'+songs[a.song].name+' ›</span>',{className:'pc-form-row pc-full'})+
  '<div class="pc-bottom-actions">'+button('tryAlarm','Try alarm now',{className:'pc-pill'})+'<button class="pc-pill pc-okay" type="submit">Save</button></div>'+
  '<p class="pc-muted pc-note">Practice alarms only play here while this page is visible.</p></form>';
}
function editingSound(){
 return '<p class="pc-muted pc-section-label">Sample songs</p><p class="pc-muted">Pick a song and tap Preview to hear it. These are built-in samples, not your Music library.</p>'+
   Object.entries(songs).map(([key,song])=>'<div class="pc-sound-row">'+
   button('selectSound','<span>'+song.name+'</span>'+(draft.song===key?'<span aria-hidden="true">✓</span>':''),{value:key,className:'pc-choice',attrs:'aria-pressed="'+(draft.song===key)+'"'})+
   (key==='none'?'':button('previewSound','Preview',{value:key,className:'pc-small pc-accent',label:'Preview '+song.name}))+'</div>').join('');
}
function cityList(query=''){
 const matching=Object.keys(cities).filter(n=>n.toLowerCase().includes(query.trim().toLowerCase())&&!selected.includes(n)).sort((a,b)=>a.localeCompare(b,'en'));
 return matching.map(city=>button('addCity',safe(city)+' <span aria-hidden="true">+</span>',{label:'Add '+city,className:'pc-full pc-form-row',value:city})).join('')||'<p class="pc-muted">No available cities match.</p>';
}
function world(){
 if(view==='cities')return '<label class="pc-search"><span aria-hidden="true">⌕</span><input type="search" data-clock-input="citySearch" placeholder="Search for a city" aria-label="Search for a city" autocomplete="off"></label><div class="pc-city-results">'+cityList()+'</div>';
 return selected.map(city=>'<div class="pc-world-row"><span class="pc-city">'+safe(city)+'</span><time data-clock-city="'+safe(city)+'">'+safe(liveTime(city))+
  '</time>'+(citiesEdit?button('removeCity','Remove',{className:'pc-small pc-danger',value:city,label:'Remove '+city}):'')+'</div>').join('')+
  (selected.length?'':'<p class="pc-muted">Tap Add city to start your list.</p>')+
  '<p class="pc-muted pc-note">Local times use each city’s time zone.</p>';
}
function watch(){
 const [main,partial]=values(elapsed());
 const running=clock.from!==null;
 const laps=clock.laps.map((lap,i)=>{
  const [txt,cs]=values(lap.delta);
  return '<li><span>Lap '+(i+1)+'</span><span>'+txt+'.'+cs+'</span></li>';
 }).reverse().join('');
 return '<div class="pc-chronometer" aria-label="Elapsed time"><span data-pc-watch-main>'+main+'</span><span data-pc-watch-partial>.'+partial+'</span></div>'+
  '<div class="pc-controls">'+(running?button('lap','Lap',{className:'pc-circle',disabled:clock.laps.length>=99}):button('watchReset','Reset',{className:'pc-circle',disabled:clock.base===0}))+
  (running?button('watchStop','Stop',{className:'pc-circle pc-stop'}):button('watchStart','Start',{className:'pc-circle pc-start'}))+'</div>'+
  (laps?'<ol class="pc-laps" aria-label="Recorded laps">'+laps+'</ol>':'<p class="pc-muted pc-note">Lap times appear here after you start.</p>');
}
const wheelUnits=['hours','min','sec'];
const wheelNames=['Hours','Minutes','Seconds'];
const wheelMax=[23,59,59];
const wheelOffsets=[-3,-2,-1,0,1,2,3];
const wrapWheel=(n,i)=>((n%(wheelMax[i]+1))+wheelMax[i]+1)%(wheelMax[i]+1);
const triangle='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.4c0-.8.8-1.3 1.5-.9L21 11c.7.4.7 1.6 0 2L8.5 20.5c-.7.4-1.5-.1-1.5-.9z" fill="currentColor"/></svg>';
const cross='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
function wheelSlots(i){
 return wheelOffsets.map(offset=>'<span aria-hidden="true" class="pc-wheel-slot" data-offset="'+offset+'"><span class="pc-wheel-num">'+
  wrapWheel(timer.entered[i]+offset,i)+'</span>'+(offset===0?'<span class="pc-wheel-unit">'+wheelUnits[i]+'</span>':'')+'</span>').join('');
}
function wheel(i){
 return '<div class="pc-wheel" data-clock-wheel="'+i+'" tabindex="0" role="spinbutton" aria-label="'+wheelNames[i]+'" aria-valuemin="0" aria-valuemax="'+
  wheelMax[i]+'" aria-valuenow="'+timer.entered[i]+'">'+wheelSlots(i)+'</div>';
}
const timerIsSetup=()=>!view&&tab==='timer'&&timer.end===null&&timer.left===null&&!timer.ended;
function timerPage(){
 const running=timer.end!==null, active=running||timer.left!==null||timer.ended;
 if(active)return '<div class="pc-ring"><div><div class="pc-count" data-pc-count>'+count(remaining())+'</div>'+
  '<div class="pc-muted">'+safe(timer.ended?'Timer finished':(timer.label||'Timer'))+'</div></div></div>'+
  '<div class="pc-controls">'+button('timerClear',timer.ended?'Done':'Cancel',{className:'pc-circle'})+
  (timer.ended?button('timerAgain','Repeat',{className:'pc-circle pc-start'}):running?button('timerPause','Pause',{className:'pc-circle pc-pause'}):
   button('timerResume','Resume',{className:'pc-circle pc-start'}))+'</div>';
 return '<form id="pc-timer-form" data-clock-form="timer"><div class="pc-wheels" role="group" aria-label="Timer duration">'+[0,1,2].map(wheel).join('')+'</div>'+
  '<div class="pc-timer-settings"><label class="pc-timer-setting"><span>Label</span><input type="text" maxlength="48" placeholder="Timer" data-clock-input="timerLabel" value="'+safe(timer.label)+'"></label>'+
  '<label class="pc-timer-setting"><span>When Timer Ends</span><select data-clock-input="timerSound">'+Object.entries(songs).map(([key,s])=>'<option value="'+key+'"'+(timer.song===key?' selected':'')+'>'+s.name+'</option>').join('')+'</select><span class="pc-timer-chevron" aria-hidden="true">›</span></label></div></form>'+
  '<div class="pc-timer-presets"><h3>Presets</h3><div>'+[1,2,3,4].map(n=>button('timerPreset','<span>'+n+'</span><small>MIN</small>',{value:n,className:'pc-timer-preset',label:'Start '+n+' minute timer'})).join('')+'</div></div>'+
  (recentTimers.length?'<div class="pc-timer-recents"><h3>Recents</h3>'+recentTimers.map((r,i)=>'<div class="pc-timer-recent">'+
   '<div><span>'+count(r.duration)+'</span><small>'+safe(r.label||'Timer')+'</small></div>'+
   button('timerRecent',triangle,{value:i,className:'pc-timer-recent-play',label:'Start recent timer: '+(r.label||count(r.duration))})+'</div>').join('')+'</div>':'');
}
function render(){
 const timerSetup=timerIsSetup();
 const title=view==='alarm'?(draft.id?'Edit Alarm':'Add Alarm'):view==='sounds'?'Sound':view==='cities'?'Add City':titles[tab];
 const actionLabel=tab==='alarm'?'Add alarm':'Add city';
 let head='', left='',right='';
 if(view){
  left=button('back',view==='sounds'?'‹ Alarm':'Cancel',{className:'pc-accent',label:view==='sounds'?'Back to alarm':'Cancel'});
  if(view==='sounds')right=button('back','Done',{className:'pc-accent',label:'Done selecting a sound'});
 }else if(tab==='alarm'||tab==='world'){
  const e=tab==='alarm'?edit:citiesEdit;
  left=button('edit',e?'Done':'Edit',{className:'pc-accent'});
  right=button('add','+',{className:'pc-accent pc-plus',label:actionLabel});
 }
 head=timerSetup?'<div class="pc-timer-toolbar">'+
  button('timerBack',cross,{label:'Close timer setup',className:'pc-timer-tool'})+'<h2 tabindex="-1">Timer</h2>'+
  '<button type="submit" form="pc-timer-form" aria-label="Start timer" class="pc-timer-tool pc-timer-play">'+triangle+'</button></div>':
  '<div class="pc-toolbar">'+(left||'<span></span>')+(right||'<span></span>')+'</div><h2 tabindex="-1">'+title+'</h2>';
 const content=view==='alarm'?editingAlarm():view==='sounds'?editingSound():tab==='world'?world():tab==='alarm'?alarmList():tab==='watch'?watch():timerPage();
 const tabs=view||timerSetup?'':'<nav class="pc-tabs" aria-label="Clock views">'+Object.entries(titles).map(([k,t])=>button('tab',svg(k)+'<span>'+t+'</span>',{
  value:k,label:t,attrs:'aria-pressed="'+(tab===k)+'"'
 })).join('')+'</nav>';
 const alertHtml=alert?'<div class="pc-alert" role="status"><strong>'+safe(alert.label)+'</strong><span>'+safe(alert.text)+'</span>'+
  button('dismissAlert','Dismiss',{className:'pc-pill'})+'</div>':'';
 return '<section class="pc-clock'+(timerSetup?' pc-timer-sheet':'')+'" aria-label="Practice Clock">'+head+alertHtml+'<div class="pc-content">'+content+
  '<p class="pc-notice" role="status">'+safe(notice)+'</p></div>'+tabs+'</section>';
}
function refresh(preferred=''){
 if(!current())return;
 paint(false);lastCityMinute=-1;
 const root=current();
 if(preferred){(root?.querySelector(preferred)||root?.querySelector('h2'))?.focus({preventScroll:true});}
}
function back(){
 if(!current())return false;
 if(timerIsSetup()){tab=timerReturnTab;notice='';refresh('[data-clock="tab"][aria-pressed="true"]');return true;}
 if(!view)return false;
 notice='';stopSound();
 if(view==='sounds'){view='alarm';refresh('[data-clock="openSounds"]');}
 else {view='';draft=null;refresh('[data-clock="add"]');}
 return true;
}
function openTimers(){
 stopSound();
 if(tab!=='timer')timerReturnTab=tab;
 tab='timer';view='';draft=null;notice='';edit=citiesEdit=false;
}
function runTimer(duration){
 if(!(duration>0)){notice='Enter a timer duration greater than zero.';return false;}
 unlockAudio();timer.left=duration;timer.end=Date.now()+duration;timer.ended=false;return true;
}
function enteredMs(){return (timer.entered[0]*3600+timer.entered[1]*60+timer.entered[2])*1000;}
function startNewTimer(){
 const duration=enteredMs();
 if(!runTimer(duration))return false;
 const record={duration,label:timer.label.trim(),song:timer.song,entered:timer.entered.slice()};
 recentTimers=[record,...recentTimers.filter(r=>r.duration!==record.duration||r.label!==record.label||r.song!==record.song)].slice(0,4);
 return true;
}
function onClick(event){
 const target=event.target.closest('[data-clock]');
 if(!target||!target.closest('.pc-clock')||target.closest('[inert]')||target.disabled)return;
 const {clock:action,value}=target.dataset;
 const a=alarms.find(x=>String(x.id)===value);
 const fallback='[data-clock="'+action+'"]';
 let focus=fallback;
 notice='';
 switch(action){
  case 'tab':
   if(!Object.hasOwn(titles,value))return;
   if(value==='timer'&&tab!=='timer')timerReturnTab=tab;
   tab=value;edit=citiesEdit=false;view='';focus=timerIsSetup()?'h2':'[data-clock="tab"][aria-pressed="true"]';stopSound();break;
  case 'edit':if(tab==='alarm')edit=!edit;else if(tab==='world')citiesEdit=!citiesEdit;break;
  case 'add':
   if(tab==='alarm'){draft={...defaultAlarm,id:null,days:[]};view='alarm';focus='[data-clock-input="alarmTime"]';}
   else if(tab==='world'){view='cities';focus='[data-clock-input="citySearch"]';}
   else return;
   break;
  case 'back':back();return;
  case 'openAlarm':if(!a)return;draft={...a,days:a.days.slice()};view='alarm';focus='[data-clock-input="alarmTime"]';break;
  case 'removeAlarm':if(!a)return;alarms=alarms.filter(x=>x!==a);focus='[data-clock="edit"]';break;
  case 'toggleAlarm':
   if(!a)return;a.on=!a.on;a.due=a.on?nextAlarm(a):Infinity;
   if(a.on)unlockAudio();
   focus='[data-clock="toggleAlarm"][data-value="'+a.id+'"]';break;
  case 'openSounds':if(!draft)return;view='sounds';focus='[data-clock="selectSound"][aria-pressed="true"]';break;
  case 'alarmDay':
   if(!draft||!/^\d$/.test(value)||Number(value)>6)return;
   draft.days=draft.days.includes(Number(value))?draft.days.filter(d=>d!==Number(value)):[...draft.days,Number(value)].sort();
   focus='[data-clock="alarmDay"][data-value="'+value+'"]';break;
  case 'selectSound':
   if(!draft||!Object.hasOwn(songs,value))return;
   draft.song=value; stopSound(); focus='[data-clock="selectSound"][aria-pressed="true"]';break;
  case 'previewSound':
   if(!Object.hasOwn(songs,value)||value==='none')return;
   playSong(value,{fromGesture:true});
   focus='[data-clock="previewSound"][aria-label="'+target.getAttribute('aria-label')+'"]';
   notice='Previewing '+songs[value].name+'.';break;
  case 'tryAlarm':
   if(!draft)return;
   alert={label:draft.label.trim()||'Alarm',text:'Practice alarm preview'};
   playSong(draft.song,{fromGesture:true});focus='[data-clock="dismissAlert"]';break;
  case 'dismissAlert':alert=null;stopSound();focus='h2';break;
  case 'addCity':
   if(!Object.hasOwn(cities,value)||selected.includes(value))return;selected.push(value);view='';focus='[data-clock="add"]';break;
  case 'removeCity':
   if(!selected.includes(value))return;selected=selected.filter(n=>n!==value);focus='[data-clock="edit"]';break;
  case 'watchStart':if(clock.from!==null)return;clock.from=performance.now();focus='[data-clock="watchStop"]';break;
  case 'watchStop':if(clock.from===null)return;clock.base=elapsed();clock.from=null;focus='[data-clock="watchStart"]';break;
  case 'watchReset':clock={base:0,from:null,laps:[]};focus='[data-clock="watchStart"]';break;
  case 'lap':{
   if(clock.from===null||clock.laps.length>=99)return;
   const t=elapsed();clock.laps.push({total:t,delta:t-(clock.laps.at(-1)?.total||0)});break;
  }
  case 'timerPreset':
   if(!timerIsSetup()||!['1','2','3','4'].includes(value))return;
   timer.entered=[0,Number(value),0];startNewTimer();focus='[data-clock="timerPause"]';break;
  case 'timerRecent':{
   const recent=recentTimers[Number(value)];
   if(!timerIsSetup()||!recent)return;
   timer.entered=recent.entered.slice();timer.label=recent.label;timer.song=recent.song;
   startNewTimer();focus='[data-clock="timerPause"]';break;
  }
  case 'timerBack':back();return;
  case 'timerPause':
   if(timer.end===null)return;if(remaining()===0){tick();return;}timer.left=remaining();timer.end=null;focus='[data-clock="timerResume"]';break;
  case 'timerResume':
   if(timer.left===null||timer.end!==null)return;runTimer(timer.left);focus='[data-clock="timerPause"]';break;
  case 'timerClear':
   timer.left=timer.end=null;timer.ended=false;if(alert?.kind==='timer')alert=null;stopSound();focus='h2';break;
  case 'timerAgain':
   if(!timer.ended)return;if(alert?.kind==='timer')alert=null;stopSound();runTimer(enteredMs());focus='[data-clock="timerPause"]';break;
  default:return;
 }
 refresh(focus);
}
function onInput(event){
 const el=event.target,key=el.dataset.clockInput;
 if(!key||!el.closest('.pc-clock'))return;
 if(key==='citySearch'){current().querySelector('.pc-city-results').innerHTML=cityList(el.value);}
 else if(key==='alarmTime'&&draft)draft.time=el.value;
 else if(key==='alarmLabel'&&draft)draft.label=el.value.slice(0,48);
 else if(key==='timerLabel')timer.label=el.value.slice(0,48);
 else if(key==='timerSound'&&Object.hasOwn(songs,el.value))timer.song=el.value;
}
function onSubmit(event){
 const {clockForm}=event.target.dataset;
 if(!clockForm||!event.target.closest('.pc-clock'))return;
 event.preventDefault();notice='';
 if(clockForm==='alarm'&&draft){
  if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(draft.time))return;
  if(!draft.id&&alarms.length>=30){notice='Remove an alarm before adding another.';refresh('h2');return;}
  const a={...draft,id:draft.id??++counter,label:draft.label.trim()||'Alarm',on:true};
  a.due=nextAlarm(a);
  alarms=[...alarms.filter(x=>x.id!==a.id),a].sort((x,y)=>x.time.localeCompare(y.time)||x.id-y.id);
  unlockAudio();stopSound();view='';draft=null;edit=false;
  notice='Alarm saved for practice.';
  refresh('[data-clock="openAlarm"][data-value="'+a.id+'"]');
 }else if(clockForm==='timer'){
  if(!timerIsSetup())return;
  for(const el of event.target.querySelectorAll('[data-clock-input]'))onInput({target:el});
  const began=startNewTimer();refresh(began?'[data-clock="timerPause"]':'[data-clock-wheel="2"]');
 }
}
function findWheel(event){
 const el=event.target.closest?.('[data-clock-wheel]');
 if(!el||!el.isConnected||el.closest('[inert]')||!timerIsSetup())return null;
 const i=Number(el.dataset.clockWheel);
 return Number.isInteger(i)&&i>=0&&i<wheelMax.length?{el,i}:null;
}
function updateWheel(el,i,value){
 const next=wrapWheel(value,i);
 if(next===timer.entered[i])return;
 timer.entered[i]=next;el.setAttribute('aria-valuenow',String(next));
 for(const [j,num] of Array.from(el.querySelectorAll('.pc-wheel-num')).entries())num.textContent=wrapWheel(next+wheelOffsets[j],i);
}
function wheelKeyboard(event){
 const w=findWheel(event);if(!w)return;
 let value=timer.entered[w.i];
 switch(event.key){
  case 'ArrowUp':case 'ArrowRight':value++;break;
  case 'ArrowDown':case 'ArrowLeft':value--;break;
  case 'PageUp':value+=5;break;
  case 'PageDown':value-=5;break;
  case 'Home':value=0;break;
  case 'End':value=wheelMax[w.i];break;
  default:return;
 }
 event.preventDefault();updateWheel(w.el,w.i,value);
}
function wheelScroll(event){
 const w=findWheel(event);if(!w||event.ctrlKey||event.metaKey||event.deltaY===0)return;
 event.preventDefault();
 const delta=event.deltaY*(event.deltaMode===1?16:event.deltaMode===2?80:1);
 if(delta*wheelDeltas[w.i]<0)wheelDeltas[w.i]=0;
 wheelDeltas[w.i]+=delta;
 const step=Math.trunc(wheelDeltas[w.i]/25);
 if(!step)return;
 wheelDeltas[w.i]-=step*25;
 updateWheel(w.el,w.i,timer.entered[w.i]+Math.max(-6,Math.min(6,step)));
}
function wheelDown(event){
 const w=findWheel(event);if(!w||!event.isPrimary||event.button!==0)return;
 if(timerDrag&&!timerDrag.el.isConnected)timerDrag=null;
 if(timerDrag)return;
 event.preventDefault();w.el.focus({preventScroll:true});
 const offset=Number(event.target.closest?.('[data-offset]')?.dataset.offset||0);
 const height=w.el.querySelector('[data-offset="0"]').getBoundingClientRect().height||27;
 timerDrag={...w,id:event.pointerId,y:event.clientY,initial:timer.entered[w.i],offset,height,moved:false};
 try{w.el.setPointerCapture(event.pointerId);}catch{}
}
function wheelMove(event){
 const d=timerDrag;
 if(!d||d.id!==event.pointerId||!d.el.isConnected||!timerIsSetup())return;
 const delta=d.y-event.clientY;
 if(Math.abs(delta)<6&&!d.moved)return;
 d.moved=true;
 updateWheel(d.el,d.i,d.initial+Math.round(delta/d.height));
}
function wheelEnd(event){
 const d=timerDrag;
 if(!d||d.id!==event.pointerId)return;
 timerDrag=null;
 if(event.type==='pointerup'&&!d.moved&&d.el.isConnected&&timerIsSetup())
  updateWheel(d.el,d.i,d.initial+d.offset);
}
function tick(){
 const now=Date.now(),root=current(); let repaint=false;
 if(timer.end!==null&&now>=timer.end){
  const fresh=now-timer.end<1500;
  timer.end=null;timer.left=null;timer.ended=true;
  alert={kind:'timer',label:timer.label.trim()||'Timer',text:'Practice timer finished'};
  if(root&&fresh)playSong(timer.song);
  repaint=true;
 }
 for(const a of alarms){
  if(!a.on||now<a.due)continue;
  if(now-a.due<30000){
   alert={kind:'alarm',label:a.label,text:'Practice alarm'};
   if(root)playSong(a.song);
  }
  if(a.days.length)a.due=nextAlarm(a,now);
  else{a.on=false;a.due=Infinity;}
  repaint=true;
 }
 if(repaint&&root){
  // Do not interrupt an in-progress text field or city search; show completion after leaving the editor.
  if(!root.contains(document.activeElement)||!document.activeElement.matches('input,select,textarea')){
   refresh();
  }
 }
 const live=current();
 if(!live){if(voices.length)stopSound();return;}
 const cityMinute=Math.floor(now/60000);
 if(tab==='world'&&!view&&lastCityMinute!==cityMinute){
  lastCityMinute=cityMinute;
  for(const el of live.querySelectorAll('[data-clock-city]'))el.textContent=liveTime(el.dataset.clockCity,new Date(now));
 }
 if(tab==='watch'&&clock.from!==null){
  const [main,cs]=values(elapsed());
  const mainEl=live.querySelector('[data-pc-watch-main]'),csEl=live.querySelector('[data-pc-watch-partial]');
  if(mainEl&&mainEl.textContent!==main)mainEl.textContent=main;
  if(csEl)csEl.textContent='.'+cs;
 }
 if(tab==='timer'&&timer.end!==null){
  const read=live.querySelector('[data-pc-count]'),want=count(remaining());
  if(read&&read.textContent!==want)read.textContent=want;
 }
}
function init(options){
 if(screen)return;
 if(!options?.screen||typeof options.paint!=='function')throw new TypeError('Practice Clock needs screen and paint');
 ({screen,paint}=options);
 screen.addEventListener('click',onClick);
 screen.addEventListener('input',onInput);
 screen.addEventListener('change',onInput);
 screen.addEventListener('submit',onSubmit);
 screen.addEventListener('keydown',wheelKeyboard);
 screen.addEventListener('wheel',wheelScroll,{passive:false});
 screen.addEventListener('pointerdown',wheelDown);
 screen.addEventListener('pointermove',wheelMove);
 for(const type of ['pointerup','pointercancel','lostpointercapture'])screen.addEventListener(type,wheelEnd);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stopSound();tick();});
 const loop=()=>{tick();window.setTimeout(loop,current()&&tab==='watch'&&clock.from!==null?62:200);};
 loop();
}
window.PracticeClock=Object.freeze({init,render,back,openTimers});
})();
