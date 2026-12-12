'use strict';
const assert=require('node:assert/strict');
const {makeTest}=require('./fixtures/sage-android-workbench.cjs');

const plans=[
 {id:'navigate-phone-menu',path(t,isSolo){
   const person=isSolo?'Oak Pharmacy':'Riverfront Clinic',expected=isSolo?'Pickup appointments':'Appointments';
   t.open('phone');t.click('Keypad');t.click('2');
   t.notPassed();t.click('Contacts');t.click('Call '+person);t.click('Listen to phone menu');
   assert.equal(t.room.shell.querySelector('audio')?.played,1,'the offline menu audio was played');
   t.click('In-call keypad');if(!isSolo){t.click('1');t.notPassed();}
   t.click(isSolo?'3':'2');assert.ok(t.room.shell.textContent.includes('Connected to '+expected));
 }},
 {id:'find-voicemail-callback',path(t,isSolo){
   const name=isSolo?'Oak Pharmacy':'Riverfront Clinic';
   t.open('phone');t.click('Voicemail');t.click(name);
   if(isSolo){
     t.click('Read transcript');
     assert.ok(t.room.shell.textContent.includes('Please call us on Friday at 10:15 AM.'));
   }else{
     t.click('Play voicemail');
     const audio=t.room.shell.querySelector('audio');
     assert.equal(audio?.played,1);
     assert.ok(audio.attrs.src.startsWith('data:audio/mpeg;base64,'));
     t.click('Today at 9:18 AM');t.notPassed();
   }
   t.click(isSolo?'Friday at 10:15 AM':'Tomorrow after 2:30 PM');
   assert.ok(t.room.shell.textContent.includes('Callback noted:'));
 }},
 {id:'add-calling-favorite',path(t,isSolo){
   const person=isSolo?'Luis':'Maya';
   t.open('contacts');
   if(!isSolo){t.click('Luis');t.click('Favorite for calls');t.notPassed();t.back();}
   t.click(person);t.click('Favorite for calls');
   assert.ok(t.control('Remove from call favorites'));
   t.home();t.open('phone');t.click('Favorites');t.click(person);
   assert.ok(t.room.shell.textContent.includes('Practice call'));
   assert.ok(t.events.some(e=>e.type==='call-started'&&e.person===person&&e.medium==='voice'));
 }},
 {id:'block-repeat-caller',path(t,isSolo){
   const number=isSolo?'(407) 555-0152':'(407) 555-0151';
   t.open('phone');t.click(number);t.click('Block caller');
   if(!isSolo){
     t.click('Cancel');t.back();t.click('Phone settings');assert.ok(t.room.shell.textContent.includes('No numbers blocked'));t.notPassed();
     t.back();t.click(number);t.click('Block caller');
   }
   t.click('Block number');assert.ok(t.control('Unblock number'));
   t.back();t.click('Phone settings');t.click(number);assert.ok(t.room.shell.textContent.includes('Blocked'));
   t.click('Replay sample incoming call');assert.ok(t.room.shell.textContent.includes('The practice phone did not ring.'));
 }},
 {id:'video-call-camera-off',path(t,isSolo){
   const person=isSolo?'Luis':'Maya';
   t.open('contacts');t.click(person);
   if(!isSolo){
     t.click('Call');assert.ok(!t.control('Turn camera off'));t.click('End call');t.notPassed();
   }
   t.click('Video');
   if(!isSolo){t.click('Mute');assert.ok(t.room.shell.textContent.includes('Camera on'));t.notPassed();}
   t.click('Turn camera off');assert.ok(t.room.shell.textContent.includes('Call stays connected'));
   if(!isSolo){
     t.click('Turn camera on');t.click('End call');t.notPassed();
     t.click('Video');t.click('Turn camera off');
   }
   t.click('End call');
 }},
 {id:'quote-group-message',path(t,isSolo){
   const group=isSolo?'Park Volunteers':'Photo Club';
   const quote=isSolo?'Reply to Luis: Do we need gloves for the cleanup?':'Reply to Maya: Do we need tape for the display?';
   function send(text){
     const composer=t.room.shell.querySelector('form');
     const field=composer.querySelector('input');field.value=text;field.hit('input');composer.hit('submit');
   }
   t.open('messages');t.click(group);
   if(!isSolo){
     t.click('Reply to Aunt Rosa:');send('I will check');t.notPassed();
     assert.ok(t.room.shell.textContent.includes('Reply to Aunt Rosa: Thanks for organizing!'));
   }
   t.click(quote);assert.ok(t.control('Remove quote'));
   send(isSolo?"I'll bring gloves":"I'll bring tape");
   assert.ok(t.room.shell.textContent.includes(isSolo?'Reply to Luis: Do we need gloves':'Reply to Maya: Do we need tape'));
 }},
 {id:'pin-practice-conversation',path(t,isSolo){
   const group=isSolo?'Photo Club':'Family Chat';
   t.open('messages');t.click(group);t.click('Group details');t.click('Pin conversation');
   assert.ok(t.control('Unpin conversation'));t.back();t.back();
   const rows=t.room.shell.querySelectorAll('[data-ac=thread]');
   assert.equal(rows[0].dataset.name,group);assert.ok(rows[0].parent.textContent.includes('Pinned'));t.click(group);
 }},
 {id:'mute-practice-conversation',path(t,isSolo){
   const group=isSolo?'Park Volunteers':'Neighborhood Updates', other=isSolo?'Photo Club':'Family Chat';
   const state=()=>Object.fromEntries(t.room.shell.querySelectorAll('[data-ac=thread]').map(r=>[r.dataset.name,r.parent.textContent]));
   t.open('messages');
   if(!isSolo){
     t.click(other);t.click('Group details');t.click('Mute this conversation');t.back();t.back();
     assert.ok(state()[other].includes('Muted'));t.notPassed();
     t.click(other);t.click('Group details');t.click('Turn notifications on');t.back();t.back();
   }
   t.click(group);t.click('Group details');t.click('Mute this conversation');
   t.back();t.back();assert.ok(state()[group].includes('Muted'));assert.ok(!state()[other].includes('Muted'));
   t.click(group);t.back();t.click('Deliver practice messages');
   assert.ok(t.room.shell.textContent.includes('New alerts: '+other));
   assert.ok(state()[group].includes('This test message arrived.'),'muting does not stop incoming messages');
 }},
];
for(const item of plans){
 const t=makeTest({realShell:true});t.window.SageAndroidExperience.open(item.id);
 for(let r=0;r<2;r++){
  item.path(t,!!r);
  assert.equal(t.progress(item.id),r?'completed':'independent',item.id);
  if(!r){assert.equal(t.nodes.androidNext.hidden,false);t.nodes.androidNext.hit('click');}
 }
 console.log('PASS through Android shell, both rounds:',item.id);
}
