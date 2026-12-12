'use strict';
const assert=require('node:assert/strict');
const {makeTest}=require('./fixtures/sage-android-workbench.cjs');
function input(t,label,value){
 const field=t.room.shell.querySelector('[aria-label="'+label+'"]');
 assert.ok(field,label);field.value=value;field.hit('input');return field;
}
function submit(t){const form=t.room.shell.querySelector('form');assert.ok(form);form.hit('submit');}
const cases=[
 ['send-text',(t,solo)=>{
  const first=solo?'Luis':'Maya',last=solo?'Santos':'Chen',other=solo?'Ortega':'Patel',msg=solo?'See you soon':'Hello Maya';
  t.open('messages');t.click('Start chat');input(t,'Type a name or phone number',first);
  if(!solo){t.click(first+' '+other);input(t,'Text message',msg);submit(t);t.notPassed();t.home();t.open('messages');t.click('Start chat');input(t,'Type a name or phone number',first);}
  t.click(first+' '+last);input(t,'Text message',msg);submit(t);
  assert.equal(t.events.filter(e=>e.type==='message-sent').at(-1).person,first+' '+last);
 }],
 ['search-messages',(t,solo)=>{
  const term=solo?'lake':'garden',name=solo?'Luis':'Maya';
  t.open('messages');input(t,'Search messages',term);t.click(name);
  if(!solo){t.notPassed();t.click('Tuesday · Garden meetup is Friday at 3:00.');t.notPassed();}
  t.click(solo?'Thursday · Update: Lake walk moved to Sunday at 10:30.':'Wednesday · Update: Garden meetup moved to Saturday at 11:00.');
  assert.equal(t.events.filter(e=>e.type==='message-search-confirmed').at(-1).current,true);
 }],
 ['reply-email',(t,solo)=>{
  const subject=solo?'Garden club reminder':'Your library workshop',content=solo?'I will be there':'Thank you';
  const sender=solo?'Oak Street Garden':'Maple Library';
  const openMail=()=>{const row=[...t.room.shell.querySelectorAll('.ap-mail-row .ap-line')].find(el=>el.textContent.includes(sender)&&el.textContent.includes(subject));assert.ok(row);row.hit('click');};
  t.open('gmail');openMail();
  if(!solo){t.click('Reply All');assert.match(t.room.shell.querySelector('[aria-label="To"]').value,/workshop-group/);
   input(t,'Compose email',content);t.click('Send practice email');t.notPassed();t.click('Open folders');if(!t.control('Inbox'))t.click('Open folders');if(t.control('Inbox'))t.click('Inbox');openMail();}
  t.click('Reply');assert.equal(t.room.shell.querySelector('[aria-label="To"]').value,solo?'garden@example.invalid':'library@example.invalid');
  input(t,'Compose email',content);t.click('Send practice email');
  const emitted=t.events.filter(e=>e.type==='mail-send').at(-1);assert.equal(emitted.replyMode,'sender');assert.equal(emitted.recipientCount,1);
 }],
 ['chrome-back',(t,solo)=>{
  t.open('chrome');
  if(!solo){t.click('Chrome menu');assert.equal(t.control('Forward').disabled,true);t.click('Chrome menu');}
  t.click(solo?'Weather':'Library');t.click('Chrome menu');t.click('Back');
  if(!solo)t.notPassed();
  t.click('Chrome menu');t.click('Forward');
  assert.equal(t.events.filter(e=>e.type==='chrome-forward').at(-1).id,solo?'weather':'library');
 }],
 ['tabs',(t,solo)=>{
  const title=solo?'Weather':'Library';
  t.open('chrome');t.click('Switch tabs');
  if(!solo){t.click('Switch to Welcome');t.click('Library');t.notPassed();t.click('Chrome home');t.click('Switch tabs');}
  t.click('New tab');t.click(title);t.click('Switch tabs');t.click('Switch to Welcome');
  if(!solo)t.notPassed();
  t.click('Switch tabs');
  const previews=t.room.shell.querySelectorAll('.ag-tab-preview');
  const target=[...previews].filter(el=>el.attrs['aria-label']==='Switch to '+title || el.textContent.includes(title)).at(-1);
  assert.ok(target,'created tab appears alongside original tabs');target.hit('click');
  const selected=t.events.filter(e=>e.type==='chrome-tab-switch').at(-1);
  assert.equal(selected.id,solo?'weather':'library');assert.equal(selected.newLessonTab,true);
 }],
];
for(const [id,play] of cases){
 const t=makeTest({realShell:true});t.window.SageAndroidExperience.open(id);
 for(let i=0;i<2;i++){
  play(t,!!i);assert.equal(t.progress(id),i?'completed':'independent',id);
  if(!i){assert.equal(t.nodes.androidNext.hidden,false);t.nodes.androidNext.hit('click');}
 }
 console.log('PASS corrected simulator objective in both rounds:',id);
}
