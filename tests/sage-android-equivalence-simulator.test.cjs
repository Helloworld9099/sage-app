'use strict';
const assert=require('node:assert/strict');
const {makeTest}=require('./fixtures/sage-android-workbench.cjs');
const cases=[
 ['end-call',(t,solo)=>{
  const person=solo?'Luis':'Maya';
  t.open('phone');t.click('Simulate incoming call from '+person);
  assert.ok(t.room.shell.textContent.includes('Not answered yet'));
  if(!solo){t.click('Decline incoming call');t.notPassed();t.click('Simulate incoming call from '+person);}
  t.click('Answer incoming call');assert.ok(t.room.shell.textContent.includes('Connected'));
  if(!solo){t.click('Mute');assert.ok(t.room.shell.textContent.includes('Connected'));t.notPassed();}
  t.click('End call');assert.ok(t.control('Simulate incoming call from '+person));
 }],
 ['record-video',(t,solo)=>{
  t.open('camera');
  if(!solo){t.click('Take photo');t.notPassed();}
  if(solo){t.click('Camera settings');t.click('Change practice scene');}
  t.click('Video');t.click('Record video');t.advance(620);
  t.click('Camera settings');t.click('Change practice scene');
  t.advance(560);t.click('Stop recording');t.click('Open last photo');
  assert.ok(t.room.shell.textContent.includes('Saved practice clip ready'));if(!solo)t.notPassed();
  const frame=()=>JSON.stringify(t.room.shell.querySelector('.ac-photo-large svg').desc.map(el=>el.attrs));
  const initial=frame();
  t.click('Play clip');t.advance(1000);
  assert.ok(t.room.shell.textContent.includes('Playing saved practice clip'));
  assert.ok(frame()!==initial,'playback advanced to the next stored scene');
  if(!solo)t.notPassed();
  t.advance(400);assert.ok(t.room.shell.textContent.includes('Playback complete'));
  assert.equal(t.events.filter(e=>e.type==='practice-clip-played').at(-1).scene,solo?'garden':'city');
 }],
 ['rotate-photo',(t,solo)=>{
  const name=solo?'Tilted park':'Tilted lake';
  const editor=()=>{t.open('photos');const exact=t.room.shell.querySelector('[aria-label="'+name+'"]');assert.ok(exact);exact.hit('click');t.click('Edit');};
  editor();
  if(!solo){t.click('Rotate');t.click('Save copy');t.notPassed();t.home();editor();}
  const slider=t.room.shell.querySelector('[aria-label="Straighten angle"]');
  slider.value=solo?'5':'-7';slider.hit('input');
  const preview=t.room.shell.querySelector('.ac-photo-large svg');
  assert.ok(String(preview.style.transform).startsWith('rotate(0deg)'));
  t.click('Save copy');
  assert.ok(t.events.some(e=>e.type==='photo-edited'&&e.level&&e.rotation===0&&!e.crop&&e.source===name));
 }],
 ['directions',(t,solo)=>{
  const name=solo?'Oak Street Park':'Riverfront Library';
  t.open('maps');t.click(name);t.click('Directions');t.click(solo?'Driving':'Walking');t.click('Start');
  assert.ok(t.room.shell.textContent.includes('Practice navigation'));if(!solo)t.notPassed();
  t.click('Exit');assert.equal(t.control('Next step'),undefined);assert.ok(t.control('Start'));
 }],
];
for(const [id,play] of cases){
 const t=makeTest({realShell:true});t.window.SageAndroidExperience.open(id);
 for(let i=0;i<2;i++){
  play(t,!!i);assert.equal(t.progress(id),i?'completed':'independent',id);
  if(!i){assert.equal(t.nodes.androidNext.hidden,false);t.nodes.androidNext.hit('click');}
 }
 console.log('PASS both rounds with corrected skill equivalence:',id);
}
