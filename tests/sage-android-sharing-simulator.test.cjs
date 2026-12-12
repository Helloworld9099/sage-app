'use strict';

const assert=require('node:assert/strict');
const {makeTest}=require('./fixtures/sage-android-workbench.cjs');

function checkedInput(t,name){return t.room.shell.desc.find(e=>e.tag==='input'&&e.dataset.name===name);}
function sendDraft(t){const form=t.room.shell.desc.find(e=>e.tag==='form'&&e.className==='ac-composer');assert.ok(form);form.hit('submit');}
function openedCopy(t,person){t.click('Messages');t.click(person);assert.ok(t.control('Remove attachment'));}
const plans=[
 {id:'share-contact-fields',path(t,round){
  const person=round?'Owen Brooks':'Nina Patel',recipient=round?'Luis':'Maya',address=round?'owen@example.invalid':'nina@example.invalid';
  t.open('contacts');t.click(person);t.click('Share');
  assert.ok(checkedInput(t,'email').checked);
  if(!round){
   openedCopy(t,recipient);sendDraft(t);t.notPassed();
   assert.ok(t.events.some(e=>e.type==='copy-sent'&&e.fields==='phone,email'),'negative case records checked fields');
   t.home();t.open('contacts');t.click(person);t.click('Share');
  }
  checkedInput(t,'email').hit('click');assert.equal(checkedInput(t,'email').checked,false);
  openedCopy(t,recipient);assert.ok(t.room.shell.textContent.includes(person+'.vcf · phone'));
  sendDraft(t);assert.ok(t.events.some(e=>e.type==='copy-sent'&&e.fields==='phone'&&e.to===recipient));
  if(round)assert.ok(!t.room.shell.textContent.includes(address),'not shared in the chosen draft');
 }},
 {id:'share-file-copy',path(t,round){
  const prefix=round?'Event Schedule':'Volunteer Guide',recipient=round?'Luis':'Maya';
  const docs=()=>{t.home();t.open('files');t.click('Documents');};
  if(!round){docs();t.click(prefix+' DRAFT.pdf');t.click('Share file');openedCopy(t,recipient);sendDraft(t);t.notPassed();t.home();t.open('files');t.back();t.back();}
  docs();t.click(prefix+' FINAL.pdf');t.click('Share file');openedCopy(t,recipient);
  assert.ok(t.room.shell.textContent.includes(prefix+' FINAL.pdf'));
  if(!round){t.click('Remove attachment');sendDraft(t);t.notPassed();t.home();t.open('files');t.click('Share file');openedCopy(t,recipient);}
  sendDraft(t);assert.ok(t.events.some(e=>e.type==='copy-sent'&&e.title===prefix+' FINAL.pdf'&&e.to===recipient));
 }},
 {id:'send-note-copy',path(t,round){
  const note=round?'Grocery list':'Books to read',recipient=round?'Luis':'Maya';
  t.open('keep');t.click(note);t.click('Share note');
  if(!round){t.click('Collaborate');assert.ok(!t.control('Messages'));t.notPassed();}
  t.click('Send a copy');openedCopy(t,recipient);sendDraft(t);
  assert.ok(t.events.some(e=>e.type==='copy-sent'&&e.title===note&&e.to===recipient));
  if(!round)assert.ok(t.room.shell.textContent.includes('A book on local birds'));
 }},
];
for(const p of plans){
 const t=makeTest();t.window.SageAndroidExperience.open(p.id);
 for(let r=0;r<2;r++){
  p.path(t,r);
  assert.equal(t.progress(p.id),r?'completed':'independent',p.id);
  if(!r){assert.equal(t.nodes.androidNext.hidden,false,p.id);t.nodes.androidNext.hit('click');}
 }
 console.log('PASS both rounds and rejection:',p.id);
}
