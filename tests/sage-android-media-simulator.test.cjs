'use strict';
const assert=require('node:assert/strict');
const {makeTest}=require('./fixtures/sage-android-workbench.cjs');
const cases=[
 ['use-practice-camera-timer',(t,solo)=>{
  const delay=solo?3:10, before=t.events.filter(e=>e.type==='camera-timed-photo').length;
  t.open('camera');t.click('Camera settings');t.click(delay+' seconds');t.click('Done');
  if(!solo){
    t.click('Take photo');t.advance(500);t.click('Cancel countdown');t.advance(12000);t.notPassed();
    assert.equal(t.events.filter(e=>e.type==='camera-timed-photo').length,before);
    t.click('Take photo');t.home();t.advance(12000);t.notPassed();t.open('camera');
    assert.equal(t.events.filter(e=>e.type==='camera-timed-photo').length,before,'leave cancels countdown');
  }
  t.click('Take photo');assert.ok(t.room.shell.textContent.includes('Photo in '+delay+' seconds'));
  t.advance(delay*1000-1);assert.equal(t.events.filter(e=>e.type==='camera-timed-photo').length,before);t.advance(1);
  t.click('Open last photo');
  assert.ok(t.events.some(e=>e.type==='photo-view'&&e.seconds===delay&&e.photo==='Photo 1'));
 }],
 ['make-practice-photo-album',(t,solo)=>{
  const group=solo?'Park Walk':'Garden Club',a=solo?'Park oak':'Garden seedlings',b=solo?'Park trail':'Garden raised bed';
  t.open('photos');t.click('Collections');t.click('Albums');
  function name(title){
   t.click('New album');const form=t.room.shell.querySelector('form');form.querySelector('input').value=title;form.hit('submit');
  }
  if(!solo){name('Wrong album');t.click(a);t.click('Create album');t.notPassed();}
  name(group);t.click(a);t.click(b);t.click('Create album');t.click(group);
  assert.ok(t.control(a)&&t.control(b));assert.equal(t.room.shell.querySelectorAll('[data-ac=photo]').length,2);
 }],
 ['take-practice-screenshot',(t,solo)=>{
  const page=solo?'Weather':'Library',target=solo?'74° and sunny':'Good things to discover.';
  t.open('chrome');t.click(page);t.nodes.androidDevice.querySelector('[data-px=recents]').hit('click');
  t.click('Take practice screenshot');t.home();t.open('photos');t.click('Collections');
  if(!solo){t.click('Favorites');assert.ok(!t.control('Screenshot 1'));t.notPassed();t.back();}
  t.click('Screenshots');t.click('Screenshot 1');
  assert.ok(t.room.shell.textContent.includes(target));
  assert.ok(t.events.some(e=>e.type==='photo-view'&&e.kind==='screenshot'&&e.source===page.toLowerCase()));
 }],
 ['inspect-practice-link',(t,solo)=>{
  const page=solo?'Weather':'Library',host=solo?'weather-notify.example':'ticket-share.example';
  const navigations=t.events.filter(e=>e.type==='chrome-navigate').length;
  t.open('chrome');t.click(page);
  if(!solo){t.click('Library event signup');t.notPassed();t.control('Library event signup').hit('contextmenu');}
  else t.click('Inspect link address');
  assert.ok(t.room.shell.textContent.includes(host));t.click('Dismiss link preview');assert.ok(!t.room.shell.textContent.includes(host));
  assert.equal(t.events.filter(e=>e.type==='chrome-navigate').length,navigations+1,'inspecting follows no external link');
 }],
 ['use-practice-reader',(t,solo)=>{
  const page=solo?'Weather':'Library',scale=solo?'140':'120';
  t.open('chrome');t.click(page);t.click('Chrome menu');t.click('Reading mode');
  assert.ok(t.room.shell.querySelector('[data-reader-scale="100"]'));
  if(!solo){t.click('Smaller text');t.notPassed();}
  t.click('Larger text');if(solo)t.click('Larger text');
  const article=t.room.shell.querySelector('[data-reader-scale="'+scale+'"]');assert.ok(article);
  assert.equal(article.style.fontSize,scale+'%');assert.ok(!t.control('Chrome menu'));
 }],
 ['inspect-practice-qr',(t,solo)=>{
  const host=solo?'event-pass.example':'parcel-check.example';
  t.open('camera');assert.ok(t.room.shell.querySelector('[aria-label="Fictional practice QR code"]'));
  t.click('Center QR code in frame');assert.ok(t.room.shell.textContent.includes(host));
  if(!solo){t.click('Open practice preview');t.notPassed();assert.ok(t.room.shell.textContent.includes('No site opened'));}
  t.click('Dismiss QR banner');assert.ok(!t.room.shell.textContent.includes(host));
 }]
];
for(const [id,play] of cases){
 const t=makeTest({realShell:true});t.window.SageAndroidExperience.open(id);
 for(let i=0;i<2;i++){
  play(t,!!i);assert.equal(t.progress(id),i?'completed':'independent',id);
  if(!i){assert.equal(t.nodes.androidNext.hidden,false,id);t.nodes.androidNext.hit('click');}
 }
 console.log('PASS through Android shell, both rounds:',id);
}
