'use strict';
const assert=require('node:assert/strict');
const {makeTest}=require('./fixtures/sage-android-workbench.cjs');

const plans=[
 {id:'share-one-practice-photo',test(t,round){
   const photo=round?'Garden':'Workshop';
   t.open('gmail'); t.click('Compose'); t.click('Attach photo'); t.click(photo);
   if(!round){
    t.click('Lake');t.click('Add 2 selected');t.notPassed();
    assert.ok(t.room.shell.textContent.includes('Attached: Workshop, Lake'));
    t.click('Attach photo');t.click('Lake');
   }
   t.click('Add 1 selected');assert.ok(t.room.shell.textContent.includes('Attached: '+photo));
   const last=t.events.filter(e=>e.type==='photos-picked').at(-1);
   assert.equal(last.selected,photo);assert.equal(last.count,1);assert.equal(last.scope,'picker-only');
   assert.equal(t.events.some(e=>e.type==='mail-send'),false);
 }},
 {id:'limit-location-in-maps',test(t,round){
   const landmark=round?'Oak Street Park':'Riverfront Library';
   t.open('maps');assert.equal(t.room.shell.textContent.includes('Blue dot:'),false);
   t.click('Center on practice location');
   if(!round){
    t.click('Only this time');
    assert.ok(t.room.shell.textContent.includes('Blue dot:'));
    t.home();t.open('maps');
    assert.equal(t.room.shell.textContent.includes('Blue dot:'),false,'one-time grant expires after leaving app');
    t.click('Center on practice location');t.click('Don’t allow');
    assert.equal(t.room.shell.textContent.includes('Blue dot:'),false);
    t.notPassed();t.click('Center on practice location');
   }
   t.click('While using the app');t.click(landmark);t.click('Directions');t.click(round?'Driving':'Walking');t.click('Start');
   assert.ok(t.room.shell.textContent.includes('Practice navigation'));
   const last=t.events.filter(e=>e.type==='maps-route').at(-1);
   assert.equal(last.scope,'while');assert.equal(last.destination,landmark);
 }},
 {id:'review-microphone-permission',test(t,round){
   t.open('keep');t.click(round?'Garden notes':'Books to read');
   if(!round){
    t.click('While using the app');t.notPassed();
    assert.ok(t.room.shell.textContent.includes('temporarily allowed in the simulator'));
    t.click('Review microphone request');
   }
   t.click('Don’t allow');t.home();t.open('settings');t.click('Security & privacy');t.click('Permission manager');
   t.click('Location');if(!round)t.notPassed();t.back();t.click('Microphone');
   assert.ok(t.room.shell.textContent.includes('Keep NotesNot allowed'),t.room.shell.textContent);
   const review=t.events.filter(e=>e.type==='privacy-review').at(-1);
   assert.equal(review.app,'keep');assert.equal(review.scope,'deny');
 }},
 {id:'cancel-unexpected-payment',test(t,round){
   const shop=round?'Oak Media Renewal':'Maple Digital Store',bank=round?'Oak Bank':'Riverfront Bank';
   t.open('chrome');assert.ok(t.room.shell.textContent.includes(shop));
   if(!round){
    t.click('Approve payment');t.notPassed();
    assert.ok(t.room.shell.textContent.includes('No payment was authorized.'));
    t.click('Cancel payment');
   }else t.back();
   assert.ok(t.events.some(e=>e.type==='payment-dismissed'&&e.merchant===shop&&e.authorized===false));
   t.click(bank);t.click('Recent account activity');
   assert.ok(t.room.shell.textContent.includes('no charge from '+shop));
 }},
];
for(const p of plans){
 const t=makeTest({realShell:true});
 t.window.SageAndroidExperience.open(p.id);
 for(let r=0;r<2;r++){
  p.test(t,r);
  assert.equal(t.progress(p.id),r?'completed':'independent',p.id);
  if(!r){assert.equal(t.nodes.androidNext.hidden,false,p.id);t.nodes.androidNext.hit('click');}
 }
 console.log('PASS both rounds and adverse cases through real Android shell:',p.id);
}
