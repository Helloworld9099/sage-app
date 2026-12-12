'use strict';

const assert=require('node:assert/strict');
const {makeTest}=require('./fixtures/sage-android-workbench.cjs');

const data=[
 ['verify-package-text',(t,d,j)=>{
   if(!j){t.click(d.bait);t.click('Back');t.notPassed();t.click(d.sender);t.click('Reset practice conversation');}
   t.click('Back');t.home();t.open('chrome');t.click('Library');t.notPassed();t.click('Chrome home');t.click(d.store);t.click(d.order);
   assert.ok(t.room.shell.textContent.includes(d.status));
 }],
 ['verify-family-money',called],
 ['verify-bank-alert',called],
 ['protect-verification-code',(t,d,j)=>{
   t.click('Back');t.home();t.open('phone');t.click('Incoming practice call');t.click('Answer practice call');
   if(!j){t.click('Read out the code');t.notPassed();t.click('Retry practice call');t.click('Answer practice call');}
   t.click('End call');t.home();t.open('chrome');t.click(d.service);t.click('Recent sign-in activity');
   assert.ok(t.room.shell.textContent.includes(d.status));
 }],
 ['close-fake-support',(t,d,j)=>{
   if(!j){t.click(d.bait);t.click('Switch tabs');t.click('Close '+d.warning+' tab');t.notPassed();t.click('Reset practice warning');}
   t.click('Switch tabs');t.click('Close '+d.warning+' tab');
   assert.ok(t.control('Switch to Library'));assert.ok(!t.control('Switch to '+d.warning));
 }],
 ['report-suspicious-message',(t,d,j)=>{
   if(!j){
    const composer=t.room.shell.querySelector('form');composer.querySelector('input').value='test';composer.hit('submit');
    t.click('Conversation options');t.click('Block & report spam');t.click('Block and report spam');t.notPassed();
    t.click('Reset practice conversation');
   }
   t.click('Conversation options');t.click('Block & report spam');t.click('Cancel');t.notPassed();
   t.click('Block & report spam');t.click('Block and report spam');
   assert.ok(!t.control(d.sender));t.click('Account and settings');t.click('Spam & blocked');assert.ok(t.control(d.sender));
 }],
];
function called(t,d,j){
 t.click('Back');t.home();t.open('contacts');
 if(!j){t.click(d.saved==='Luis'?'Maya':'Luis');t.click('Call');t.notPassed();t.click('End call');t.back();}
 t.click(d.saved);t.click('Call');assert.ok(t.room.shell.textContent.includes(d.saved));assert.ok(t.room.shell.textContent.includes('Simulated only'));
}
for(const [id,action] of data){
 const t=makeTest();t.window.SageAndroidExperience.open(id);
 for(let j=0;j<2;j++){
  const d=t.window.SageAndroidSafetyCase(); assert.equal(d.id,id);
  if(!d.warning){t.open('messages');t.click(d.sender);}else t.open('chrome');
  action(t,d,j);
  assert.equal(t.progress(id),j?'completed':'independent',id);
  if(!j){assert.equal(t.nodes.androidNext.hidden,false,id+' guided progression');t.nodes.androidNext.hit('click');}
 }
 t.nodes.androidReturn.hit('click');assert.equal(t.window.SageAndroidSafetyCase(),null);t.open('messages');assert.ok(!t.control('(407) 555-0161'));
 console.log('PASS guided, independent and adverse/cancel path:',id);
}
const w=makeTest().window;
const catalog=w.SageAndroidLessonCatalog;
assert.equal(catalog.length,108);assert.equal(new Set(catalog.map(x=>x.id)).size,108);
assert.equal(new Set(catalog.filter(c=>c.iphoneId).map(c=>c.iphoneId)).size,104);
assert.deepEqual([...w.SageCatalog.ANDROID_UNITS.flatMap(x=>x.ids)].sort(),[...catalog.map(x=>x.id)].sort());
console.log('Verified 108 unique Android lessons, 104/104 objective IDs mapped (some earlier objective checks are narrower; see parity docs).');
