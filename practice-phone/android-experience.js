(() => {
'use strict';
const legacyLessons=[
 {id:'send-photo',title:'Send a photo',app:'Messages',
  guided:'Send the Garden photo to Maya.',solo:'Send the Lake photo to Luis.',
  instruction:'Open Messages and choose Maya. Tap the photo button beside the message field, select Garden, and check the recipient before you send.',
  real:'In Google Messages, attach a harmless photo to a draft. Check the preview and recipient, then cancel without sending.',
  event:'photo-sent',tests:[{person:'Maya',photo:'Garden'},{person:'Luis',photo:'Lake'}]},
 {id:'find-app',title:'Find an app in the app drawer',app:'Home Screen',
  guided:'Open the app drawer and find Clock.',solo:'Open the app drawer and find Calendar.',
  instruction:'From Home, swipe up from the middle or bottom of the screen. Scroll through all apps or use the search box at the top, then tap Clock.',
  real:'Open your own app drawer and find an app that isn’t on your Home Screen. Opening it doesn’t move the icon.',
  event:'app-open',precedeEvent:'app-drawer',tests:[{id:'clock'},{id:'calendar'}]},
 {id:'save-contact',title:'Save a new contact',app:'Contacts',
  guided:'Create a practice contact named Avery Lee with the number 202-555-0134.',solo:'Create Morgan Vale with the number 202-555-0152.',
  instruction:'Open Contacts, tap the plus button, enter the first and last name and phone number, then tap Save. Only use the practice details shown here.',
  real:'Open your Contacts app and locate the new-contact form. Practice with a fictional name and cancel if you don’t want to keep it.',
  event:'contact-saved',tests:[{name:'Avery Lee',number:'2025550134'},{name:'Morgan Vale',number:'2025550152'}]},
 {id:'flashlight',title:'Turn the flashlight on and off',app:'Quick Settings',
  guided:'Find the flashlight in Quick Settings, turn it on, then turn it off.',solo:'Start from Home and turn the flashlight on and off without step-by-step help.',
  instruction:'Swipe down from the top of the phone. If the Flashlight tile isn’t visible, swipe down again to expand Quick Settings. Tap Flashlight to turn it on, then tap again to turn it off.',
  real:'Try the Flashlight tile on your phone. Check that the light turns on, then make sure it is off when you finish.',
  event:'flashlight-set',tests:[{on:false},{on:false}],precede:{on:true}},
 {id:'timer',title:'Start a timer',app:'Clock',
  guided:'Start a timer for 2 minutes.',solo:'Start a timer for 5 minutes.',
  instruction:'Open Clock and choose Timer. Set 2 minutes and press Start. A timer counts down from a duration; an alarm is for a time of day.',
  real:'Set a short timer on your phone and check that it counts down. Cancel it if you don’t need the alert.',
  event:'timer-start',tests:[{seconds:120},{seconds:300}]},
 {id:'mail',title:'Find an email by searching',app:'Gmail',
  guided:'Use Gmail Search to find and open “Your library workshop.”',solo:'Use Gmail Search to find and open “Garden club reminder.”',
  instruction:'Open Gmail and type library in Search mail. Compare the subjects and open Your library workshop.',
  real:'Search for an email you recognize by a word from its subject. Check the sender as well as the subject before you open any links.',
  event:'mail-open',tests:[{id:'library',query:'library'},{id:'garden',query:'garden'}],matchQuery:true},
 {id:'note',title:'Pin a note',app:'Keep',
  guided:'Pin “Grocery list” so it stays at the top of Keep.',solo:'Pin “Books to read” in Keep.',
  instruction:'Open the Grocery list note. Tap the pin near the top, then go back to see it in the Pinned section.',
  real:'Make a note with harmless text, pin it, and verify it appears under Pinned before unpinning it again.',
  event:'note-pin',tests:[{id:'groceries',pinned:true},{id:'books',pinned:true}]},
 {id:'file',title:'Open a downloaded PDF',app:'Files',
  guided:'Open “Workshop handout.pdf” from Downloads.',solo:'Find and open “Bus timetable.pdf.”',
  instruction:'Open Files and tap Downloads. Compare the filenames before you select Workshop handout.pdf.',
  real:'If you already have a harmless downloaded PDF, find it under Downloads. Check the name before opening it.',
  event:'file-open',tests:[{id:'workshop'},{id:'transit'}]},
 {id:'tabs',title:'Switch browser tabs',app:'Chrome',
  guided:'Switch to the Library tab without closing the Welcome tab.',solo:'Switch to Library and then back to Welcome. Keep both tabs open.',
  instruction:'Open Chrome. Tap the rounded square with a number to show tabs. Tap Library without closing the Welcome tab.',
  real:'On two harmless webpages, practice switching back and forth. Check that both pages stay open.',
  event:'chrome-tab-switch',tests:[{id:'library'},{id:'welcome'}],soloPrecede:{id:'library'}},
 {id:'directions',title:'Choose the right directions',app:'Maps',
  guided:'Start the practice walking route to Riverfront Library.',solo:'Start the practice driving route to Oak Street Park.',
  instruction:'Search for Riverfront Library, open the place, choose Directions, select Walking, then Start. This is a fictional route.',
  real:'Look up a familiar place in Maps and compare travel modes. Check the place and mode before you start, and don’t operate your phone while driving.',
  event:'maps-route',tests:[{destination:'Riverfront Library',mode:'walking'},{destination:'Oak Street Park',mode:'driving'}]},
 {id:'install',title:'Find and install a practice app',app:'Play Store',
  guided:'Find and install Pocket Weather in the practice Play Store.',solo:'Find and install Garden Notes in the practice Play Store.',
  instruction:'Open the Play Store, search Pocket Weather, check the name on the result, then tap Install. This does not download anything.',
  real:'Find a familiar app in the Play Store and verify the developer name. You can stop before installing.',
  event:'app-installed',tests:[{name:'Pocket Weather'},{name:'Garden Notes'}]}
];
const curriculum=window.SageAndroidCurriculum;
const lessons=curriculum?[...curriculum.enhance(legacyLessons), ...curriculum.lessons]:legacyLessons;
window.SageAndroidLessonCatalog=lessons;
const $=id=>document.getElementById(id);
if(!$('androidWorkbench'))return;
const prefix='sage-android-progress-v1:';
const temporary=new Map();
function get(id){
 if(temporary.has(id))return temporary.get(id);
 try{
  const value=localStorage.getItem(prefix+id);
  return ['guided','independent','completed'].includes(value)?value:null;
 }catch{return null;}
}
const notify=()=>window.dispatchEvent(new Event('sage-progress-change'));
// Presentation-only completion times, recorded from now on for My progress.
function recordHistory(id){
 try{
  const prior=JSON.parse(localStorage.getItem('sage-progress-history-v1')||'[]');
  const list=(Array.isArray(prior)?prior:[]).filter(h=>h&&!(h.d==='android'&&h.id===id));
  list.unshift({d:'android',id,at:Date.now()});
  localStorage.setItem('sage-progress-history-v1',JSON.stringify(list.slice(0,30)));
 }catch{}
}
function keep(id,state){
 if(state==='completed')recordHistory(id);
 if(get(id)==='completed')return;
 try{localStorage.setItem(prefix+id,state);temporary.delete(id);}catch{temporary.set(id,state);}
 notify();
}
// The SAGE hub reads progress through this, including the in-memory fallback.
window.SageAndroidProgress={get};
let lesson=null,solo=false,finished=false,primed=false,phone,origin,misses=0,drillStep=0;
function say(text,kind){
 const f=$('androidFeedback');
 f.textContent=text;f.classList.toggle('is-ok',kind==='ok');f.classList.toggle('is-try',kind==='try');
}
function hideComplete(){
 const box=$('androidComplete');
 box.hidden=true;box.replaceChildren();
 $('androidDevice').hidden=false;
 $('androidDrill').hidden=true;
 $('androidWorkbench').classList.remove('is-complete');
}
function nextLesson(){
 const C=window.SageCatalog;
 if(!C||!lesson)return null;
 const list=C.androidCatalog(lessons),i=list.findIndex(l=>l.id===lesson.id);
 return i>=0?list[i+1]||null:null;
}
function showComplete(){
 const ui=window.SageLessonUI;
 if(!ui){$('androidTransfer').hidden=false;return;}
 const after=nextLesson(),done=lesson;
 $('androidGuide').hidden=true;$('androidDevice').hidden=true;$('androidDrill').hidden=true;
 $('androidWorkbench').classList.add('is-complete');
 ui.complete($('androidComplete'),{lesson:done.title,real:done.real,badge:'Done on your own',device:'android',
  takeaway:done.choices?done.choices.map(s=>s[0]).join(' • '):done.instruction,takeawayTitle:'Remember the steps',
  lessonId:done.id,
  actions:[
   {label:'Continue',onClick:()=>back()},
   {label:'Try it on my phone',icon:'android',kind:'secondary',onClick:()=>{
     back();
     // Replace the temporary #practice history entry so Back stays predictable.
     window.history.replaceState(null,'',location.pathname+location.search+'#guide-'+done.id);
     window.SageHub?.render({focusHeading:true});
   }},
   {label:'Practice again',icon:'again',kind:'ghost',onClick:()=>{hideComplete();round(false);}},
   ...(after?[{label:'Next lesson',icon:'arrow',kind:'ghost',onClick:()=>{hideComplete();open(after.id,null);}}]:[])
  ]});
 window.scrollTo(0,0);
}
function round(independent){
 solo=independent;finished=false;primed=false;misses=0;
 if(lesson)keep(lesson.id,solo?'independent':'guided');
 hideComplete();
 const drill=Boolean(lesson?.choices);
 $('androidDevice').hidden=drill;
 $('androidDrill').hidden=!drill;
 if(!drill){
   window.SageAndroidCommsReset?.();
   if(!phone)phone=window.SageAndroidPhone?.mount($('androidDevice'));
   else phone.reset?.();
 }else{
 }
 $('androidDevice').inert=drill;
 const guide=$('androidGuide');
 guide.hidden=!lesson;
 if(!lesson){$('androidReturn').focus();return;}
 $('androidPhase').textContent=solo?'On your own · Round 2 of 2':'Guided practice · Round 1 of 2';
 $('androidPhase').title=lesson.title;
 $('androidPhase').classList.toggle('is-solo',solo);
 $('androidGoal').textContent=solo?lesson.solo:lesson.guided;
 $('androidSteps').open=false;$('androidSteps').hidden=solo;
 $('androidStepsLabel').textContent='Show the steps';
 $('androidInstructions').textContent=lesson.instruction;
 say('');$('androidNext').hidden=true;
 $('androidTransfer').hidden=true;$('androidReal').textContent=lesson.real;
 if(drill){drillStep=loadStep();drawDrill();}
 $('androidGoal').focus({preventScroll:true});
}
function open(id,trigger){
 const hit=lessons.find(item=>item.id===id);
 if(!hit&&id!=='explore')return;
 origin=trigger;lesson=hit??null;
 $('androidMenu').hidden=true;$('androidWorkbench').hidden=false;
 window.scrollTo(0,0);round(Boolean(lesson&&get(lesson.id)==='independent'));
}
function back(){
 const restored=origin?.dataset?.androidStart;
 hideComplete();
 $('androidWorkbench').hidden=true;$('androidMenu').hidden=false;
 lesson=null;phone?.reset?.();notify();
 const target=origin?.isConnected?origin:Array.from(document.querySelectorAll('[data-android-start]')).find(b=>b.dataset.androidStart===restored);
 (target||$('androidTitle'))?.focus();
}
$('androidMenu').addEventListener('click',event=>{
 const target=event.target.closest('[data-android-start]');
 if(target)open(target.dataset.androidStart,target);
});
$('androidReturn').addEventListener('click',back);
$('androidNext').addEventListener('click',()=>round(!solo));
window.SageAndroidExperience={open:id=>open(id,null)};
const normalize=v=>String(v??'').normalize('NFKC').toLowerCase().trim();
function matches(expected,detail,query=false){
 return Object.entries(expected).every(([key,value])=>{
  if(key==='number')return String(detail.number??detail.phone??'').replace(/\D/g,'')===value;
  return key==='query'&&query?normalize(detail.query).includes(value):typeof value==='string'?normalize(detail[key])===normalize(value):detail[key]===value;
 });
}
const stepKey=()=> 'sage-android-drill-step-v1:'+lesson.id+':'+(solo?'solo':'guided');
const stepCache=new Map();
function loadStep(){
 if(get(lesson.id)==='completed')return 0;
 try{
   const step=Number(stepCache.get(stepKey())??localStorage.getItem(stepKey()));
   return Number.isInteger(step)&&step>=0&&step<lesson.choices.length?step:0;
 }catch{return stepCache.get(stepKey())??0;}
}
function saveStep(step){
 try{
   if(step===null)localStorage.removeItem(stepKey());
   else localStorage.setItem(stepKey(),String(step));
   stepCache.delete(stepKey());
 }catch{
   if(step===null)stepCache.delete(stepKey());else stepCache.set(stepKey(),step);
 }
}
function drawDrill(focus=false){
 const panel=$('androidDrill'), actions=$('androidDrillActions'), options=lesson.choices[drillStep];
 $('androidDrillApp').textContent=lesson.app;
 $('androidDrillHeading').textContent='Step '+(drillStep+1)+' of '+lesson.choices.length+': Choose what to do next';
 $('androidInstructions').textContent=options[0];
 actions.replaceChildren();
 panel.hidden=false;
 const offset=(lesson.iphoneId+drillStep+Number(solo))%options.length;
 for(let i=0;i<options.length;i++){
   const j=(i+offset)%options.length, button=document.createElement('button');
   button.type='button';button.className='sg-btn sg-btn-secondary';button.textContent=options[j];
   button.addEventListener('click',()=>{
     if(finished||panel.hidden||!lesson?.choices)return;
     if(j!==0){retry();return;}
     if(++drillStep===lesson.choices.length){
       saveStep(null);
       actions.querySelectorAll('button').forEach(b=>{b.disabled=true;});
       finish();
     }else{
       saveStep(drillStep);
       say('That’s right. Now choose the next step.','ok');
       $('androidSteps').open=false;
       drawDrill(true);
     }
   });
   actions.append(button);
 }
 if(focus)$('androidDrillHeading').focus();
}
function retry(){
  misses+=1;
  say('Not quite. That didn’t finish the task, and nothing real was changed. Check the goal and try again.','try');
  if(solo&&$('androidSteps').hidden){$('androidSteps').hidden=false;$('androidStepsLabel').textContent='Need a hint? See the steps';}
  if(!solo&&misses>1)$('androidSteps').open=true;
}
window.addEventListener('sage-android-action',event=>{
 const data=event.detail;
 if(!lesson||lesson.choices||finished||$('androidWorkbench').hidden)return;
 if(lesson.precedeEvent===data?.type){primed=true;return;}
 if(data?.type!==lesson.event)return;
 const first=solo&&lesson.soloPrecede?lesson.soloPrecede:lesson.precede;
 if(first&&!primed&&matches(first,data)){primed=true;return;}
 if(((first||lesson.precedeEvent)&&!primed)||!matches(lesson.tests[solo?1:0],data,lesson.matchQuery)){
   retry();
   return;
 }
 finish();
});
function finish(){
 finished=true;$('androidSteps').hidden=true;
 if(solo){
  keep(lesson.id,'completed');
  say('You did it on your own!','ok');
  $('androidNext').textContent='Practice again';
  showComplete();
 }else{
  keep(lesson.id,'independent');
  say('You did it. Now try a different example on your own.','ok');
  $('androidNext').textContent='Try it on your own';
  $('androidNext').hidden=false;$('androidNext').focus({preventScroll:true});
 }
 if(solo)$('androidNext').hidden=true;
}
window.addEventListener('storage',event=>{if(!event.key||event.key.startsWith(prefix))notify();});
// Use the same navigation as the simulated phone's Back control.
window.SagePracticeNativeBack = () => {
  const dialog = $('deviceChoiceDialog');
  if (dialog?.open) {
    dialog.querySelector('[data-close-device]')?.click();
    return true;
  }
  if (!$('androidWorkbench').hidden) {
    if (!$('androidComplete').hidden) { back(); return true; }
    if (!lesson?.choices && phone?.back?.()) return true;
    back();
    return true;
  }
  // In SAGE's own screens, step back up toward Home; Home is the root, not an exit gesture.
  window.SageHub?.back?.();
  return true;
};
})();
