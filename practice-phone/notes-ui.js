(() => {
  'use strict';
  const icons={share:'<path d="M8 9H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-2m-4 6V3m-4 4 4-4 4 4"/>',message:'<path d="M20 11a8 7 0 0 1-8 7H8l-4 3 1-5c-1-.9-2-2.6-2-5a8.5 7 0 0 1 17 0Z"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',copy:'<rect x="8" y="7" width="12" height="14" rx="2"/><path d="M16 4H6a2 2 0 0 0-2 2v11"/>',back:'<path d="m15 5-7 7 7 7"/>',next:'<path d="m9 6 6 6-6 6"/>',folder:'<path d="M3 8a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm0 3h18"/>',newFolder:'<path d="M3 8a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM12 10v6m-3-3h6"/>',trash:'<path d="M4 6h16M9 6V4h6v2m3 0-1 14H7L6 6m4 4v6m4-6v6"/>',search:'<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/>',compose:'<path d="M13 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-7M10 15l1-4 8-8a1.4 1.4 0 0 1 2 2l-8 8z"/>',more:'<path d="M6 12h.01m5.99 0h.01m5.99 0h.01" stroke-width="3"/>',pin:'<path d="m8 3 8 8m-2-6 3 3-4 4v4l-2 2-5-5 2-2h4zm-6 12-4 4"/>',checklist:'<circle cx="5" cy="7" r="2"/><circle cx="5" cy="16" r="2"/><path d="M10 7h10m-10 9h10"/>',list:'<path d="M5 6h.01m0 6h.01m0 6h.01M10 6h10m-10 6h10m-10 6h10"/>'};
  const svg=(name)=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>';
  const esc=(value)=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let nextId=20;
  const folders=[{id:'all',name:'All Notes',icon:'folder'},{id:'notes',name:'Notes',icon:'folder'},{id:'lists',name:'Lists',icon:'folder'},{id:'deleted',name:'Recently Deleted',icon:'trash'}];
  const records=[
    {id:'1',folder:'notes',title:'Things to remember',text:'Bring a notebook to the workshop.\nAsk about next month’s class.',date:'Today',pin:true},
    {id:'2',folder:'notes',title:'Library workshop',text:'Meet at the library entrance at 10:00.\nBring your phone and reading glasses.',date:'Today'},
    {id:'3',folder:'notes',title:'Weekend walk',text:'Try the lake trail if the weather is nice.',date:'Yesterday'},
    {id:'4',folder:'notes',title:'Books to borrow',text:'The Secret Garden\nA good mystery\nA book about local birds',date:'Last week'},
    {id:'5',folder:'lists',title:'Shopping list',text:'Milk, tea, apples, and bread',date:'Yesterday'}
  ];
  const samples=new Map(records.map(r=>[r.id,{...r}]));
  const recipients=['Maya Chen','Luis Rivera'];
  const state={view:'list',folder:'notes',id:null,query:'',panel:null,shareMode:'collaborate',delivery:null,recipient:null,notice:'',revealId:null};
  const emit = detail => window.dispatchEvent(new CustomEvent('sage-practice-action',{detail}));
  const folder=(id=state.folder)=>folders.find(x=>x.id===id);
  const current=()=>records.find(x=>x.id===state.id);
  const count=(id)=>records.filter(n=>id==='all'?n.folder!=='deleted':n.folder===id).length;
  const title=(r)=>r.title.trim()||'New Note';
  const preview=(r)=>r.text.split(/\n/).find(line=>line.trim())?.trim()||'No additional text';
  const labelCount=(n)=>n+(n===1?' Note':' Notes');
  function btn(action,label,content,cls='',param=''){
    return '<button type="button" class="'+cls+'" data-notes="'+action+'" aria-label="'+esc(label)+'" '+param+'>'+content+'</button>';
  }
  const back=(action,label)=>btn(action,'Back to '+label,svg('back')+'<span>'+esc(label)+'</span>','notes-back');
  const iconBtn=(action,label,icon,cls='')=>btn(action,label,svg(icon),'notes-icon '+cls);
  const searchbox=()=>'<label class="notes-search">'+svg('search')+'<input type="search" data-notes-field="search" placeholder="Search" aria-label="Search all sample notes" autocomplete="off" value="'+esc(state.query)+'"></label>';
  function rows(notes){
    return '<div class="notes-group">'+notes.map(n=>{
      const attributes='data-id="'+n.id+'"';
      const visible=state.revealId===n.id&&n.folder!=='deleted';
      const row=btn('open',title(n)+(n.pin&&n.folder!=='deleted'?', pinned':''),
        '<span class="notes-row-title">'+esc(title(n))+'</span><span class="notes-row-preview"><span>'+esc(n.date)+'</span> '+esc(preview(n))+'</span>',
        'notes-row',attributes+(n.pin&&n.folder!=='deleted'?' data-pinned="true"':''));
      return '<div class="notes-swipe-row'+(visible?' revealed':'')+'"'+(n.folder!=='deleted'?' data-swipe-note="'+n.id+'"':'')+'>'+
        (visible?btn('rowPin',(n.pin?'Unpin ':'Pin ')+title(n),svg('pin')+'<span>'+(n.pin?'Unpin':'Pin')+'</span>','notes-row-pin',attributes):'')+row+'</div>';
    }).join('')+'</div>';
  }
  function listing(){
    const q=state.query.trim().toLocaleLowerCase();
    const list=records.filter(n=>q?n.folder!=='deleted'&&(n.title+' '+n.text).toLocaleLowerCase().includes(q):state.folder==='all'?n.folder!=='deleted':n.folder===state.folder);
    if(q)return list.length?'<h3 class="notes-subhead">Notes</h3>'+rows(list):'<p class="notes-empty">No Results</p>';
    if(!list.length)return '<p class="notes-empty">'+(state.folder==='deleted'?'No Recently Deleted Notes':'No Notes')+'</p>';
    if(state.folder==='deleted')return rows(list);
    const pinned=list.filter(n=>n.pin), unpinned=list.filter(n=>!n.pin);
    return (pinned.length?'<h3 class="notes-subhead">Pinned</h3>'+rows(pinned):'')+
      (unpinned.length?'<h3 class="notes-subhead">Notes</h3>'+rows(unpinned):'');
  }
  function folderRows(list,action='folder'){
    return '<div class="notes-group">'+list.map(x=>btn(action,x.name,svg(x.icon)+'<span>'+esc(x.name)+'</span>'+
      (action==='moveHere'?'':'<small>'+count(x.id)+'</small>')+svg('next'),'notes-folder-row','data-id="'+x.id+'"')).join('')+'</div>';
  }
  function listView(){
    const name=folder().name,deleted=state.folder==='deleted';
    return '<header class="notes-nav">'+back('folders','Folders')+'</header><div class="notes-body">'+
      '<h2 class="notes-large" tabindex="-1">'+esc(name)+'</h2>'+(deleted?'':searchbox())+
      '<div class="notes-listing" data-notes-results>'+listing()+'</div></div>'+
      '<footer class="notes-foot"><span></span><small data-notes-count>'+labelCount(count(state.folder))+'</small>'+
      (deleted?'<span></span>':iconBtn('compose','New Note','compose'))+'</footer>';
  }
  function foldersView(){
    const two=folders.filter(x=>!['all','deleted'].includes(x.id));
    return '<header class="notes-nav notes-fold-nav">'+iconBtn('addFolder','New Folder','newFolder')+'</header>'+
      '<div class="notes-body"><h2 class="notes-large" tabindex="-1">Folders</h2><h3 class="notes-subhead">On This iPhone</h3>'+
      folderRows([folders[0],...two,folders.at(-1)])+'</div>';
  }
  function editorView(){
    const r=current(), deleted=r.folder==='deleted', readonly=deleted?' readonly':'';
    return '<header class="notes-nav">'+back('list',folder().name)+
      '<div class="notes-actions">'+(deleted?btn('restore','Recover Note','Recover','notes-done'):iconBtn('share','Share note','share')+iconBtn('options','Note Actions','more','notes-circle')+
      btn('done','Done','Done','notes-done'))+'</div></header>'+
      '<div class="notes-body notes-editor"><div class="notes-timestamp">'+esc(r.date==='Today'?'Today at 9:41 AM':r.date)+'</div>'+
      '<input data-notes-field="title" aria-label="Note title" placeholder="Title" class="notes-title-field" autocomplete="off" maxlength="120" value="'+esc(r.title)+'"'+readonly+'>'+
      '<textarea data-notes-field="text" aria-label="Note text" class="notes-text" placeholder="Start typing…" rows="12" maxlength="6000"'+readonly+'>\n'+esc(r.text)+'</textarea></div>'+
      (deleted?'':'<footer class="notes-edit-tools">'+iconBtn('checklist','Insert checklist item','checklist')+
        iconBtn('bullet','Insert bullet','list')+iconBtn('compose','New Note','compose')+'</footer>');
  }
  function shareSheet(r){
    const copy=state.shareMode==='copy';
    const stage=state.panel;
    const heading=stage==='shareMode'?'Sharing option':stage==='recipient'?'New '+(state.delivery==='mail'?'Mail':'Message'):stage==='confirmCopy'?'Review copy':'Share Note';
    let body='';
    if(stage==='shareMode'){
      body='<div class="notes-share-list">'+
        btn('copyMode','Send Copy',svg('copy')+'<span>Send Copy<small>Send a separate snapshot of this note.</small></span>','notes-share-row')+
        btn('collabMode','Collaborate','<span>Collaborate<small>Give people access to the original note.</small></span>','notes-share-row')+'</div>';
    }else if(stage==='recipient'){
      body='<p class="notes-share-help">To: Choose a practice contact</p><div class="notes-share-list">'+recipients.map((name,i)=>
        btn('pickRecipient',name,'<span>'+name+'</span>','notes-share-row','data-recipient="'+i+'"')).join('')+'</div>';
    }else if(stage==='confirmCopy'){
      body='<div class="notes-share-copy"><p><strong>To:</strong> '+esc(state.recipient)+'</p>'+
        '<p><strong>'+esc(title(r))+'</strong></p><p class="notes-share-content">'+esc(r.text)+'</p></div>'+
        '<p class="notes-share-help">This sends a separate copy inside the simulator only.</p>'+
        btn('sendCopy','Send practice copy','Send','notes-send-copy');
    }else{
      body='<div class="notes-share-copy"><strong>'+esc(title(r))+'</strong><p>'+esc(preview(r))+'</p></div>'+
        btn('shareMode',copy?'Send Copy, change sharing option':'Collaborate, change sharing option','<span>'+ (copy?'Send Copy':'Collaborate')+'</span><span aria-hidden="true">⌄</span>','notes-share-choice')+
        (copy?'<div class="notes-share-list">'+btn('pickMessages','Messages',svg('message')+'<span>Messages</span>','notes-share-row')+
          btn('pickMail','Mail',svg('mail')+'<span>Mail</span>','notes-share-row')+'</div>':
          '<p class="notes-share-help">Collaboration shares the original. Practice accounts aren’t connected to iCloud. Choose Send Copy to practice sending a separate copy.</p>');
    }
    return '<section class="notes-sheet notes-share-sheet" aria-label="'+heading+'" role="dialog" aria-modal="true"><header>'+
      btn('shareBack',(stage==='share'?'Cancel':'Back'),(stage==='share'?'Cancel':'Back'),'notes-plain')+
      '<h3>'+heading+'</h3><span></span></header>'+body+'</section>';
  }
  function panel(){
    if(!state.panel)return '';
    let body='';
    if(['share','shareMode','recipient','confirmCopy'].includes(state.panel)&&current()){
      body=shareSheet(current());
    }else if(state.panel==='folder'){
      body='<section class="notes-sheet" aria-label="New Folder" role="dialog" aria-modal="true"><header>'+btn('closePanel','Cancel','Cancel','notes-plain')+
        '<h3>New Folder</h3>'+btn('saveFolder','Save','Save','notes-plain','disabled')+'</header>'+
        '<input data-notes-field="folder" aria-label="Folder name" placeholder="Folder Name" autocomplete="off" maxlength="32"><small data-folder-status></small></section>';
    }else if(state.panel==='move'){
      body='<section class="notes-sheet" aria-label="Move Note" role="dialog" aria-modal="true"><header>'+btn('closePanel','Cancel','Cancel','notes-plain')+
        '<h3>Move Note</h3><span></span></header>'+folderRows(folders.filter(x=>!['all','deleted',current().folder].includes(x.id)),'moveHere')+'</section>';
    }else{
      body='<section class="notes-menu" aria-label="Note Actions" role="dialog" aria-modal="true">'+
        btn('pin',current().pin?'Unpin Note':'Pin Note',svg('pin')+(current().pin?'Unpin':'Pin'),'notes-menu-option')+
        btn('move','Move Note',svg('folder')+'Move Note','notes-menu-option')+
        btn('delete','Delete Note',svg('trash')+'Delete','notes-menu-option notes-destruct')+'</section>';
    }
    return '<div class="notes-scrim" data-notes="closePanel" aria-hidden="true"></div>'+body;
  }
  function render(){
    return '<section class="practice-notes" aria-label="Notes"><div class="notes-main"'+(state.panel?' inert aria-hidden="true"':'')+'>'+
      (state.view==='folders'?foldersView():state.view==='editor'?editorView():listView())+'</div>'+panel()+'<p class="notes-status" role="status" aria-live="polite"'+(state.notice?'':' hidden')+'>'+esc(state.notice)+'</p></section>';
  }

  const wired=new WeakSet();let navigateBack=()=>false;
  function init({screen,paint}){
    if(wired.has(screen))return;wired.add(screen);
    const focusSel=(sel)=>screen.querySelector(sel)?.focus({preventScroll:true});
    let swipe, canceledOpen;
    function update(action,node){
      const rec=current();
      const id=node.dataset.id;
      let focus='.notes-large', outcome=null;
      if(action!=='sendCopy')state.notice='';
      if(action==='revealPin'){
        state.revealId=state.revealId===id?null:id;paint();return;
      }
      if(action!=='rowPin')state.revealId=null;
      if(action==='rowPin'){
        const row=records.find(n=>n.id===id&&n.folder!=='deleted');
        if(!row||state.revealId!==id)return;
        row.pin=!row.pin;state.revealId=null;
        state.notice=title(row)+(row.pin?' pinned.':' unpinned.');
        paint();focusSel('[data-notes="open"][data-id="'+id+'"]');
        emit({type:'note-pin',id:row.id,pinned:row.pin});
        return;
      }
      if(action==='share'&&rec&&rec.folder!=='deleted'){state.panel='share';state.shareMode='collaborate';state.delivery=null;state.recipient=null;focus='[data-notes="shareMode"]';}
      if(action==='shareMode'&&state.panel==='share'){state.panel='shareMode';focus='[data-notes="copyMode"]';}
      if(['copyMode','collabMode'].includes(action)&&state.panel==='shareMode'){
        state.shareMode=action==='copyMode'?'copy':'collaborate';state.panel='share';focus='[data-notes="shareMode"]';
      }
      if(['pickMessages','pickMail'].includes(action)&&state.panel==='share'&&state.shareMode==='copy'){
        state.delivery=action==='pickMessages'?'messages':'mail';state.panel='recipient';focus='[data-notes="pickRecipient"]';
      }
      if(action==='pickRecipient'&&state.panel==='recipient'){
        const recipient=recipients[Number(node.dataset.recipient)];if(!recipient)return;
        state.recipient=recipient;state.panel='confirmCopy';focus='[data-notes="sendCopy"]';
      }
      if(action==='shareBack'||(action==='closePanel'&&['share','shareMode','recipient','confirmCopy'].includes(state.panel))){
        if(state.panel==='confirmCopy'){
          state.panel='recipient';
          focus='[data-notes="pickRecipient"][data-recipient="'+recipients.indexOf(state.recipient)+'"]';
        }else if(state.panel==='recipient'){
          state.panel='share';focus=state.delivery==='mail'?'[data-notes="pickMail"]':'[data-notes="pickMessages"]';
        }else if(state.panel==='shareMode'){
          state.panel='share';focus='[data-notes="shareMode"]';
        }else{state.panel=null;focus='[data-notes="share"]';}
        paint();focusSel(focus);return;
      }
      if(action==='sendCopy'&&rec&&state.panel==='confirmCopy'&&state.shareMode==='copy'&&recipients.includes(state.recipient)){
        const copy={recipient:state.recipient,title:title(rec),text:rec.text};
        if(state.delivery==='mail')window.PracticeMail?.addNoteCopy(copy);
        if(state.delivery==='messages')window.PracticeMessageCopy?.(copy);
        state.notice='Practice copy sent to '+state.recipient+'. Nothing was sent outside the simulator.';
        outcome={type:'note-copy',id:rec.id,delivery:state.delivery,...copy};
        state.panel=null;focus='[data-notes="share"]';
      }
      if(action==='folders'){state.view='folders';state.query='';}
      if(action==='folder'){if(!folder(id))return;state.view='list';state.folder=id;state.query='';}
      if(action==='list'||action==='done'){state.view='list';state.id=null;}
      if(action==='compose'){
        const dest=['all','deleted'].includes(state.folder)?'notes':state.folder;
        const fresh={id:String(nextId++),folder:dest,title:'',text:'',date:'Today'};
        records.unshift(fresh);
        state.id=fresh.id;state.view='editor';state.query='';state.panel=null;
        focus='[data-notes-field="title"]';
      }
      if(action==='open'){if(!records.some(x=>x.id===id))return;state.id=id;state.view='editor';focus='.notes-back';}
      if(action==='addFolder'){state.panel='folder';focus='[data-notes-field="folder"]';}
      if(action==='saveFolder'){
        const input=screen.querySelector('[data-notes-field="folder"]'), name=input?.value.trim();
        if(!name||folders.some(f=>f.name.toLocaleLowerCase()===name.toLocaleLowerCase()))return;
        const newId='folder-'+nextId++;
        folders.splice(folders.length-1,0,{id:newId,name,icon:'folder'});
        state.folder=newId;state.view='list';state.query='';state.panel=null;
      }
      if(action==='options'){state.panel='options';focus='[data-notes="pin"]';}
      if(action==='closePanel'){
        if(state.panel==='move'){state.panel='options';focus='[data-notes="move"]';}
        else{state.panel=null;focus=state.view==='folders'?'[data-notes="addFolder"]':'[data-notes="options"]';}
      }
      if(action==='pin'&&rec&&rec.folder!=='deleted'){
        rec.pin=!rec.pin;state.panel=null;focus='[data-notes="options"]';
        state.notice=title(rec)+(rec.pin?' pinned.':' unpinned.');
        outcome={type:'note-pin',id:rec.id,pinned:rec.pin};
      }
      if(action==='delete'&&rec){rec.previousFolder=rec.folder;rec.folder='deleted';state.panel=null;state.view='list';state.id=null;}
      if(action==='restore'&&rec){rec.folder=rec.previousFolder||'notes';state.view='list';state.id=null;}
      if(action==='move'&&rec){state.panel='move';focus='.notes-sheet [data-notes="closePanel"]';}
      if(action==='moveHere'&&rec&&folder(id)&&!['all','deleted'].includes(id)){rec.folder=id;state.folder=id;state.panel=null;focus='[data-notes="options"]';}
      if((action==='checklist'||action==='bullet')&&rec){
        const input=screen.querySelector('[data-notes-field="text"]'), caret=input.selectionStart;
        const item=(caret>0&&!input.value.slice(0,caret).endsWith('\n')?'\n':'')+(action==='checklist'?'☐ ':'• ');
        input.setRangeText(item,caret,input.selectionEnd,'end');rec.text=input.value;input.focus();
        return;
      }
      paint();focusSel(focus);if(outcome)emit(outcome);
    }
    navigateBack=()=>{
      if(state.panel){update('closePanel',{dataset:{}});return true;}
      if(state.view==='editor'){update('list',{dataset:{}});return true;}
      if(state.view==='list'){update('folders',{dataset:{}});return true;}
      return false;
    };
    screen.addEventListener('pointerdown',e=>{
      const row=e.target.closest('[data-swipe-note]');
      if(!row||e.target.closest('[data-notes="rowPin"]')||e.button!==0||state.panel)return;
      swipe={id:row.dataset.swipeNote,x:e.clientX,y:e.clientY,pointer:e.pointerId};
      canceledOpen=null;
    });
    window.addEventListener('pointerup',e=>{
      if(!swipe||swipe.pointer!==e.pointerId)return;
      const {id,x,y}=swipe;swipe=null;
      const dx=e.clientX-x,dy=e.clientY-y;
      if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.5&&
          ((dx>0&&state.revealId!==id)||(dx<0&&state.revealId===id))){
        canceledOpen=id;
        update('revealPin',{dataset:{id}});
      }
    });
    window.addEventListener('pointercancel',e=>{if(swipe?.pointer===e.pointerId)swipe=null;});
    screen.addEventListener('click',e=>{
      const node=e.target.closest('[data-notes]');
      if(!node||!node.closest('.practice-notes')||node.closest('[inert]'))return;
      if(node.dataset.notes==='open'&&node.dataset.id===canceledOpen&&e.detail>0){canceledOpen=null;return;}
      canceledOpen=null;
      update(node.dataset.notes,node);
    });
    screen.addEventListener('input',e=>{
      const target=e.target;if(!target.closest('.practice-notes')||target.closest('[inert]'))return;
      const field=target.dataset.notesField,rec=current();
      if(field==='search'){
        state.query=target.value;state.revealId=null;screen.querySelector('[data-notes-results]').innerHTML=listing();
        const result=screen.querySelector('[data-notes-count]');if(result)result.hidden=Boolean(state.query.trim());
      }
      if((field==='title'||field==='text')&&rec&&rec.folder!=='deleted'){rec[field]=target.value;rec.date='Today';}
      if(field==='folder'){
        const name=target.value.trim(),exists=folders.some(f=>f.name.toLocaleLowerCase()===name.toLocaleLowerCase());
        screen.querySelector('[data-notes="saveFolder"]').disabled=!name||exists;
        screen.querySelector('[data-folder-status]').textContent=exists?'A folder with that name already exists.':'';
      }
    });
    screen.addEventListener('keydown',e=>{
      if(!e.target.closest('.practice-notes'))return;
      if(e.key==='Tab'&&state.panel){
        const controls=[...screen.querySelectorAll('.practice-notes [role="dialog"] :is(button:not(:disabled),input:not(:disabled))')];
        if(!controls.length)return;
        if(e.shiftKey&&e.target===controls[0]){e.preventDefault();controls.at(-1).focus();}
        else if(!e.shiftKey&&e.target===controls.at(-1)){e.preventDefault();controls[0].focus();}
      }
      if(e.key==='Escape'&&state.panel){
        e.preventDefault();e.stopPropagation();update('closePanel',e.target);return;
      }
      if(e.key==='Enter'&&e.target.dataset.notesField==='folder'){e.preventDefault();update('saveFolder',e.target);}
      if(e.key==='Enter'&&e.target.dataset.notesField==='title'){e.preventDefault();focusSel('[data-notes-field="text"]');}
    });
  }

  function preparePractice(id,mode) {
    Object.assign(state,{view:'list',folder:'notes',id:null,query:'',panel:null,shareMode:'collaborate',delivery:null,recipient:null,notice:'',revealId:null});
    const sample=samples.get(String(id)), record=records.find(r=>r.id===String(id));
    if(sample&&record){Object.assign(record,sample);if(mode==='pin')record.pin=false;}
  }
  window.PracticeNotes=Object.freeze({render,init,back:()=>navigateBack(),preparePractice});
})();
