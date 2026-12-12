'use strict';
const assert=require('node:assert/strict');
const {makeTest}=require('./fixtures/sage-android-workbench.cjs');
const find=(t,s)=>t.nodes.androidDevice.querySelector(s);
const acc=(t,name)=>{t.open('settings');t.click('Accessibility');t.click(name);};
const sound=t=>{t.open('settings');t.click('Sound & vibration');};
const cases=[
 ['read-practice-magnified-label',(t,solo)=>{
  acc(t,'Practice Magnifier');const form=t.room.shell.querySelector('form');
  const answer=form.querySelector('input'),range=t.room.shell.querySelector('[aria-label=Magnification]'),label=solo?'Gate 4':'Desk B';
  if(!solo){answer.value=label;form.hit('submit');t.notPassed();}
  range.value='3';range.hit('input');assert.equal(find(t,'.px-magnifier-target').style.transform,'scale(3)');
  if(!solo){answer.value='Wrong';form.hit('submit');t.notPassed();}
  answer.value=label;form.hit('submit');
 }],
 ['use-practice-talkback-gesture',(t,solo)=>{
  acc(t,'TalkBack practice');
  if(!solo){
   const surface=find(t,'.px-talk-practice'),p={clientX:25,clientY:20};
   surface.fire('pointerdown',p);surface.fire('pointerup',{...p,clientX:100});
   assert.ok(t.room.shell.textContent.includes('Maps selected'));
   surface.fire('pointerdown',p);surface.fire('pointerup',p);t.notPassed();t.advance(140);
   surface.fire('pointerdown',p);surface.fire('pointerup',p);
  }else{
   t.click('Next item');assert.ok(t.room.shell.textContent.includes('Messages selected'));t.click('Activate selected item');
  }
  assert.equal(t.room.id,solo?'messages':'maps');
 }],
 ['read-practice-video-captions',(t,solo)=>{
  acc(t,'Caption practice');const media=t.room.shell.querySelector('video'), caption=find(t,'.px-practice-caption');
  assert.ok(media.src.startsWith('data:video/webm;'));
  if(!solo){t.click('At ten');t.notPassed();assert.equal(caption.textContent,'');}
  t.click('Captions off');t.click('Play practice video');assert.equal(media.played,1);
  media.fire('playing',{});media.currentTime=1;media.fire('timeupdate',{});
  assert.ok(caption.textContent.includes(solo?'at nine':'at ten'));
  if(!solo){t.click('At eleven');t.notPassed();}
  t.click(solo?'At nine':'At ten');
 }],
 ['pair-practice-headphones',(t,solo)=>{
  const target=solo?'Oak Headphones':'Harbor Headphones';
  t.open('settings');t.click('Connected devices');t.click('Bluetooth');t.click('Pair new device');
  assert.ok(!t.control(target));
  t.click('Put sample headphones in pairing mode');
  if(!solo){t.click('Desk Speaker');t.notPassed();t.click('Pair new device');t.click('Put sample headphones in pairing mode');}
  t.click(target);t.click(target+' · Connected');
  assert.ok(t.events.some(e=>e.type==='practice-device-reviewed'&&e.paired&&e.name===target));
 }],
 ['route-practice-media',(t,solo)=>{
  const target=solo?'Oak Headphones':'Harbor Headphones';
  sound(t);t.click('Media output');
  if(!solo){t.click('This phone');t.notPassed();t.click(target);}
  t.click('Play practice audio');t.click('This phone');
  assert.ok(t.room.shell.textContent.includes('Playing locally in practice'));
  t.back();t.back();t.click('Connected devices');t.click(target+' · Connected');
  assert.ok(t.events.some(e=>e.type==='practice-media-output'&&e.playing&&e.output==='speaker'));
 }],
 ['restore-practice-ringing',(t,solo)=>{
  sound(t);t.click('Test a practice incoming call');
  assert.ok(t.room.shell.textContent.includes(solo?'Do Not Disturb is on':'Silent mode is on'));
  if(solo){
    t.click('Do Not Disturb');const ring=find(t,'[data-range=ring]');
    ring.value='72';ring.hit('input');
  }else{t.click('Vibration & haptics');t.click('Test a practice incoming call');t.notPassed();t.click('Silent mode on');}
  t.click('Test a practice incoming call');assert.ok(t.room.shell.textContent.includes('Practice call rings.'));
 }],
 ['quiet-practice-game',(t,solo)=>{
  const game=solo?'Word Trail':'Puzzle Grove';
  t.open('settings');t.click('Notifications');t.click('App notifications');
  if(!solo){t.click('Messages');t.click('Allow notifications on');t.notPassed();t.click('Allow notifications off');t.back();}
  t.click(game);t.click('Allow notifications on');t.back();t.click('Send a practice alert to both apps');
  const alerts=find(t,'.px-notifications');assert.ok(alerts.textContent.includes('Messages'));assert.ok(!alerts.textContent.includes(game));
 }],
];
for(const [id,play] of cases){
 const t=makeTest({realShell:true});t.window.SageAndroidExperience.open(id);
 for(let i=0;i<2;i++){
  play(t,!!i);assert.equal(t.progress(id),i?'completed':'independent',id);
  if(!i){assert.equal(t.nodes.androidNext.hidden,false);t.nodes.androidNext.hit('click');}
 }
 console.log('PASS both rounds in the actual Android simulation:',id);
}
