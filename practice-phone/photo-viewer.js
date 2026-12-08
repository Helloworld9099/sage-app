/* Full-screen viewer for built-in and simulated Camera captures only. */
(() => {
'use strict';
const paths = {
 back:'<path d="m14.5 5-7 7 7 7"/>',
 share:'<rect x="5" y="8.5" width="14" height="12" rx="2"/><path d="M12 15V2.5m-4 4 4-4 4 4"/>',
 heart:'<path d="M20.8 8.8c0 4.7-8.8 9.4-8.8 9.4S3.2 13.5 3.2 8.8A4.5 4.5 0 0 1 12 7.5a4.5 4.5 0 0 1 8.8 1.3Z"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8v.3"/>',
 film:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M8 5v14m8-14v14"/>'
};
const svg = (x) => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+paths[x]+'</svg>';
const esc = x => String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const photoButton=(action,label,contents,extra='')=>'<button type="button" class="pv-round" data-photo="'+action+'" aria-label="'+esc(label)+'"'+extra+'>'+contents+'</button>';

function init({screen,paint,selectPhoto}) {
 let current=null, controls=true, panel='', gesture=null, suppressedUntil=0;
 const favorites=new Set();
 const view=()=>screen.querySelector('.pv-viewer');
 const stage=()=>screen.querySelector('.pv-stage-hit');
 const strip=()=>screen.querySelector('.pv-filmstrip');
 const getItem=()=>current?.items.find(item=>item.key===current.key);
 const focusStage=()=>stage()?.focus({preventScroll:true});
 function syncStrip(){
  const list=strip(), chosen=list?.querySelector('[aria-current="true"]');
  if(!list||!chosen)return;
  const label=chosen.closest('.pv-thumbnail');
  list.scrollLeft=label.offsetLeft-(list.clientWidth-label.offsetWidth)/2;
 }
 function reset(){controls=true;panel='';gesture=null;suppressedUntil=0;}
 function render({key,fromCamera=false,items=[],visual,edit=''}) {
  const clean=[];const seen=new Set();
  for(const item of items){
   if(item&&typeof item.key==='string'&&typeof item.name==='string'&&!seen.has(item.key)){
    clean.push(item);seen.add(item.key);
   }
  }
  if(typeof key!=='string'||typeof visual!=='function'||!seen.has(key))return null;
  current={key,items:clean};
  const item=getItem(), backLabel=fromCamera?'Camera':'Photos', liked=favorites.has(key);
  queueMicrotask(syncStrip);
  const thumbs=clean.map(x=>{
   const selected=x.key===key;
   return '<div class="pv-thumbnail'+(selected?' pv-selected':'')+'"><div class="pv-thumbnail-art" aria-hidden="true">'+visual(x.key)+'</div>'+
    '<button type="button" data-photo="select" data-photo-key="'+esc(x.key)+'" aria-label="'+esc(x.name)+'"'+
    (selected?' aria-current="true"':'')+'></button></div>';
  }).join('');
  const panelBody=panel==='share'?'Practice preview only. This simulator does not send, print, or upload photos.':
   panel==='info'?'Sample photo. No location, device, or personal metadata is attached.':'';
  return '<section class="pv-viewer'+(controls?'':' pv-hidden')+'" aria-label="Photo viewer">'+
   '<header class="pv-header" data-photo-chrome'+(controls?'':' hidden')+'>'+
   '<button type="button" class="pv-round pv-back" data-a="back" aria-label="Back to '+esc(backLabel)+'">'+svg('back')+'</button>'+
   '<div class="pv-title"><h2 tabindex="-1">'+esc(item.name)+'</h2><span>Practice library</span></div>'+
   (fromCamera?'<button type="button" class="pv-all" data-a="photoAll">All Photos</button>':'<span></span>')+'</header>'+
   '<div class="pv-stage"><div class="pv-image" role="img" aria-label="'+esc(item.name)+'">'+visual(key)+'</div>'+
   '<button type="button" class="pv-stage-hit" data-photo="controls" aria-label="'+(controls?'Hide':'Show')+' photo controls" aria-keyshortcuts="ArrowLeft ArrowRight"></button></div>'+
   '<footer class="pv-footer" data-photo-chrome'+(controls?'':' hidden')+'>'+
   (panelBody?'<div class="pv-panel" role="status"><p>'+panelBody+'</p>'+photoButton('closePanel','Close photo '+panel,'Close')+'</div>':'')+
   '<div class="pv-filmstrip" role="group" aria-label="Photo thumbnails">'+thumbs+'</div>'+
   '<div class="pv-tools" role="group" aria-label="Photo actions">'+
   photoButton('share','Share options',svg('share'),panel==='share'?' aria-pressed="true"':' aria-pressed="false"')+
   photoButton('favorite',liked?'Remove practice favorite':'Mark practice favorite',svg('heart'),' aria-pressed="'+liked+'"')+
   '<div class="pv-edit">'+edit+'</div>'+
   photoButton('info','Photo information',svg('info'),panel==='info'?' aria-pressed="true"':' aria-pressed="false"')+
   '</div></footer></section>';
 }
 function switchTo(key,source='stage'){
  if(!current||key===current.key||!current.items.some(item=>item.key===key))return false;
  panel='';
  selectPhoto(key);
  if(source==='thumbnail'){
   const selected=strip()?.querySelector('[aria-current="true"]');
   selected?.focus({preventScroll:true});
  }else focusStage();
  return true;
 }
 function step(change){
  const index=current?.items.findIndex(item=>item.key===current.key)??-1;
  const next=index>=0?current.items[index+change]:null;
  return next?switchTo(next.key):false;
 }
 function toggleControls(){
  controls=!controls;panel='';
  const v=view();if(!v)return;
  v.classList.toggle('pv-hidden',!controls);
  for(const item of v.querySelectorAll('[data-photo-chrome]'))item.hidden=!controls;
  v.querySelector('.pv-panel')?.remove();
  for(const item of v.querySelectorAll('[data-photo="share"],[data-photo="info"]'))item.setAttribute('aria-pressed','false');
  stage()?.setAttribute('aria-label',controls?'Hide photo controls':'Show photo controls');
  if(controls)syncStrip();
 }
 function repaintFocus(action){
  paint();
  view()?.querySelector('[data-photo="'+action+'"]')?.focus({preventScroll:true});
 }
 screen.addEventListener('click',e=>{
  const element=e.target.closest('[data-photo]');
  if(!element||!element.closest('.pv-viewer')||element.closest('[inert]'))return;
  const action=element.dataset.photo;
  if(action==='controls'){
   if(Date.now()<suppressedUntil&&e.detail!==0){e.preventDefault();return;}
   toggleControls();
  }else if(action==='select')switchTo(element.dataset.photoKey,'thumbnail');
  else if(action==='favorite'&&current){
   if(favorites.has(current.key))favorites.delete(current.key);else favorites.add(current.key);
   const liked=favorites.has(current.key);
   element.setAttribute('aria-pressed',String(liked));
   element.setAttribute('aria-label',liked?'Remove practice favorite':'Mark practice favorite');
  }else if(action==='share'||action==='info'){
   panel=action===panel?'':action;repaintFocus(action);
  }else if(action==='closePanel'&&panel){
   const previous=panel;panel='';repaintFocus(previous);
  }
 });
 screen.addEventListener('pointerdown',e=>{
  const target=e.target.closest('.pv-stage-hit');
  if(!target||target.closest('[inert]')||e.isPrimary===false||e.button!==0)return;
  gesture={id:e.pointerId,startX:e.clientX,startY:e.clientY,target,drag:false};
  suppressedUntil=0;
  try{target.setPointerCapture?.(e.pointerId);}catch{}
 });
 screen.addEventListener('pointermove',e=>{
  if(!gesture||e.pointerId!==gesture.id)return;
  const dx=e.clientX-gesture.startX,dy=e.clientY-gesture.startY;
  if(Math.abs(dx)>12&&Math.abs(dx)>Math.abs(dy)*1.25){
   gesture.drag=true;
   if(!screen.closest('.device.reduce')&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
    const image=view()?.querySelector('.pv-image');
    image?.style.setProperty('--pv-drag',Math.max(-32,Math.min(32,dx*.19))+'px');
   }
  }
 });
 function finish(e,commit){
  if(!gesture||e.pointerId!==gesture.id)return;
  const move=gesture;gesture=null;
  const dx=e.clientX-move.startX,dy=e.clientY-move.startY;
  view()?.querySelector('.pv-image')?.style.removeProperty('--pv-drag');
  if(move.drag||(Number.isFinite(dx)&&Number.isFinite(dy)&&Math.hypot(dx,dy)>16))suppressedUntil=Date.now()+450;
  if(commit&&Math.abs(dx)>=42&&Math.abs(dx)>Math.abs(dy)*1.25){
   step(dx<0?1:-1);
  }
 }
 screen.addEventListener('pointerup',e=>finish(e,true));
 screen.addEventListener('pointercancel',e=>finish(e,false));
 screen.addEventListener('lostpointercapture',e=>finish(e,false));
 screen.addEventListener('keydown',e=>{
  if(!e.target.closest('.pv-stage-hit, .pv-filmstrip')||e.target.closest('[inert]'))return;
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault();
   const index=current?.items.findIndex(item=>item.key===current.key)??-1;
   const next=index>=0?current.items[index+(e.key==='ArrowRight'?1:-1)]:null;
   if(next)switchTo(next.key,e.target.closest('.pv-filmstrip')?'thumbnail':'stage');
  }
 });
 return Object.freeze({render,reset});
}
window.PracticePhotoViewer=Object.freeze({init});
})();
