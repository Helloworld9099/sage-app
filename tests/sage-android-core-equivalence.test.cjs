'use strict';
const assert=require('node:assert/strict');
const {makeTest}=require('./fixtures/sage-android-workbench.cjs');
const field=(t,label)=>t.room.shell.querySelector('[aria-label="'+label+'"]');
function frameClick(t,selector){
 const control=t.nodes.androidDevice.querySelector(selector);assert.ok(control,selector);control.hit('click');
}
const cases=[
 ['home-gesture',(t,solo)=>{
  const id=solo?'messages':'camera';
  t.open(id);t.home();if(!solo)t.notPassed();t.open(id);
  assert.equal(t.room.id,id);
 }],
 ['take-photo',(t,solo)=>{
  t.open('camera');const want=solo?'window':'library sign';
  if(!solo){t.click('Take photo');t.notPassed();t.click('window');t.click('Take photo');t.notPassed();}
  t.click(want);assert.equal(t.control(want).attrs['aria-pressed'],'true');t.click('Take photo');
  assert.equal(t.events.filter(e=>e.type==='photo-captured').at(-1).focus,want);
 }],
 ['find-photo',(t,solo)=>{
  const name=solo?'Sunset':'Park';
  t.open('photos');
  if(!solo){t.click(name);t.notPassed();t.back();}
  t.click('Search');
  const search=field(t,'Search photos');
  search.value='not a date';search.hit('input');assert.ok(t.room.shell.textContent.includes('No matching photos'));
  search.value='Yesterday';search.hit('input');t.click(name);
  assert.equal(t.events.filter(e=>e.type==='photo-view').at(-1).searchQuery,'Yesterday');
 }],
 ['timer',(t,solo)=>{
  t.open('clock');t.click('Timer');t.click(solo?'5':'2');t.click('00');t.click('Start timer');
  assert.ok(t.room.shell.textContent.includes('Timer running'));
  if(!solo){t.notPassed();t.click('Pause');t.click('Cancel timer');t.notPassed();t.click('2');t.click('00');t.click('Start timer');}
  t.click('Cancel timer');assert.ok(t.control('Start timer'));
  const cleared=t.events.filter(e=>e.type==='timer-cancel').at(-1);
  assert.equal(cleared.wasRunning,true);assert.equal(cleared.seconds,solo?300:120);
 }],
 ['do-not-disturb',(t,solo)=>{
  frameClick(t,'[data-px=shade]');frameClick(t,'[data-px=quick]');
  const toggle=()=>frameClick(t,'[data-option=dnd]');
  if(!solo){toggle();frameClick(t,'[data-px=dnd-30]');t.advance(30*60000+1);t.notPassed();
    assert.ok(t.events.some(e=>e.type==='dnd-end'&&e.early===false&&e.minutes===30));}
  toggle();frameClick(t,'[data-px=dnd-60]');
  assert.equal(t.nodes.androidDevice.querySelector('[data-option=dnd]').attrs['aria-pressed'],'true');
  if(!solo)t.notPassed();toggle();
  assert.equal(t.nodes.androidDevice.querySelector('[data-option=dnd]').attrs['aria-pressed'],'false');
 }],
 ['library-outing',(t,solo)=>{
  const title=solo?'Park visit':'Library visit',where=solo?'Oak Street Park':'Riverfront Library',time=solo?'14:00':'10:00';
  const tomorrow=new Date();tomorrow.setDate(tomorrow.getDate()+1);const date=tomorrow.getFullYear()+'-'+String(tomorrow.getMonth()+1).padStart(2,'0')+'-'+String(tomorrow.getDate()).padStart(2,'0');
  const map=()=>{t.open('maps');for(let i=0;i<3&&!t.control(where)&&t.control('Back');i++)t.click('Back');if(!t.control(where)&&t.control('Close place'))t.click('Close place');t.click(where);t.click('Directions');t.click(solo?'Driving':'Walking');t.click('Start');};
  if(!solo){map();t.notPassed();t.click('Exit');}
  t.open('chrome');if(solo){field(t,'Address and search bar').value='park events';t.room.shell.querySelector('form').hit('submit');}else t.click('Library');t.click(solo?'Park events':'Upcoming library outing');
  assert.ok(t.room.shell.textContent.includes(where)&&t.room.shell.textContent.includes(solo?'45 Oak Street':'120 Riverfront Walk'));
  t.click('Confirm event details');
  t.open('calendar');t.click('Create');field(t,'Add title').value=title;field(t,'Date').value=date;field(t,'Start time').value=time;field(t,'Add location').value=where;t.click('Save');if(!solo)t.notPassed();
  t.open('tasks');t.click('New task');field(t,'Task title').value=solo?'Get ready for park':'Get ready for library';field(t,'Due time').value=solo?'13:00':'09:00';t.click('Tomorrow');t.click('Save task');
  assert.ok(t.room.shell.textContent.includes(solo?'Tomorrow · 1:00 PM':'Tomorrow · 9:00 AM'));if(!solo)t.notPassed();map();
 }],
];
for(const [id,play] of cases){
 const t=makeTest({realShell:true});t.window.SageAndroidExperience.open(id);
 for(let i=0;i<2;i++){
  play(t,!!i);assert.equal(t.progress(id),i?'completed':'independent',id);
  if(!i){assert.equal(t.nodes.androidNext.hidden,false);t.nodes.androidNext.hit('click');}
 }
 console.log('PASS both rounds in Android functional simulator:',id);
}
