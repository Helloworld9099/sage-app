/* Local Practice Phone simulators. Layout reference: Apple iPhone User Guide, iOS 26.
   All documents, text, examples, and artwork here are local fixtures. */
(() => {
'use strict';
const paths={
 search:'<circle cx="10" cy="10" r="6"/><path d="m14.5 14.5 5 5"/>',
 plus:'<path d="M12 5v14M5 12h14"/>', more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
 back:'<path d="m14 5-7 7 7 7"/>', right:'<path d="m9.5 6 6 6-6 6"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>', check:'<path d="m5 12 4 4L19 6"/>',
 list:'<path d="M10 6h9m-9 6h9m-9 6h9M5 6h.3m-.3 6h.3m-.3 6h.3"/>',
 addlist:'<rect x="4" y="4" width="14" height="16" rx="3"/><path d="M11 8h4m-4 4h3M7.5 8h.2m-.2 4h.2"/><circle cx="18" cy="17" r="4.5" fill="white"/><path d="M18 15v4m-2-2h4"/>',
 today:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18m-13 5h3m2 2h3"/>',
 scheduled:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-14 4h.2m4.8 0h.2m4.8 0h.2M7 17h.2m4.8 0h.2m4.8 0h.2"/>',
 all:'<path d="m3 12 3-6h12l3 6v7H3Zm0 1h6l1.5 2h3L15 13h6"/>',
 flag:'<path d="M5 21V4m0 1c5-4 9 3 14 0v10c-5 3-9-4-14 0"/>',
 basket:'<path d="m8 3-5 8m13-8 5 8M3 11h18l-2 10H5Zm6 3 1 4m5-4-1 4m-2-4v4"/>',
 folder:'<path d="M2.7 8a2 2 0 0 1 2-2h4.8l2 2H19a2.3 2.3 0 0 1 2.3 2.3v7.6a2.3 2.3 0 0 1-2.3 2.3H4.9A2.2 2.2 0 0 1 2.7 18V8Z"/><path d="M3 10h18"/>',
 cloud:'<path d="M7 19a4 4 0 1 1-.7-7.9 5.8 5.8 0 0 1 11.1-1A4.5 4.5 0 1 1 18 19H7Z"/>',
 iphone:'<rect x="7" y="2.8" width="10" height="18.4" rx="2"/><path d="M11 5.5h2m-1 13.2h.1"/>',
 download:'<circle cx="12" cy="12" r="9"/><path d="M12 7v9m-4-4 4 4 4-4"/>',
 trash:'<path d="M5 6h14M9 6V3h6v3m2 0-.7 15H7.7L7 6m3 4v7m4-7v7"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
 shared:'<path d="M8 12a3.2 3.2 0 1 0 0-6.4A3.2 3.2 0 0 0 8 12Zm8.4-1a2.5 2.5 0 1 0 0-5m-14 14v-2a4 4 0 0 1 4-4h3.2a4 4 0 0 1 4 4v2m2.5-6.7h1.8c2.2 0 3.7 1.4 3.7 3.4V19"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11.3v5m0-8.4h.1"/>',
 grid:'<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
 doc:'<path d="M6 3h8l4 4v14H6Zm8 0v5h4M9 12h6m-6 4h6"/>'
};
const i=k=>'<svg class="rf-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[k]||'')+'</svg>';
const e=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const b=(action,content,cl='',value='',label='')=>'<button type="button" data-rf="'+action+'"'+(value?' data-rf-value="'+e(value)+'"':'')+' class="'+cl+'"'+(label?' aria-label="'+e(label)+'"':'')+'>'+content+'</button>';
const disc=(action,glyph,label,value='')=>b(action,i(glyph),'rf-disc',value,label);
const menu=(items)=>'<div class="rf-menu">'+items.join('')+'</div>';
const iconPill=(k,cl='')=>'<span class="rf-group-icon '+cl+'">'+i(k)+'</span>';
const softNote=msg=>'<p class="rf-note">'+msg+'</p>';
const scroll=(body,extra='')=>'<div class="rf-scroll '+extra+'">'+body+'</div>';
const qnorm=s=>String(s).trim().normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g,'');
const searchbox=(label,value,kind)=>'<label class="rf-search">'+i('search')+'<input type="search" data-rf-search="'+kind+'" placeholder="'+e(label)+'" aria-label="'+e(label)+'" maxlength="70" autocomplete="off" value="'+e(value)+'"></label>';

const smart=[['today','Today','today','blue'],['scheduled','Scheduled','scheduled','red'],['all','All','all','charcoal'],['flagged','Flagged','flag','orange'],['completed','Completed','check','grey'],['groceries','Groceries','basket','gold']];
const records=[
 {id:'seed-library',title:'Bring library books',notes:'',list:'mylist',date:'today',flag:false,done:false},
 {id:'seed-notebook',title:'Pack a notebook',notes:'For the sample workshop.',list:'mylist',date:'tomorrow',flag:true,done:false},
 {id:'seed-apples',title:'Pick up apples',notes:'',list:'groceries',date:'',flag:false,done:false}
];
const rlists=[{id:'mylist',name:'My List',tone:'purple',icon:'list'},{id:'groceries',name:'Groceries',tone:'gold',icon:'basket'}];
const reminder={view:'home',query:'',search:false,form:null,menu:false,showDone:false};
let nextReminder=1,nextList=1,nextFileFolder=1;
const dateNames={'':'No date',today:'Today',tomorrow:'Tomorrow',weekend:'This Weekend',week:'Next Week'};
const findList=id=>rlists.find(x=>x.id===id);
const findItem=id=>records.find(x=>x.id===id);
const meta=id=>smart.find(x=>x[0]===id);
const listLabel=id=>meta(id)?.[1]||findList(id)?.name||'Reminders';
const listTone=id=>meta(id)?.[3]||findList(id)?.tone||'purple';
function listFilter(id,onlyOpen=false){
 const rows=records.filter(x=>id==='completed'?x.done:id==='today'?x.date==='today':id==='scheduled'?Boolean(x.date):id==='all'?true:id==='flagged'?x.flag:x.list===id);
 return id==='completed'?rows: rows.filter(x=>!x.done||(!onlyOpen&&reminder.showDone));
}
function reminderRows(rows){
 if(!rows.length)return '<p class="rf-empty">No reminders</p>';
 return '<div class="rf-group">'+rows.map(r=>'<div class="rf-reminder-row">'+
 b('r-toggle','<span class="rf-check'+(r.done?' rf-checked':'')+'">'+(r.done?i('check'):'')+'</span>','rf-check-target',r.id,r.done?'Mark '+r.title+' incomplete':'Complete '+r.title)+
 '<div class="rf-reminder-copy"><strong class="'+(r.done?'rf-done-text':'')+'">'+e(r.title)+'</strong>'+
 (r.notes?'<small>'+e(r.notes)+'</small>':'')+(r.date?'<small class="rf-date-note">'+dateNames[r.date]+'</small>':'')+'</div>'+
 (r.flag?'<span class="rf-flagged" aria-label="Flagged">'+i('flag')+'</span>':'')+disc('r-edit','info','Details for '+r.title,r.id)+'</div>').join('')+'</div>';
}
function reminderResults(){
 const q=qnorm(reminder.query);
 return q?reminderRows(records.filter(x=>qnorm([x.title,x.notes,listLabel(x.list)].join(' ')).includes(q))):'<p class="rf-empty">Search your practice reminders.</p>';
}
function reminderHome(){
 const tiles=smart.map(([id,label,glyph,tone])=>{
  const count=listFilter(id,true).length;
  return b('r-list','<span class="rf-tile-top">'+i(glyph)+(id!=='completed'?'<strong>'+count+'</strong>':'')+'</span><span>'+label+'</span>','rf-tile rf-'+tone,id,label+', '+count+' reminders');
 }).join('');
 const userLists=rlists.map(x=>b('r-list',iconPill(x.icon,'rf-'+x.tone)+'<strong>'+e(x.name)+'</strong><span>'+listFilter(x.id,true).length+'</span>'+i('right'),'rf-location',x.id)).join('');
 return '<header class="rf-r-toolbar"><h2 class="rf-sr" tabindex="-1">Reminders</h2><div class="rf-toolbar-pill">'+disc('r-search','search','Search reminders')+disc('r-addlist','addlist','Add List')+disc('r-menu','more','Reminders options')+'</div>'+
 (reminder.menu?menu([b('r-addlist',i('addlist')+' Add List'),b('r-list',i('check')+' Completed','','completed')]):'')+'</header>'+
 scroll((reminder.search?searchbox('Search Reminders',reminder.query,'r')+'<div data-rf-results="r">'+reminderResults()+'</div>':'<div class="rf-smart-grid">'+tiles+'</div><h3 class="rf-section-title">My Lists</h3><div class="rf-group">'+userLists+'</div>')+softNote('Practice only. No real reminders or notifications are created.'),'rf-r-content')+
 '<div class="rf-r-footer">'+b('r-new',i('plus'),'rf-fab','','New Reminder')+'</div>';
}
function reminderList(){
 const view=reminder.view, done=reminder.showDone;
 return '<header class="rf-r-toolbar rf-split">'+disc('r-home','back','Back to reminders')+disc('r-menu','more','List options')+
 (reminder.menu?menu([b('r-showdone',i('check')+' '+(done?'Hide Completed':'Show Completed')),b('r-new',i('plus')+' New Reminder')]):'')+'</header>'+
 scroll('<h2 class="rf-title rf-text-'+listTone(view)+'" tabindex="-1">'+e(listLabel(view))+'</h2>'+reminderRows(listFilter(view))+softNote('Practice list only. No notifications are scheduled.'),'rf-r-content')+
 '<div class="rf-r-footer">'+b('r-new',i('plus'),'rf-fab','','New Reminder')+'</div>';
}
function reminderEditor(){
 const f=reminder.form, addList=f.kind==='list', title=addList?'New List':f.id?'Reminder Details':'New Reminder';
 const selected=rlists.map(x=>'<option value="'+e(x.id)+'"'+(x.id===f.list?' selected':'')+'>'+e(x.name)+'</option>').join('');
 return '<form class="rf-editor" data-rf-form="r"><header class="rf-modal-head">'+disc('r-cancel','close','Cancel')+'<h2 tabindex="-1">'+title+'</h2><button type="submit" class="rf-disc rf-confirm" aria-label="'+(addList?'Add List':'Done')+'"'+(!f.title.trim()?' disabled':'')+'>'+i('check')+'</button></header>'+
 scroll('<div class="rf-group rf-field-group"><label><span class="rf-sr">'+(addList?'List name':'Title')+'</span><input name="title" maxlength="'+(addList?36:80)+'" placeholder="'+(addList?'List Name':'Title')+'" required value="'+e(f.title)+'"></label>'+
 (addList?'':'<label><span class="rf-sr">Notes</span><textarea name="notes" placeholder="Notes" rows="2" maxlength="250">'+e(f.notes)+'</textarea></label>')+'</div>'+
 (addList?'':'<h3 class="rf-section-caption">Date &amp; Time</h3><div class="rf-group rf-field-group rf-r-options"><label>'+i('scheduled')+'<span>Date</span><select name="date" aria-label="Reminder date">'+Object.entries(dateNames).map(([k,v])=>'<option value="'+k+'"'+(k===f.date?' selected':'')+'>'+v+'</option>').join('')+'</select></label></div>'+
 '<h3 class="rf-section-caption">Details</h3><div class="rf-group rf-field-group rf-r-options"><label>'+i('list')+'<span>List</span><select name="list" aria-label="Reminder list">'+selected+'</select></label><label>'+i('flag')+'<span>Flag</span><input type="checkbox" name="flag"'+(f.flag?' checked':'')+' class="rf-toggle"></label></div>')+
 softNote('Changes stay in this practice phone.'),'rf-editor-body')+'</form>';
}
const locations={cloud:{name:'iCloud Drive',icon:'cloud'},device:{name:'On My iPhone',icon:'iphone'},downloads:{name:'Downloads',icon:'download'},deleted:{name:'Recently Deleted',icon:'trash'},projects:{name:'Projects',icon:'folder'},documents:{name:'Documents',icon:'folder'}};
const fileFolders={cloud:['projects'],device:['documents'],downloads:[],deleted:[],projects:[],documents:[]};
const files=[
 {id:'workshop-device',name:'Workshop notes.txt',where:'device',type:'TXT',size:'1 KB',date:'Today',title:'Community workshop',body:'Bring a notebook and meet at the library entrance at 10:00.'},
 {id:'checklist',name:'Weekend checklist.txt',where:'documents',type:'TXT',size:'2 KB',date:'Yesterday',title:'Weekend checklist',body:'Return the library books. Bring a reusable bag. Save time to take a walk.'},
 {id:'workshop-cloud',name:'Workshop notes.txt',where:'cloud',type:'TXT',size:'1 KB',date:'Today',title:'Community workshop',body:'Bring a notebook and meet at the library entrance at 10:00.'},
 {id:'agenda',name:'Meeting agenda.pdf',where:'projects',type:'PDF',size:'23 KB',date:'Nov 19',title:'Meeting agenda',body:'1. Welcome\n2. Quick project updates\n3. Plan for next week'},
 {id:'trail',name:'Trail guide.pdf',where:'downloads',type:'PDF',size:'42 KB',date:'Yesterday',title:'Neighborhood Trail',body:'A short practice guide to a walking loop with a picnic area and a garden.',shared:true},
 {id:'garden',name:'Garden plan.pdf',where:'projects',type:'PDF',size:'31 KB',date:'Nov 18',title:'Community garden',body:'Set aside the sunny beds for vegetables and leave room along the path for herbs.'}
];
const fstate={tab:'browse',trail:[],file:'',query:'',search:false,style:'icons',menu:false,sort:'name',favorites:false,showLocations:true,form:null,recents:['workshop-device','trail','agenda']};
const locKey=()=>fstate.trail.at(-1)||'';
const fById=id=>files.find(x=>x.id===id);
const locLabel=id=>locations[id]?.name||'Browse';
const prevLoc=()=>fstate.trail.length>1?locLabel(fstate.trail.at(-2)):'Browse';
const dateRank=x=>x.date==='Today'?99:x.date==='Yesterday'?98:Number(x.date?.split(' ').at(-1))||0;
const fileSort=(a,b)=>fstate.sort==='recent'? dateRank(b)-dateRank(a)||a.name.localeCompare(b.name):a.name.localeCompare(b.name);
const sectionToggle=(action,name,expanded)=>'<button type="button" class="rf-section-toggle" data-rf="'+action+'" aria-expanded="'+expanded+'"><strong>'+name+'</strong>'+i('right')+'</button>';
function fileTile(file){
 const isFolder=file.kind==='folder', name=file.name;
 const preview=isFolder?'<span class="rf-folder-art">'+i('folder')+'</span>':'<span class="rf-file-art rf-art-'+file.type.toLowerCase()+'"><span></span><span></span><span></span><b>'+file.type+'</b></span>';
 return b(isFolder?'f-location':'f-open',preview+'<span class="rf-file-label"><strong>'+e(name)+'</strong><small>'+(isFolder?'Folder':e(file.date)+' · '+e(file.size))+'</small></span>','rf-file-tile',file.id,isFolder?'Open '+name:'Open '+name);
}
function contents(list){
 if(!list.length)return '<div class="rf-file-empty">'+i('folder')+'<strong>No Files</strong><p>This practice location is empty.</p></div>';
 return '<div class="rf-files rf-files-'+fstate.style+'">'+list.map(fileTile).join('')+'</div>';
}
function fileResults(){
 const q=qnorm(fstate.query);
 if(!q)return '<div class="rf-file-empty">'+i('search')+'<strong>Search Files</strong><p>Find a sample folder or file by name.</p></div>';
 const rows=files.filter(x=>qnorm(x.name).includes(q)).sort(fileSort);
 const folders=Object.keys(locations).filter(id=>qnorm(locLabel(id)).includes(q)).map(id=>({id,name:locLabel(id),kind:'folder'}));
 return rows.length||folders.length?contents([...folders,...rows]):'<div class="rf-file-empty" role="status">'+i('search')+'<strong>No Results</strong><p>Try another file or folder name.</p></div>';
}
function fileNav(){
 const tabs=[['recents','Recents','clock'],['shared','Shared','shared'],['browse','Browse','folder']].map(([k,label,glyph])=>
 '<button type="button" data-rf="f-tab" data-rf-value="'+k+'"'+(k===fstate.tab?' aria-current="page"':'')+'>'+i(glyph)+'<span>'+label+'</span></button>').join('');
 return '<div class="rf-files-footer"><nav class="rf-files-tabs" aria-label="Files tabs"><div>'+tabs+'</div>'+disc('f-search',fstate.search?'close':'search',fstate.search?'Close search':'Search Files')+'</nav></div>';
}
function filePreview(){
 const x=fById(fstate.file);
 return '<header class="rf-files-head rf-preview-head"><h2 tabindex="-1">'+e(x.name)+'</h2>'+disc('f-back','close','Close file preview')+'</header>'+
 scroll('<article class="rf-paper"><h3>'+e(x.title)+'</h3><p>'+e(x.body).replace(/\n/g,'<br>')+'</p></article>'+softNote('Sample preview. No device files or cloud account are connected.'),'rf-preview-content');
}
function filesHome(){
 const loc=locKey(), top=fstate.tab==='recents'?'Recents':fstate.tab==='shared'?'Shared':locLabel(loc);
 let body='';
 if(fstate.search)body='<div data-rf-results="f">'+fileResults()+'</div>';
 else if(fstate.tab==='recents')body=contents(fstate.recents.map(fById).filter(Boolean));
 else if(fstate.tab==='shared')body=contents(files.filter(x=>x.shared));
 else if(loc)body=contents([...(fileFolders[loc]||[]).map(id=>({id,name:locLabel(id),kind:'folder'})),...files.filter(x=>x.where===loc).sort(fileSort)]);
 else body=sectionToggle('f-favorites','Favorites',fstate.favorites)+(fstate.favorites?'<div class="rf-group">'+b('f-location',i('folder')+'<strong>Downloads</strong>'+i('right'),'rf-location','downloads')+'</div>':'')+
 sectionToggle('f-locations','Locations',fstate.showLocations)+(fstate.showLocations?'<div class="rf-group">'+['cloud','device','downloads','deleted'].map(id=>
 b('f-location',i(locations[id].icon)+'<strong>'+locLabel(id)+'</strong>'+i('right'),'rf-location',id)).join('')+'</div>':'');
 return '<header class="rf-files-head"><div class="rf-files-head-buttons">'+(loc&&!fstate.search?b('f-back',i('back')+'<span>'+e(prevLoc())+'</span>','rf-back-pill'):'<span></span>')+
 disc('f-menu','more','Files options')+'</div><h2 class="rf-title" tabindex="-1">'+e(top)+'</h2>'+
 (fstate.search?searchbox('Search Files',fstate.query,'f'):b('f-search',i('search')+'<span>Search</span>','rf-search-launch','','Search Files'))+
 (fstate.menu?menu([...(loc&&loc!=='deleted'&&!fstate.search?[b('f-mkdir',i('plus')+' New Folder')]:[]),b('f-style',i(fstate.style==='icons'?'list':'grid')+' '+(fstate.style==='icons'?'List View':'Icon View')),b('f-sort',i('clock')+' Sort by '+(fstate.sort==='name'?'Date':'Name'))]):'')+'</header>'+
 scroll(body+softNote('Practice files. No real files or cloud account are connected.'),'rf-file-body')+fileNav();
}
function folderEditor(){
 return '<form class="rf-editor" data-rf-form="f"><header class="rf-modal-head">'+disc('f-cancel','close','Cancel')+'<h2 tabindex="-1">New Folder</h2><button type="submit" class="rf-disc rf-confirm" aria-label="Create Folder"'+(!fstate.form.trim()?' disabled':'')+'>'+i('check')+'</button></header>'+
 scroll('<div class="rf-group rf-field-group"><label><span class="rf-sr">Folder name</span><input name="title" maxlength="36" placeholder="Folder Name" required value="'+e(fstate.form)+'"></label></div>'+softNote('Folder will exist only in the practice phone.'),'rf-editor-body')+'</form>';
}
function content(page){
 const body=page==='reminders'?(reminder.form?reminderEditor():reminder.view==='home'?reminderHome():reminderList()):(fstate.form!==null?folderEditor():fstate.file?filePreview():filesHome());
 return '<section class="rf rf-'+page+'" data-rf-page="'+page+'" aria-label="Practice '+(page==='files'?'Files':'Reminders')+'">'+body+'</section>';
}
const hosts=new WeakSet();
function mount(screen,page,focus='') {
 screen.innerHTML=content(page);
 delete screen.dataset.puPage;
 if(focus)(screen.querySelector(focus)||screen.querySelector('.rf h2'))?.focus({preventScroll:true});
}
function currentPage(screen){return screen.querySelector('[data-rf-page]')?.dataset.rfPage;}
function newReminder(kind='reminder',id=''){
 const x=id?findItem(id):null;
 reminder.form=x?{kind,...x}:{kind,id:'',title:'',notes:'',date:reminder.view==='today'?'today':'',flag:reminder.view==='flagged',list:findList(reminder.view)?.id||'mylist',done:false};
 reminder.menu=false;
}
function clearFileSearch(){fstate.search=false;fstate.query='';}
function enterLocation(id,fromSearch){
 if(!Object.prototype.hasOwnProperty.call(locations,id))return false;
 const parentid=fromSearch?Object.keys(fileFolders).find(k=>fileFolders[k].includes(id)):'';
 fstate.tab='browse';
 if(fromSearch)fstate.trail=parentid?[parentid,id]:[id];
 else fstate.trail.push(id);
 clearFileSearch();fstate.menu=false;
 return true;
}
function back(screen,page) {
 if(page==='reminders'){
  if(reminder.form)reminder.form=null;
  else if(reminder.menu)reminder.menu=false;
  else if(reminder.search){reminder.search=false;reminder.query='';}
  else if(reminder.view!=='home'){reminder.view='home';reminder.showDone=false;}
  else return false;
 } else if(page==='files'){
  if(fstate.form!==null)fstate.form=null;
  else if(fstate.menu)fstate.menu=false;
  else if(fstate.file)fstate.file='';
  else if(fstate.search)clearFileSearch();
  else if(fstate.trail.length)fstate.trail.pop();
  else if(fstate.tab!=='browse')fstate.tab='browse';
  else return false;
 }else return false;
 mount(screen,page,'.rf h2');
 return true;
}
function bind(screen){
 if(hosts.has(screen))return;
 hosts.add(screen);
 screen.addEventListener('click',ev=>{
  const btn=ev.target.closest?.('[data-rf]'),page=currentPage(screen);
  if(!btn||!page||btn.disabled||btn.closest('[inert]'))return;
  const a=btn.dataset.rf,v=btn.dataset.rfValue;
  let target='.rf h2';
  if(page==='reminders'){
   if(a==='r-list'){
    if(!meta(v)&&!findList(v))return;
    reminder.view=v;reminder.search=false;reminder.query='';reminder.menu=false;reminder.showDone=false;
   }else if(a==='r-home'||a==='r-cancel'){back(screen,page);return;}
   else if(a==='r-search'){reminder.search=!reminder.search;reminder.query='';reminder.menu=false;target=reminder.search?'[data-rf-search]':'[data-rf="r-search"]';}
   else if(a==='r-menu'){reminder.menu=!reminder.menu;target='[data-rf="r-menu"]';}
   else if(a==='r-showdone'){reminder.showDone=!reminder.showDone;reminder.menu=false;target='[data-rf="r-menu"]';}
   else if(a==='r-new'||a==='r-edit'||a==='r-addlist'){newReminder(a==='r-addlist'?'list':'reminder',a==='r-edit'?v:'');target='input[name=title]';}
   else if(a==='r-toggle'){const row=findItem(v);if(!row)return;row.done=!row.done;target='[data-rf="r-toggle"][data-rf-value="'+v+'"]';}
   else return;
  }else{
   if(a==='f-back'||a==='f-cancel'){back(screen,page);return;}
   if(a==='f-tab'&&['browse','recents','shared'].includes(v)){fstate.tab=v;fstate.trail=[];clearFileSearch();fstate.menu=false;}
   else if(a==='f-menu'){fstate.menu=!fstate.menu;target='[data-rf="f-menu"]';}
   else if(a==='f-favorites'){fstate.favorites=!fstate.favorites;target='[data-rf="f-favorites"]';}
   else if(a==='f-locations'){fstate.showLocations=!fstate.showLocations;target='[data-rf="f-locations"]';}
   else if(a==='f-search'){fstate.search=!fstate.search;fstate.query='';fstate.menu=false;target=fstate.search?'[data-rf-search]':'[data-rf="f-search"]';}
   else if(a==='f-location'){if(!enterLocation(v,fstate.search))return;}
   else if(a==='f-open'){if(!fById(v))return;fstate.file=v;fstate.recents=[v,...fstate.recents.filter(x=>x!==v)];fstate.menu=false;}
   else if(a==='f-mkdir'&&locKey()&&locKey()!=='deleted'){fstate.form='';fstate.menu=false;target='input[name=title]';}
   else if(a==='f-style'){fstate.style=fstate.style==='icons'?'list':'icons';fstate.menu=false;target='[data-rf="f-menu"]';}
   else if(a==='f-sort'){fstate.sort=fstate.sort==='name'?'recent':'name';fstate.menu=false;target='[data-rf="f-menu"]';}
   else return;
  }
  mount(screen,page,target);
 });
 screen.addEventListener('input',ev=>{
  const page=currentPage(screen),el=ev.target;
  if(el.matches?.('[data-rf-search]')){
   const kind=el.dataset.rfSearch;
   if(kind==='r')reminder.query=el.value;else fstate.query=el.value;
   const results=screen.querySelector('[data-rf-results="'+kind+'"]');
   if(results)results.innerHTML=kind==='r'?reminderResults():fileResults();
  }
  const form=el.closest?.('[data-rf-form]');
  if(!form)return;
  if(page==='reminders'&&reminder.form){if(el.name==='flag')reminder.form.flag=el.checked;else if(['title','notes','date','list'].includes(el.name))reminder.form[el.name]=el.value;}
  if(page==='files'&&fstate.form!==null&&el.name==='title')fstate.form=el.value;
  form.querySelector('[type=submit]').disabled=!form.elements.title.value.trim();
 });
 screen.addEventListener('submit',ev=>{
  const form=ev.target.closest?.('[data-rf-form]'),page=currentPage(screen);
  if(!form||!page)return;
  ev.preventDefault();
  const name=form.elements.title.value.trim();
  if(!name)return;
  if(page==='reminders'&&reminder.form){
   const f=reminder.form, notes=form.elements.notes?.value.trim()||'';
   if(f.kind==='list'){
    const id='list-'+nextList++;
    rlists.push({id,name,tone:'purple',icon:'list'});reminder.view=id;
   }else{
    const row={id:f.id||'reminder-'+nextReminder++,title:name,notes,list:form.elements.list.value,date:form.elements.date.value,flag:form.elements.flag.checked,done:f.done};
    if(f.id)Object.assign(findItem(f.id),row);else records.push(row);
   }
   reminder.form=null;
  }else if(page==='files'&&fstate.form!==null&&locKey()){
   const id='folder-'+nextFileFolder++, loc=locKey();
   locations[id]={name,icon:'folder'}; (fileFolders[loc]??=[]).push(id);fileFolders[id]=[];fstate.form=null;
  }
  mount(screen,page,'.rf h2');
 });
 screen.addEventListener('keydown',ev=>{
  const page=currentPage(screen);
  if(ev.key==='Escape'&&page&&back(screen,page))ev.preventDefault();
 });
}
function decorate(screen,page){
 if(!screen||!['reminders','files'].includes(page))return;
 bind(screen);
 if(currentPage(screen)!==page)mount(screen,page);
}
window.PracticeRemindersFiles=Object.freeze({decorate,back});
})();
