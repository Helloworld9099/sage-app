'use strict';
const assert=require('node:assert/strict');
const {makeTest}=require('./fixtures/sage-android-workbench.cjs');
const app=(t)=>{t.nodes.androidDevice.querySelector('[data-px=drawer]').hit('click');t.click('Tasks');assert.equal(t.room.id,'tasks');};
const fields=(t,label)=>t.room.shell.querySelector('[aria-label="'+label+'"]');
const cases=[
 ['dictate-practice-text',(t,solo)=>{
  const who=solo?'Luis':'Maya', correct=solo?'Meet by the south entrance at nine.':'Meet at the library at four.';
  const text=()=>fields(t,'Text message');
  const send=()=>t.room.shell.querySelector('form').hit('submit');
  t.open('messages');t.click(who);
  if(!solo){text().value=correct;text().hit('input');send();t.notPassed();}
  t.click('Start keyboard dictation');assert.equal(t.room.shell.querySelector('audio').played,1);
  if(!solo){send();t.notPassed();assert.ok(t.control('Stop dictation'));}
  t.click('Stop dictation');assert.ok(text().value.includes(solo?'north entrance':'café'));
  if(!solo){text().value='Meet at the library at five.';text().hit('input');send();t.notPassed();t.click('Start keyboard dictation');t.click('Stop dictation');}
  text().value=correct;text().hit('input');send();
  assert.ok(t.events.some(e=>e.type==='message-sent'&&e.text===correct&&e.dictationEdited));
 }],
 ['attach-practice-final-pdf',(t,solo)=>{
  const base=solo?'Cleanup-Guide':'Workshop-Flyer';
  const select=name=>{t.click('Attach file');assert.equal(t.room.id,'files');t.click('Workshops');t.click(base+name);assert.equal(t.room.id,'gmail');};
  const review=()=>{t.click('Review attached file');t.click('Keep this attachment');};
  t.open('gmail');t.click('Compose');
  if(!solo){select('-Final.png');review();t.notPassed();t.click('Remove attached file');select('-Draft.pdf');review();t.notPassed();t.click('Remove attached file');}
  select('-Final.pdf');review();
  assert.ok(t.room.shell.textContent.includes('Attached: '+base+'-Final.pdf'));
  assert.ok(!t.room.shell.textContent.includes(base+'-Final.png'));
  assert.equal(t.events.some(e=>e.type==='mail-send'),false);
 }],
 ['schedule-practice-task',(t,solo)=>{
  const title=solo?'Water courtyard plants':'Return library books',time=solo?'16:30':'09:00';
  const make=(tomorrow)=>{
    t.click('New task');fields(t,'Task title').value=title;fields(t,'Due time').value=time;
    if(tomorrow)t.click('Tomorrow');
    t.click('Save task');
  };
  app(t);
  if(!solo){make(false);t.click('Verify due time');t.notPassed();t.click('Remove practice task');t.click('Delete task');}
  make(true);t.click('Verify due time');
  assert.ok(t.room.shell.textContent.includes(solo?'Tomorrow · 4:30 PM':'Tomorrow · 9:00 AM'));
  const seen=t.events.filter(e=>e.type==='task-reviewed').at(-1);assert.equal(seen.duplicate,false);
 }],
 ['fix-voice-practice-reminder',(t,solo)=>{
  const title=solo?'Feed the birds':'Water the seedlings';
  app(t);t.click('Practice voice request');t.click('Listen to the sample request');t.click('Use sample voice request');
  assert.ok(t.room.shell.textContent.includes(solo?'Tomorrow · 6:00 AM':'Today · 8:00 AM'));
  if(!solo){t.click('Verify due time');t.notPassed();}
  t.click('Edit task');assert.equal(fields(t,'Task title').value,title);
  if(solo)fields(t,'Due time').value='18:00';else t.click('Tomorrow');
  t.click('Save task');t.click('Verify due time');
  assert.ok(t.room.shell.textContent.includes(solo?'Tomorrow · 6:00 PM':'Tomorrow · 8:00 AM'));
  assert.equal(t.events.filter(e=>e.type==='task-reviewed').at(-1).id,'voice-task');
  assert.equal(t.events.filter(e=>e.type==='task-reviewed').at(-1).duplicate,false);
 }],
];
for(const [id,play] of cases){
 const t=makeTest({realShell:true});t.window.SageAndroidExperience.open(id);
 for(let i=0;i<2;i++){
  play(t,!!i);assert.equal(t.progress(id),i?'completed':'independent',id);
  if(!i){assert.equal(t.nodes.androidNext.hidden,false);t.nodes.androidNext.hit('click');}
 }
 console.log('PASS both rounds with existing Android app state:',id);
}
