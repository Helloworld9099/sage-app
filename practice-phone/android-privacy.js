/* Android simulator only. No native APIs, geolocation, media or OS permissions. */
(() => {
 'use strict';
 const menu = Object.freeze({
  location: Object.freeze({Maps:'maps'}),
  microphone: Object.freeze({'Keep Notes':'keep'})
 });
 const labels={unasked:'Not requested',deny:'Not allowed',while:'Only while using the app',once:'Ask every time'};
 const choices=Object.freeze(['deny','while','once']);
 const images=Object.freeze([
  Object.freeze({id:'Workshop',description:'A purple workshop flyer on the reading table.',art:'▣'}),
  Object.freeze({id:'Garden',description:'A flower bed along the garden path.',art:'✿'}),
  Object.freeze({id:'Lake',description:'A wooden dock beside the lake.',art:'≋'})
 ]);
 function create() {
  let grants=new Map(), media=new Map(), once=new Set();
  const key=(app,type)=>app+'/'+type;
  function valid(app,type){return Object.values(menu[type]||{}).includes(app);}
  const get=(app,type)=>valid(app,type)?grants.get(key(app,type))||'unasked':'unasked';
  const active=(app,type)=>get(app,type)==='while'||once.has(key(app,type));
  function set(app,type,scope) {
   if(!valid(app,type)||!choices.includes(scope))return false;
   grants.set(key(app,type),scope);
   if(scope==='once')once.add(key(app,type));else once.delete(key(app,type));
   return true;
  }
  function leave(app){for(const k of once)if(k.startsWith(app+'/'))once.delete(k);}
  function choosePhotos(app,selected){
   if(app!=='gmail'||!Array.isArray(selected)||selected.length<1||selected.length>images.length)return false;
   const ids=[...new Set(selected)];
   if(ids.length!==selected.length||ids.some(id=>!images.some(i=>i.id===id)))return false;
   media.set(app,ids);return true;
  }
  const photos=app=>[...(media.get(app)||[])];
  const removePhotos=app=>media.delete(app);
  const reset=()=>{grants.clear();once.clear();media.clear();};
  return {get,active,set,leave,choosePhotos,photos,removePhotos,reset};
 }
 const settingTitles={'permission-manager':'Permission manager','permission-microphone':'Microphone','permission-location':'Location'};
 const parent=page=>page==='permission-manager'?'security':page.startsWith('permission-')?'permission-manager':null;
 function renderSettings(page,privacy) {
  const setting=(id,label)=>'<button type="button" class="px-settings-row" data-settings="'+id+'"><span>'+label+'</span><span aria-hidden="true">›</span></button>';
  if(page==='security')return setting('permission-manager','Permission manager');
  if(page==='permission-manager')return setting('permission-microphone','Microphone')+setting('permission-location','Location');
  const type=page.slice('permission-'.length);
  if(!menu[type])return '';
  return Object.entries(menu[type]).map(([label,app])=>'<div class="px-settings-row"><span>'+label+'<small>'+labels[privacy.get(app,type)]+'</small></span></div>').join('')+
   '<p class="px-settings-label">Practice permissions only. No access to your real phone.</p>';
 }
 function settingsEvent(page,privacy){
  const type=page.slice('permission-'.length), apps=Object.values(menu[type]||{});
  if(apps.length!==1)return null;
  return {type:'privacy-review',permission:type,app:apps[0],scope:privacy.get(apps[0],type)};
 }
 window.SageAndroidPrivacy={create,images,settingTitles,parent,renderSettings,settingsEvent};
})();
