/* Simulates Camera and nondestructive sample-photo edits. No camera, mic or Photos API. */
(() => {
'use strict';
const modes = [
 ['timelapse','Time-lapse',true],['slomo','Slo-mo',true],['cinematic','Cinematic',true],
 ['video','Video',true],['photo','Photo',false],['portrait','Portrait',false],
 ['pano','Pano',false],['spatial','Spatial',true]
];
const cameraRatios = {'4_3':'4:3','1_1':'Square','16_9':'16:9'};
const cropRatios = {original:'Original',square:'Square',portrait:'9:16',wide:'16:9'};
const filters = {original:'Original',vivid:'Vivid',warm:'Vivid Warm',cool:'Dramatic Cool',mono:'Mono',noir:'Noir'};
const adjust = {exposure:'Exposure',brilliance:'Brilliance',contrast:'Contrast',brightness:'Brightness',saturation:'Saturation',warmth:'Warmth'};
const baseEdit = Object.freeze({ratio:'original',rotation:0,flip:false,straighten:0,zoom:0,panX:0,panY:0,filter:'original',intensity:100,
 exposure:0,brilliance:0,contrast:0,brightness:0,saturation:0,warmth:0});
const icons = {
 flash:'<path d="m14 2-9 12h6l-1 8 9-12h-6z"/>', live:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="10" stroke-dasharray="1 3"/>',
 options:'<path d="m6 15 6-6 6 6"/>', grid:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18m6-18v18M3 9h18M3 15h18"/>',
 rotate:'<path d="M20 9a8 8 0 0 0-13-4L4 8m0-4v4h4m-4 7a8 8 0 0 0 13 4l3-3m-4 0h4v4"/>',
 crop:'<path d="M6 2v16h16M2 6h16v16m-8-8 4-4"/>', flip:'<path d="M12 3v18M3 17l5-10v10zm18 0-5-10v10z"/>',
 adjust:'<circle cx="12" cy="12" r="7"/><path d="M10 12h4m-2-2v4M12 1v2m0 18v2M1 12h2m18 0h2"/>',
 filters:'<circle cx="12" cy="8" r="5"/><circle cx="8" cy="15" r="5"/><circle cx="16" cy="15" r="5"/>',
 library:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m5 16 5-6 4 4 2-2 3 4"/><circle cx="16" cy="9" r="1"/>',
 cropRatio:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M8 5v14m8-14v14"/>'
};
const esc = x => String(x).replace(/[&<>"']/g,y=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[y]));
const icon = k => '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icons[k]+'</svg>';
const btn = (action,label,body,opts={}) => '<button type="button" class="'+(opts.cls||'')+'" data-camera="'+action+'"'+
 (opts.value===undefined?'':' data-cam-value="'+esc(opts.value)+'"')+' aria-label="'+esc(label)+'"'+
 (opts.pressed===undefined?'':' aria-pressed="'+Boolean(opts.pressed)+'"')+(opts.disabled?' disabled':'')+'>'+body+'</button>';
const range = (key,label,value,min,max) => '<label class="pc-editor-range"><span>'+esc(label)+'</span><output aria-hidden="true">'+value+
 '</output><input type="range" data-camera-range="'+key+'" min="'+min+'" max="'+max+'" value="'+value+'"></label>';
const clamp = (n,min,max) => Math.min(max,Math.max(min,n));
const fillArt = html => html.replace(/^<svg(?=\s)/,'<svg preserveAspectRatio="xMidYMid slice"');
const pad = n => String(n).padStart(2,'0');
const secondsLabel = secs => pad(Math.floor(secs/60))+':'+pad(secs%60);
function filterStyle(e) {
 const strength = e.intensity / 100;
 const extra = {original:[1,1,0,0,1],vivid:[1.4,1.06,0,0,1.04],warm:[1.27,1.04,.26,0,1.04],
  cool:[.89,1.18,0,-17,.97],mono:[0,1.12,0,0,1.01],noir:[0,1.43,0,0,.88]}[e.filter];
 const blend=(n,target)=>n+(target-n)*strength;
 const saturation=clamp(blend(1,extra[0]) + e.saturation*.007,0,2.5);
 const contrast=clamp(blend(1,extra[1]) + e.contrast*.006 + e.brilliance*.002,.25,2.3);
 const sepia=clamp(extra[2]*strength + Math.max(e.warmth,0)*.004,0,.65);
 const hue=extra[3]*strength - Math.min(e.warmth,0)*.22;
 const brightness=clamp(blend(1,extra[4]) + e.exposure*.007 + e.brightness*.005 + e.brilliance*.003,.2,2.5);
 return 'brightness('+brightness.toFixed(3)+') contrast('+contrast.toFixed(3)+') saturate('+saturation.toFixed(3)+') sepia('+sepia.toFixed(3)+') hue-rotate('+hue.toFixed(2)+'deg)';
}
function cropStyle(e) {
 const ratio={original:'5/3',square:'1/1',portrait:'9/16',wide:'16/9'}[e.ratio];
 const invert=e.rotation%180!==0;
 const components=ratio.split('/').map(Number);
 const actual=components[0]/components[1];
 const displayed=e.ratio==='original'&&invert?'3/5':ratio;
 const base=invert?Math.max(1,actual):1;
 const zoom=base*(1+e.zoom*.013+Math.abs(e.straighten)*.017+Math.max(Math.abs(e.panX),Math.abs(e.panY))*.003);
 return {ratio:displayed, transform:'translate('+e.panX*.34+'%, '+e.panY*.34+'%) rotate('+(e.rotation+e.straighten)+'deg) scale('+zoom.toFixed(3)+') scaleX('+(e.flip?-1:1)+')',filter:filterStyle(e)};
}
function art(html,e) {
 if(!e)return html;
 const style=cropStyle(e);
 return '<div class="pc-edited-art" style="--pc-ratio:'+style.ratio+'"><div class="pc-edited-inner" style="transform:'+style.transform+';filter:'+style.filter+'">'+fillArt(html)+'</div></div>';
}
function init({screen,paint,picture,capture,openPhoto}) {
 const state={mode:'photo',options:false,flash:'auto',live:false,grid:false,timer:0,ratio:'4_3',zoom:1,front:false,scene:0,focus:null,latest:null,latestSample:'garden',recorded:false,status:'No camera or microphone access'};
 const saved=new Map(), capturedLook=new Map();
 let editing=null, toolbar=null, shutterTimeout=0, recordInterval=0, recordStart=0, remaining=0, pointer=null;
 const cameraSeen=()=>Boolean(screen.querySelector('.pc-camera'));
 const sceneKeys=['garden','lake','harbor'];
 const img=(key)=>picture(key);
 const activeMode=()=>modes.find(item=>item[0]===state.mode);
 const cameraKey=()=>state.front?'garden':sceneKeys[state.scene];
 const applyCaptureLook=(metadata)=>{
  let ratio={ '4_3':'original','1_1':'square','16_9':'wide'}[metadata.ratio];
  if(metadata.mode==='pano')ratio='wide';
  const exposure=metadata.flash==='on'?13:0;
  return {...baseEdit,ratio,flip:metadata.front,zoom:Math.round((metadata.zoom-1)*43),exposure};
 };
 const tick=()=>{const node=screen.querySelector('[data-camera-clock]');if(node)node.textContent=secondsLabel(Math.floor((Date.now()-recordStart)/1000));};
 function centerMode(){
  const mode=screen.querySelector('.pc-mode[aria-pressed="true"]');
  if(mode){const strip=mode.parentElement;strip.scrollLeft=mode.offsetLeft-(strip.clientWidth-mode.offsetWidth)/2;}
 }
 function update(e,action,value){
  paint();
  const options=Array.from(screen.querySelectorAll('[data-camera]'));
  const match=options.find(b=>b.dataset.camera===action&&(value===undefined||b.dataset.camValue===value));
  match?.focus({preventScroll:true});
  centerMode();
 }
 function stopTimers(){
  if(shutterTimeout){clearInterval(shutterTimeout);shutterTimeout=0;}
  if(recordInterval){clearInterval(recordInterval);recordInterval=0;}
  remaining=0;recordStart=0;
 }
 function onLeave(){if(remaining||recordStart)state.status='Capture interrupted. No media was saved.';stopTimers();state.options=false;}
 function saveCapture(){
  const src=cameraKey();
  const settings={mode:state.mode,ratio:state.ratio,zoom:state.zoom,front:state.front,flash:state.flash,live:state.live};
  let key=typeof capture==='function'?capture(src,settings):src;
  if(typeof key!=='string'||!key)key=src;
  state.latest=key;state.latestSample=src;state.recorded=activeMode()[2];
  if(key!==src){const look=applyCaptureLook(settings);capturedLook.set(key,look);saved.set(key,look);}
  state.status=state.recorded?'Recording practice complete. A sample still was added to Photos.':'Sample photo added to Photos.';
  update(null,'shutter');
  const frame=screen.querySelector('.pc-view');
  if(!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches&&!screen.closest('.device.reduce'))
   frame?.animate?.([{opacity:.32},{opacity:1}],{duration:150});
 }
 function shutter(){
  if(recordStart){stopTimers();saveCapture();return;}
  if(remaining){stopTimers();state.status='Timer cancelled.';update(null,'shutter');return;}
  if(activeMode()[2]){
   recordStart=Date.now();state.status='Simulated recording. No audio or video is recorded.';
   update(null,'shutter');tick();
   recordInterval=setInterval(()=>{if(!cameraSeen()){onLeave();return;}tick();},250);
   return;
  }
  if(state.timer){
   remaining=state.timer;state.status='Countdown started. Tap the shutter again to cancel.';
   update(null,'shutter');
   shutterTimeout=setInterval(()=>{
    if(!cameraSeen()){onLeave();return;}
    remaining--;
    if(!remaining){stopTimers();saveCapture();return;}
    const node=screen.querySelector('[data-camera-countdown]');if(node)node.textContent=remaining;
   },1000);
   return;
  }
  saveCapture();
 }
 function controls() {
  const flashLabel='Flash: '+state.flash;
  return '<div class="pc-controls" role="group" aria-label="Camera options">'+
   btn('flash',flashLabel,icon('flash')+'<span>Flash<br>'+esc(state.flash)+'</span>',{cls:'pc-opt'})+
   btn('timer','Timer: '+(state.timer?state.timer+' seconds':'off'),'<span aria-hidden="true">◷</span><span>Timer<br>'+(state.timer?state.timer+'s':'Off')+'</span>',{cls:'pc-opt'})+
   btn('ratio','Aspect ratio: '+cameraRatios[state.ratio],icon('cropRatio')+'<span>'+cameraRatios[state.ratio]+'</span>',{cls:'pc-opt'})+
   btn('grid','Grid',icon('grid')+'<span>Grid</span>',{cls:'pc-opt',pressed:state.grid})+
   btn('scene','Change sample scene',icon('library')+'<span>Scene</span>',{cls:'pc-opt'})+
   '</div>';
 }
 function render() {
  queueMicrotask(centerMode);
  const mode=activeMode(), recording=Boolean(recordStart), disabled=recording||Boolean(remaining);
  const row=modes.map(([key,label])=>btn('mode',label,esc(label),{value:key,cls:'pc-mode',pressed:state.mode===key,disabled})).join('');
  const zoom=[.5,1,2].map(value=>btn('zoom',value+'× zoom',value+'×',{value,cls:'pc-lens',pressed:state.zoom===value,disabled})).join('');
  const previewFilters=state.mode==='portrait'?' pc-portrait':'';
  const previewAspect=state.mode==='pano'||state.ratio==='16_9'?' pc-wide':state.ratio==='1_1'?' pc-square':'';
  const thumb=state.latest?art(img(state.latest),saved.get(state.latest)):icon('library');
  return '<section class="pc-camera"><h2 class="pc-sr" tabindex="-1">Camera</h2><div class="pc-top">'+
   btn('flash','Flash: '+state.flash,icon('flash'),{cls:'pc-round',pressed:state.flash==='on',disabled})+
   (recording?'<span class="pc-label pc-recording" data-camera-clock>00:00</span>':'<span class="pc-label">Practice Camera</span>')+
   btn('live','Live Photo preview',icon('live'),{cls:'pc-round',pressed:state.live,disabled:mode[0]!=='photo'||disabled})+
   btn('options','Camera controls',icon('options'),{cls:'pc-round pc-options-toggle',pressed:state.options,disabled})+
   '</div><div class="pc-view'+previewAspect+previewFilters+'" data-camera-scene>'+
   '<div class="pc-scene" style="--pc-zoom:'+Math.max(1,state.zoom)+';--pc-mirror:'+(state.front?-1:1)+';--pc-widezoom:'+state.zoom+'">'+fillArt(img(cameraKey()))+'</div>'+
   (state.grid?'<div class="pc-gridlines" aria-hidden="true"></div>':'')+
   (state.focus?'<div class="pc-focus" style="--pc-fx:'+state.focus.x+'%;--pc-fy:'+state.focus.y+'%" aria-hidden="true"></div>':'')+
   (remaining?'<strong class="pc-count" data-camera-countdown>'+remaining+'</strong>':'')+
   (state.mode==='pano'?'<div class="pc-pano-hint">Panorama framing preview</div>':'')+
   (state.mode==='spatial'?'<div class="pc-pano-hint">Spatial mode preview · No 3D capture</div>':'')+
   '<div class="pc-lenses" role="group" aria-label="Zoom">'+zoom+'</div></div>'+
   (state.options&&!disabled?controls():'')+
   '<div class="pc-mode-strip" role="group" aria-label="Camera modes">'+row+'</div><div class="pc-shutter-row">'+
   btn('latest',state.latest?'Open latest photo in Photos':'Open sample photo in Photos',thumb,{cls:'pc-thumb'})+
   btn('shutter',recording?'Stop sample recording':remaining?'Cancel timer':mode[2]?'Start sample recording':'Take sample photo',
       '<span></span>',{cls:'pc-shutter'+(mode[2]?' pc-video':'')+(recording?' pc-record':'')})+
   btn('flip','Switch front or rear camera',icon('rotate'),{cls:'pc-round pc-flip',pressed:state.front,disabled})+
   '</div><p class="pc-camera-status" role="status">'+esc(state.status)+'</p></section>';
 }
 function decorate(html,key){ return art(html,saved.get(key)); }
 function renderPhotoActions(key){
  if(!key)return '';
  return '<div class="pc-photo-actions">'+btn('edit','Edit photo','Edit',{value:key,cls:'pc-open-edit'})+'</div>';
 }
 function renderEditor(key){
  if(!editing||editing.key!==key)return null;
  const e=editing.draft,active=editing.tool;
  const tabs=[['adjust','Adjust'],['filters','Filters'],['crop','Crop']].map(([name,label])=>
   btn('tool',label,icon(name)+'<span>'+label+'</span>',{value:name,cls:'pc-edit-tool',pressed:name===active})).join('');
  let controlsHTML='';
  if(active==='adjust'){
   controlsHTML='<div class="pc-editor-pills" role="group" aria-label="Adjustments">'+Object.entries(adjust).map(([name,label])=>
    btn('adjust',label,label,{value:name,cls:'pc-pill',pressed:editing.adjustment===name})).join('')+'</div>'+
    range(editing.adjustment,adjust[editing.adjustment],e[editing.adjustment],-100,100);
  } else if(active==='filters'){
   controlsHTML='<div class="pc-filter-strip" role="group" aria-label="Filter options">'+Object.entries(filters).map(([name,label])=>
    btn('filter',label,art(img(key),{...baseEdit,filter:name})+'<span>'+label+'</span>',{value:name,cls:'pc-filter',pressed:e.filter===name})).join('')+'</div>'+
    (e.filter==='original'?'':range('intensity','Filter Intensity',e.intensity,0,100));
  } else {
   controlsHTML='<div class="pc-editor-pills" role="group" aria-label="Transform">'+btn('rotate','Rotate 90 degrees',icon('rotate')+' Rotate',{cls:'pc-pill'})+
     btn('mirror','Flip horizontally',icon('flip')+' Flip',{cls:'pc-pill',pressed:e.flip})+
     btn('cropReset','Reset crop geometry','Reset',{cls:'pc-pill'})+'</div>'+
    '<div class="pc-editor-pills" role="group" aria-label="Crop aspect ratio">'+Object.entries(cropRatios).map(([name,label])=>
     btn('cropRatio',label,label,{value:name,cls:'pc-pill',pressed:e.ratio===name})).join('')+'</div>'+
    range('straighten','Straighten',e.straighten,-30,30)+range('zoom','Crop Zoom',e.zoom,0,100)+
    range('panX','Horizontal Position',e.panX,-70,70)+range('panY','Vertical Position',e.panY,-70,70);
  }
  return '<section class="pc-editor"><header class="pc-editor-top">'+btn('cancelEdit','Cancel editing','Cancel',{cls:'pc-cancel'})+
   '<h2 tabindex="-1">Edit Photo</h2>'+btn('doneEdit','Done editing','Done',{cls:'pc-done'})+'</header>'+
   '<div class="pc-edit-body"><div class="pc-edit-frame'+(active==='crop'?' pc-crop-frame':'')+'" data-editor-preview role="img" aria-label="Sample photo edit preview">'+art(img(key),editing.original?editing.originalCapture:e)+'</div>'+
   (toolbar?'<p class="pc-editor-note" role="status">'+esc(toolbar)+'</p>':'')+
   '<div class="pc-editor-controls">'+controlsHTML+'</div></div><footer><nav aria-label="Photo edit tools">'+tabs+'</nav>'+
   '<div class="pc-editor-utility">'+btn('originalPreview',editing.original?'Show edited':'Show original',editing.original?'Show edited':'Original',{cls:'pc-small-tool',pressed:editing.original})+
   btn('revert','Revert to original','Revert',{cls:'pc-small-tool'})+'</div></footer></section>';
 }
 function cancelEditor(){if(!editing)return false;editing=null;toolbar=null;return true;}
 function changeEdit(action,value){
  if(!editing)return false;
  const draft=editing.draft;
  if(action==='tool'&&['adjust','crop','filters'].includes(value)){editing.tool=value;editing.original=false;}
  else if(action==='adjust'&&Object.hasOwn(adjust,value)){editing.adjustment=value;editing.original=false;}
  else if(action==='filter'&&Object.hasOwn(filters,value)){draft.filter=value;editing.original=false;}
  else if(action==='cropRatio'&&Object.hasOwn(cropRatios,value)){draft.ratio=value;editing.original=false;}
  else if(action==='mirror'){draft.flip=!draft.flip;editing.original=false;}
  else if(action==='rotate'){draft.rotation=(draft.rotation+270)%360;editing.original=false;}
  else if(action==='cropReset'){for(const key of ['rotation','flip','straighten','ratio','zoom','panX','panY'])draft[key]=baseEdit[key];editing.original=false;}
  else if(action==='revert'){editing.draft={...(editing.originalCapture||baseEdit)};editing.original=false;toolbar='Original restored. Tap Done to keep it.';}
  else if(action==='originalPreview'){editing.original=!editing.original;toolbar=editing.original?'Showing original sample photo.':'Showing your edits.';}
  else return false;
  return true;
 }
 function cameraClick(e){
  const el=e.target.closest('[data-camera]');if(!el||el.disabled||el.closest('[inert]'))return;
  const {camera:action,camValue:value}=el.dataset;
  if(action==='edit'){
   if(editing)return;
   editing={key:value,draft:{...(saved.get(value)||baseEdit)},originalCapture:capturedLook.get(value),tool:'adjust',adjustment:'exposure',original:false};
   toolbar=null;update(e,'doneEdit');return;
  }
  if(action==='cancelEdit'){const key=editing?.key;if(cancelEditor())update(e,'edit',key);return;}
  if(action==='doneEdit'){
   if(!editing)return;
   const {key,draft}=editing; saved.set(key,{...draft});cancelEditor();update(e,'edit',key);return;
  }
  if(changeEdit(action,value)){update(e,action,value);return;}
  if(!cameraSeen())return;
  if(action==='shutter'){shutter();return;}
  if(action==='latest'){onLeave();openPhoto(state.latest||state.latestSample);return;}
  if(recordStart||remaining)return;
  if(action==='mode'&&modes.some(m=>m[0]===value)){state.mode=value;state.options=false;state.focus=null;state.status='';}
  else if(action==='zoom'&&[.5,1,2].includes(Number(value)))state.zoom=Number(value);
  else if(action==='flash'){state.flash={auto:'on',on:'off',off:'auto'}[state.flash];state.status='Flash '+state.flash+' · simulated';}
  else if(action==='options')state.options=!state.options;
  else if(action==='live'){state.live=!state.live;state.status=state.live?'Live Photo preview on. Only a still image is saved.':'';}
  else if(action==='ratio'){const choices=Object.keys(cameraRatios);state.ratio=choices[(choices.indexOf(state.ratio)+1)%choices.length];}
  else if(action==='timer')state.timer={0:3,3:5,5:10,10:0}[state.timer];
  else if(action==='grid')state.grid=!state.grid;
  else if(action==='flip')state.front=!state.front;
  else if(action==='scene'){state.scene=(state.scene+1)%sceneKeys.length;state.front=false;}
  else return;
  update(e,action,value);
 }
 screen.addEventListener('click',cameraClick);
 screen.addEventListener('input',e=>{
  const key=e.target.dataset.cameraRange;
  if(!editing||!key||!Object.hasOwn(baseEdit,key))return;
  const value=Number(e.target.value);
  if(!Number.isFinite(value))return;
  editing.draft[key]=clamp(value,Number(e.target.min),Number(e.target.max));
  editing.original=false;
  const node=screen.querySelector('[data-editor-preview]');
  if(node)node.innerHTML=art(img(editing.key),editing.draft);
  const original=screen.querySelector('[data-camera="originalPreview"]');
  if(original){original.setAttribute('aria-pressed','false');original.textContent='Original';original.setAttribute('aria-label','Show original');}
  const meter=e.target.parentElement.querySelector('output');if(meter)meter.textContent=editing.draft[key];
 });
 screen.addEventListener('pointerdown',e=>{
  if(!e.target.closest('[data-camera-scene]')||e.target.closest('button')||!e.isPrimary)return;
  pointer={x:e.clientX,y:e.clientY};
 });
 screen.addEventListener('pointerup',e=>{
  const start=pointer;pointer=null;
  const frame=e.target.closest('[data-camera-scene]');
  if(!start||!frame||e.target.closest('button')||recordStart||remaining)return;
  const dx=e.clientX-start.x, dy=e.clientY-start.y;
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.35){
   const index=modes.findIndex(item=>item[0]===state.mode);
   state.mode=modes[clamp(index+(dx<0?1:-1),0,modes.length-1)][0];state.focus=null;state.options=false;state.status='';update(null,'mode',state.mode);
  }else if(Math.abs(dx)<12&&Math.abs(dy)<12){
   const bounds=frame.getBoundingClientRect();
   if(bounds.width&&bounds.height){
    state.focus={x:clamp((e.clientX-bounds.x)*100/bounds.width,7,93).toFixed(1),y:clamp((e.clientY-bounds.y)*100/bounds.height,9,79).toFixed(1)};
    update(null);
   }
  }
 });
 screen.addEventListener('pointercancel',()=>{pointer=null;});
 return Object.freeze({render,renderEditor,renderPhotoActions,decorate,isEditing:key=>Boolean(editing&&(!key||editing.key===key)),cancelEditor,onLeave});
}
window.PracticeCamera=Object.freeze({init});
})();
