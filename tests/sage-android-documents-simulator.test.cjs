'use strict';
const assert=require('node:assert/strict');
const {makeTest}=require('./fixtures/sage-android-workbench.cjs');

const plans=[
 {id:'organize-practice-files',test(t,round){
   const category=round?'Downloads':'Documents', filename=round?'Weekend':'Community',
     first=round?'Workshop handout.pdf':'Family recipes.txt',second=round?'Bus timetable.pdf':'Community center schedule.pdf';
   t.open('files');t.click(category);t.click('New folder');
   let name=t.room.shell.querySelector('input');
   if(!round){name.value='bad/path';t.click('Create folder');t.notPassed();assert.equal(name.attrs['aria-invalid'],'true');}
   name.value=filename;t.click('Create folder');t.click('Select files');t.click(first);t.click(second);t.click('Move 2 selected');
   if(!round)assert.ok(t.control('Move here').disabled,'Destination must be selected');
   t.click(filename);t.click('Move here');assert.ok(!t.control(first));assert.ok(!t.control(second));
   t.click(filename);assert.ok(t.control(first));assert.ok(t.control(second));
   t.back();assert.ok(!t.control(first),'original parent should not show a duplicate');
 }},
 {id:'scan-paper-pdf',test(t,round){
   const name=round?'Park Cleanup Flyer.pdf':'Book Club Flyer.pdf';
   t.open('files');t.click('Documents');t.click('Scan documents');
   if(!round){
     t.click('Capture page');t.click('Review captured page');assert.ok(t.control('Save scan to Documents').disabled);
     t.notPassed();t.click('Retake');
   }
   t.click('Fit all four corners');t.click('Capture page');t.click('Review captured page');
   assert.ok(t.room.shell.textContent.includes('All four corners visible'));
   t.click('Save scan to Documents');t.click(name);
   assert.ok(t.room.shell.textContent.includes(round?'Meet at the north gate':'All readers welcome'));
   assert.ok(t.events.some(e=>e.type==='file-open'&&e.mime==='application/pdf'&&e.source==='scan'));
 }},
 {id:'print-web-page-pdf',test(t,round){
   const page=round?'Weather':'Library',name=round?'Neighborhood Weather.pdf':'Library Hours.pdf';
   t.open('chrome');t.click(page);t.click('Chrome menu');t.click('Share page');
   if(!round){t.click('Copy link');t.notPassed();t.click('Chrome menu');t.click('Share page');}
   t.click('Print');
   const field=t.room.shell.querySelector('[aria-label="PDF filename"]');
   assert.equal(field.value,name);
   if(!round){field.value='Not a PDF.txt';t.room.shell.querySelector('form').hit('submit');t.notPassed();field.value=name;}
   t.room.shell.querySelector('form').hit('submit');t.home();t.open('files');t.click('Downloads');t.click(name);
   assert.ok(t.room.shell.textContent.includes(round?'74° and sunny':'Good things to discover.'));
   assert.ok(t.events.some(e=>e.type==='file-open'&&e.mime==='application/pdf'&&e.source==='print'));
 }},
 {id:'paste-address-in-maps',test(t,round){
   const note=round?'Park clean-up':'Library meetup',expected=round?'45 Oak Street':'120 Riverfront Walk',
     place=round?'Oak Street Park':'Riverfront Library';
   if(!round){t.open('maps');t.room.shell.querySelector('[aria-label="Search Maps"]').hit('focus');t.click('Paste address');t.notPassed();t.home();}
   t.open('keep');t.click(note);t.click('Select address');t.click('Copy selected address');
   t.home();t.open('maps');t.room.shell.querySelector('[aria-label="Search Maps"]').hit('focus');t.click('Paste address');
   assert.equal(t.room.shell.querySelector('[aria-label="Search Maps"]').value,expected);
   t.click(place);
   assert.ok(t.room.shell.textContent.includes(expected));
   assert.ok(t.events.some(e=>e.type==='practice-address-pasted'&&e.address===expected));
 }},
 {id:'undo-note-edit',test(t,round){
   t.open('keep');t.click(round?'Market plans':'Lunch plans');
   const read=()=>t.room.shell.querySelector('textarea');
   const full=read().value;
   assert.ok(t.control('Undo text edit').disabled);
   if(!round){
     const a=read();a.value='Wrong edit';a.hit('input');t.click('Undo text edit');t.notPassed();assert.equal(read().value,full);
   }
   t.click('Select last word');
   const a=read();assert.ok(a.selectionStart>0);
   a.value=a.value.slice(0,a.selectionStart)+a.value.slice(a.selectionEnd);a.hit('input');
   assert.equal(a.value,full.replace(/\S+$/,''));
   t.click('Undo text edit');assert.equal(read().value,full);
 }},
];
for(const item of plans){
 const t=makeTest({realShell:true});
 t.window.SageAndroidExperience.open(item.id);
 for(let r=0;r<2;r++){
  item.test(t,r);
  assert.equal(t.progress(item.id),r?'completed':'independent',item.id);
  if(!r){assert.equal(t.nodes.androidNext.hidden,false,item.id);t.nodes.androidNext.hit('click');}
 }
 console.log('PASS through real Android shell, both rounds with negative controls:',item.id);
}
