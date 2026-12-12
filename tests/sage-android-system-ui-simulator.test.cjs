'use strict';
const assert=require('node:assert/strict');
const {makeTest}=require('./fixtures/sage-android-workbench.cjs');
const find=(t,s)=>t.nodes.androidDevice.querySelector(s);
const normal=t=>find(t,'.px-font-sample');
function gear(t,top,section){t.open('settings');t.click(top);t.click(section);}
function gesture(t,target,x,y,dx,dy,end){
 const display=find(t,'.px-display');t.setHit(end);
 const e={target,pointerId:1,isPrimary:true,button:0,clientX:x,clientY:y};
 display.fire('pointerdown',e);display.fire('pointerup',{...e,clientX:x+dx,clientY:y+dy});t.advance(350);
}
const cases=[
 ['visit-practice-home-page',(t,solo)=>{
    const device=t.nodes.androidDevice;
    if(!solo){
      assert.ok(device.textContent.includes('Page 1 of 2'));
      gesture(t,find(t,'.px-practice-home'),185,380,-105,2);
    }else t.click('Next Home page');
    assert.ok(device.textContent.includes('Page 2 of 2'));t.click(solo?'Calculator':'Clock');t.home();
    if(!solo)gesture(t,find(t,'.px-practice-home'),155,392,110,3);else t.click('Previous Home page');
    assert.ok(device.textContent.includes('Page 1 of 2'));
 }],
 ['organize-practice-home-folder',(t,solo)=>{
    const a=solo?'Photos':'Keep Notes', b=solo?'Maps':'Calendar', name=solo?'Weekend':'Daily';
    t.click('Edit Home Screen');
    if(!solo){
      const start=find(t,'[aria-label="Keep Notes"]'),to=find(t,'[aria-label="Calendar"]');
      gesture(t,start,130,333,80,1,to);
    }else{t.click(a);t.click(b);}
    const field=find(t,'[aria-label="Folder name"]');assert.ok(field);
    if(!solo){t.click('Save folder name');t.notPassed();assert.ok(find(t,'[aria-label="Folder name"]'));}
    field.value=name;t.click('Save folder name');t.click('Done editing');t.click(name);
    assert.ok(t.control(a)&&t.control(b));t.click('Close folder');assert.ok(t.control(name));
 }],
 ['add-practice-home-widget',(t,solo)=>{
    t.click('Edit Home Screen');t.click('Widgets');
    if(!solo){t.click('Calendar month grid');t.notPassed();assert.ok(find(t,'.px-home-widget').textContent.includes('Calendar month'));t.click('Remove widget');t.click('Widgets');}
    t.click(solo?'Medium upcoming events':'Small upcoming events');t.click('Done editing');
    const widget=find(t,'.px-home-widget');assert.ok(widget.textContent.includes('Upcoming events'));
    assert.ok(widget.textContent.includes('Reading group')||widget.textContent.includes('Community walk'));
    t.click('Review Calendar widget');
    assert.equal(t.room.id,'calendar');
 }],
 ['move-practice-home-icon',(t,solo)=>{
    const name=solo?'Calendar':'Keep Notes',source=solo?2:1;
    t.click('Edit Home Screen');
    if(!solo){t.click('Done editing');t.notPassed();t.click('Edit Home Screen');}
    t.click(name);t.click('Empty spot 6');assert.equal(find(t,'[data-home-slot=5]').label,name);
    t.click(name);t.click('Empty spot '+(source+1));assert.equal(find(t,'[data-home-slot='+source+']').label,name);
    t.click('Done editing');assert.ok(t.control('Edit Home Screen'));assert.equal(find(t,'[data-home-slot]'),undefined);
 }],
 ['compare-practice-bold',(t,solo)=>{
    gear(t,solo?'Display & touch':'Accessibility','Display size and text');
    const sample=normal(t).textContent, dev=t.nodes.androidDevice;
    if(!solo){t.click('Large font');assert.ok(dev.classList.contains('px-large'));t.notPassed();t.click('Large font');}
    t.click('Bold text');assert.ok(dev.classList.contains('px-practice-bold'));assert.equal(normal(t).textContent,sample);assert.ok(!dev.classList.contains('px-large'));
    t.click('Bold text');assert.ok(!dev.classList.contains('px-practice-bold'));
 }],
 ['compare-practice-motion',(t,solo)=>{
    const id=solo?'photos':'chrome';t.open(id);
    assert.ok(t.room.shell.classList.contains('px-practice-app-enter'));t.home();
    gear(t,'Accessibility','Color and motion');t.click('Remove animations');
    if(!solo){t.open('files');t.notPassed();}
    t.home();t.open(id);assert.ok(!t.room.shell.classList.contains('px-practice-app-enter'));
    assert.ok(t.nodes.androidDevice.classList.contains('px-practice-reduced'));
 }],
 ['compare-practice-display-zoom',(t,solo)=>{
    gear(t,solo?'Accessibility':'Display & touch','Display size preview');
    const dev=t.nodes.androidDevice;
    if(!solo){assert.ok(t.control('Apply display size').disabled);t.notPassed();}
    t.click('Preview Larger display size');assert.ok(find(t,'.px-zoom-preview-large'));assert.ok(!dev.classList.contains('px-practice-zoom'));
    t.click('Apply display size');assert.ok(dev.classList.contains('px-practice-zoom'));
    t.click('Preview Default size');assert.ok(dev.classList.contains('px-practice-zoom'));
    t.click('Apply display size');assert.ok(!dev.classList.contains('px-practice-zoom'));
 }],
 ['use-accessibility-menu-home',(t,solo)=>{
    const id=solo?'photos':'chrome';
    gear(t,'Accessibility','Accessibility Menu');assert.ok(!find(t,'[data-px=access-shortcut]'));
    t.click('Accessibility Menu shortcut');t.home();t.open(id);
    if(!solo){t.home();t.notPassed();t.open(id);}
    find(t,'[data-px=access-shortcut]').hit('click');
    assert.ok(find(t,'[aria-label="Accessibility Menu"]'));
    find(t,'[data-px=access-home]').hit('click');
    assert.equal(t.room.id,'home');assert.ok(!find(t,'[data-px=access-home]'));
 }]
];
for(const [id,play] of cases){
 const t=makeTest({realShell:true});t.window.SageAndroidExperience.open(id);
 for(let i=0;i<2;i++){
  play(t,!!i);assert.equal(t.progress(id),i?'completed':'independent',id);
  if(!i){assert.equal(t.nodes.androidNext.hidden,false,id);t.nodes.androidNext.hit('click');}
 }
 console.log('PASS both rounds in Android launcher / Settings:',id);
}
