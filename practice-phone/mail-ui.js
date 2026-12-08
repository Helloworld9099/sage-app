(() => {
  'use strict';
  const svg = {
    back:'<path d="m15 4-8 8 8 8"/>',
    next:'<path d="m9 5 7 7-7 7"/>',
    search:'<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5"/>',
    write:'<path d="M13 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M11 13l1-4 6-6a1.4 1.4 0 0 1 2 2l-6 6-3 2Z"/>',
    inbox:'<path d="M4 14h4l2 3h4l2-3h4m0 0-3-8H7l-3 8v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1Z"/>',
    mail:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',
    mark:'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="m4 7 8 6 8-6m-6-4h5"/>',
    reply:'<path d="m10 5-7 6 7 6m-7-6h9c5 0 8 2 9 7"/>',
    send:'<path d="M12 20V4m-7 7 7-7 7 7"/>',
    plane:'<path d="m3 10 18-7-7 18-2-9-9-2Zm9 2 9-9"/>',
    trash:'<path d="M4 6h16m-13 0 1 14h8l1-14m-8 0V3h6v3m-5 4v6m4-6v6"/>',
    filter:'<path d="M5 7h14M8 12h8m-5 5h2"/>',
    close:'<path d="m6 6 12 12M18 6 6 18"/>'
  };
  const icon = name => '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + svg[name] + '</svg>';
  const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const button = (action, label, content, classes = '', value = '', attributes = '') =>
    '<button type="button" class="' + classes + '" data-mail="' + action + '" data-mail-value="' + escape(value) + '" aria-label="' + escape(label) + '" ' + attributes + '>' + content + '</button>';
  const samples = [
    ['maya-walk','Maya Chen','maya','Our walk on Sunday','Thursday',false,'Would Sunday morning work for a walk around the lake?','violet'],
    ['library-hours','Oakwood Library','library','Library holiday hours','Wednesday',false,'We will close early on the day before the holiday.','blue'],
    ['center-workshop','Community Center','center','Saturday’s library workshop update','Tuesday',false,'The library workshop and our beginner computer class are separate events.','green'],
    ['garden-photo','Garden Club','garden','A photo from the garden newsletter','Monday',false,'Here is the photo we included in the garden newsletter.','green'],
    ['library','Oakwood Library','library','Saturday’s library workshop','9:12 AM',true,'Good morning! A quick reminder that our phone workshop starts at 10:00 a.m. this Saturday.\n\nPlease meet us in the community room. Bring your glasses and a notebook if you like.\n\nSee you soon,\nOakwood Library','blue'],
    ['maya','Maya Chen','maya','A photo from the garden','Yesterday',true,'Hi!\n\nI thought you might like the photo I took in the garden yesterday. The sun came out just as we were leaving.\n\nWould you like to go again next week?\n\nMaya','violet'],
    ['center','Community Center','center','November activity calendar','Yesterday',false,'Here’s a quick heads-up for this month: walking club meets on Tuesday, and the craft group meets on Thursday.\n\nEveryone is welcome. Stop by the front desk if you have a question.','green'],
    ['luis','Luis Rivera','luis','Lunch next week?','Friday',true,'I had a great time catching up. Want to try lunch next Wednesday around noon?\n\nLet me know what works for you.\n\nLuis','orange'],
    ['book','Oakwood Book Club','bookclub','Our next book','Thursday',false,'Our next meeting is in early December. Bring any book you enjoyed this fall and be ready to tell us a little about it.\n\nWe’ll have tea and plenty of time to talk.','teal'],
    ['garden','Garden Club','garden','A note about the seedlings','Wednesday',false,'The new seedlings are ready. You can pick up a small tray at the garden shed when we meet next week.\n\nPlease remember to bring a bag.','green'],
    ['welcome','Practice Phone','welcome','Welcome to Practice Mail','Monday',false,'This is a sample inbox. You can open a message, search for it, mark it unread, or practice replying.\n\nNo real inbox is connected. Nothing you type here will be emailed.','blue']
  ];
  const messages = samples.map(([id, name, address, subject, date, unread, body, color]) => ({
    id, name, address:address+'@example.invalid', subject, date, unread, body, color, box:'inbox'
  }));
  const folders = {inbox:['Inbox','inbox'],drafts:['Drafts','mail'],sent:['Sent','plane'],trash:['Trash','trash']};
  let view='list', folder='inbox', active='', query='', scope='current', filtered=false, compose=null, draft=null;
  let serial=0, notice='';
  const bound = new WeakSet();

  const top = (left='', right='', title='') => '<div class="pm-nav"><div>'+left+'</div><span>'+title+'</span><div>'+right+'</div></div>';
  const heading = title => '<h2 tabindex="-1" class="pm-heading">'+title+'</h2>';
  const back = (label,action) => button(action,'Back to '+label,icon('back')+'<span>'+label+'</span>','pm-back');
  const empty = (title, detail) => '<div class="pm-empty"><strong>'+title+'</strong><p>'+detail+'</p></div>';
  const composeButton = () => button('compose','Compose new email',icon('write'),'pm-icon pm-float');
  const searchBox = () => '<label class="pm-search">'+icon('search')+'<input type="search" data-pm-search aria-label="Search sample mail" placeholder="Search" value="'+escape(query)+'" maxlength="100" autocomplete="off"></label>';
  const tokens = value => (value.normalize('NFKD').toLowerCase().match(/[\p{L}\p{N}]+/gu)||[]);
  const matches=(field,word)=>tokens(field).some(token=>token.startsWith(word));
  const criteria = (m) => {
    const words = tokens(query);
    const from = m.name+' '+m.address;
    const senderWords = words.filter(w=>matches(from,w));
    const subjectWords = words.filter(w=>matches(m.subject,w));
    const found = words.every(w=>[from,m.subject,m.body].some(field=>matches(field,w)));
    return {found, matchedSender:senderWords.length>0, matchedSubject:subjectWords.length>0,
      matchedBoth:senderWords.some(w=>subjectWords.some(subjectWord=>subjectWord!==w))};
  };
  const controls = () => '<div class="pm-search-scopes" role="group" aria-label="Search scope"'+(query.trim()?'':' hidden')+'>'+
    button('scope',folders[folder][0],folders[folder][0],'pm-scope','current','aria-pressed="'+(scope==='current')+'"')+
    button('scope','All Mailboxes','All Mailboxes','pm-scope','all','aria-pressed="'+(scope==='all')+'"')+'</div>';
  const cleanBody = text => text.split(/\n\s*\n/).map(p=>'<p>'+escape(p)+'</p>').join('');

  function rows() {
    const q=query.trim().toLowerCase();
    const showDraft=(folder==='drafts'||(q&&scope==='all')) && draft &&
      (!q || (q!=='unread' && criteria({name:'',address:draft.to,subject:draft.subject,body:draft.body}).found));
    const draftResult=showDraft?button('draft','Open practice draft: '+(draft.subject||'No Subject'),'<span class="pm-avatar violet">'+icon('write')+'</span><span class="pm-row-content"><span class="pm-row-top"><strong>'+escape(draft.to||'New Message')+'</strong></span><b>'+escape(draft.subject||'No Subject')+'</b><small>'+escape(draft.body||'Unsent practice message')+'</small></span>','pm-message'):'';
    if(folder==='drafts'&&(!q||scope==='current'))return draftResult||empty(q?'No results':'No Drafts',q?'Try another search.':'Unsent practice emails appear here.');
    const found=messages.filter(m=>(m.box===folder || (q&&scope==='all')) && (!filtered||m.unread) &&
      (q==='unread'?m.unread:(!q||criteria(m).found)));
    if (!found.length&&!draftResult) return empty(q?'No results':filtered?'No Unread Mail':'No Mail',q?'Try a different name or word.':filtered?'Tap the filter to show all messages.':'This sample mailbox is empty.');
    return draftResult+found.map(m=>{
      const initials=m.name.split(/ +/).slice(0,2).map(w=>w.charAt(0)).join('').toUpperCase();
      return button('open',(m.unread?'Unread. ':'')+m.name+': '+m.subject,
        '<span class="pm-dot'+(m.unread?' on':'')+'" aria-hidden="true"></span><span class="pm-avatar '+m.color+'" aria-hidden="true">'+escape(initials)+'</span><span class="pm-row-content"><span class="pm-row-top"><strong>'+escape(m.name)+'</strong><span>'+escape(m.date)+'</span></span><b>'+escape(m.subject)+'</b><small>'+escape(m.body)+'</small></span>',
        'pm-message'+(m.unread?' unread':''),m.id);
    }).join('');
  }

  function render() {
    const status='<p class="pm-notice" role="status">'+escape(notice||'Practice Mail · No real email is sent')+'</p>';
    let content='';
    if(view==='boxes') {
      const n=messages.filter(m=>m.box==='inbox'&&m.unread).length;
      content=top('','')+'<div class="pm-scroll pm-mailboxes">'+heading('Mailboxes')+'<div class="pm-folders">'+Object.entries(folders).map(([id,[title,img]])=>{
        const count=id==='inbox'?n:id==='drafts'&&draft?1:0;
        return button('box',title+(count?' · '+count:''),icon(img)+'<strong>'+title+'</strong><span>'+ (count||'')+'</span>'+icon('next'),'pm-folder',id);
      }).join('')+'</div></div><div class="pm-toolbar pm-align-end">'+composeButton()+'</div>';
    } else if(view==='read') {
      const m=messages.find(x=>x.id===active);
      if(!m) return '';
      const action= m.box==='sent'? '':button('reply','Reply',icon('reply'),'pm-icon pm-float');
      const toggle=m.box==='inbox'?button('unread','Mark as unread',icon('mark'),'pm-icon pm-float'):'';
      const move=m.box==='trash'?button('restore','Move to Inbox',icon('inbox'),'pm-icon pm-float'):button('trash','Move to Trash',icon('trash'),'pm-icon pm-float');
      content=top(back(query.trim()?'Search Results':folders[folder][0],'backList'),'')+'<article class="pm-scroll pm-read"><header class="pm-sender"><span class="pm-avatar '+m.color+'" aria-hidden="true">'+escape(m.name.split(' ').map(s=>s[0]).slice(0,2).join(''))+'</span><div><strong>'+escape(m.name)+'</strong><span>'+escape(m.box==='sent'?'From: me · To: '+m.address:'To: me')+'</span></div><time>'+escape(m.date)+'</time></header>'+heading(escape(m.subject))+'<div class="pm-letter">'+cleanBody(m.body)+'</div></article><div class="pm-toolbar pm-read-actions">'+move+toggle+action+'</div>';
    } else if(view==='compose') {
      const f=compose;
      content='<form class="pm-compose" data-pm-compose>'+top(button('cancel','Cancel composition',icon('close'),'pm-icon pm-float'),'<button type="submit" class="pm-icon pm-send" aria-label="Send practice email">'+icon('send')+'</button>',f.reply?'Reply':'New Message')+
        '<div class="pm-scroll">'+heading(f.reply?'Reply':'New Message')+
        '<label class="pm-field"><span>To:</span><input name="to" type="email" inputmode="email" autocomplete="off" placeholder="name@example.invalid" value="'+escape(f.to)+'" required maxlength="120"></label>'+
        '<label class="pm-field"><span>Subject:</span><input name="subject" autocomplete="off" value="'+escape(f.subject)+'" maxlength="120" placeholder="No Subject"></label>'+
        '<label class="pm-note"><span class="sr-only">Message body</span><textarea name="body" placeholder="Write a practice message…" maxlength="2000" required>'+escape(f.body)+'</textarea></label></div></form>';
    } else {
      content=top(back('Mailboxes','boxes'),'')+heading(folders[folder][0])+controls()+'<div class="pm-scroll pm-list" data-pm-results aria-label="Sample messages">'+rows()+'</div><span class="sr-only" data-pm-announcement role="status" aria-live="polite"></span><div class="pm-toolbar">'+(folder==='inbox'?button('filter',filtered?'Show all messages':'Show unread messages',icon('filter'),'pm-icon pm-float'+(filtered?' selected':''),'','aria-pressed="'+filtered+'"'):'')+searchBox()+composeButton()+'</div>';
    }
    return '<section class="pm-shell" aria-label="Practice Mail">'+content+status+'</section>';
  }

  function init({screen,paint}) {
    if(!screen||typeof paint!=='function'||bound.has(screen)) return;
    bound.add(screen);
    const focusPaint=(selector='h2')=>{
      paint();
      screen.querySelector('.pm-shell '+selector)?.focus();
    };
    const list=()=>{view='list';focusPaint();};
    const returnTo=()=>{
      if(compose?.reply && messages.some(m=>m.id===compose.reply)) {
        active=compose.reply;folder=messages.find(m=>m.id===active).box;
        view='read';compose=null;focusPaint();
      } else if(compose?.origin==='boxes') {
        compose=null;view='boxes';focusPaint();
      } else {compose=null;list();}
    };
    screen.addEventListener('click',e=>{
      const btn=e.target.closest('[data-mail]');
      if(!btn||btn.disabled||btn.closest('[inert]')||!btn.closest('.pm-shell')) return;
      const {mail:action,mailValue:value}=btn.dataset;
      notice='';
      if(action==='box'&&Object.hasOwn(folders,value)) {folder=value;query='';scope='current';filtered=false;list();}
      else if(action==='boxes') {view='boxes';focusPaint();}
      else if(action==='backList') list();
      else if(action==='scope'&&['current','all'].includes(value)) {scope=value;focusPaint('[data-mail="scope"][data-mail-value="'+value+'"]');}
      else if(action==='filter') {filtered=!filtered;focusPaint('[data-mail="filter"]');}
      else if(action==='open') {
        const m=messages.find(m=>m.id===value&&(m.box===folder||(query.trim()&&scope==='all')));
        if(m){
          active=m.id;m.unread=false;view='read';focusPaint();
          if(query.trim()) {
            const {matchedSender,matchedSubject,matchedBoth}=criteria(m);
            window.dispatchEvent(new CustomEvent('sage-practice-action',{detail:{type:'mail-open-result',id:m.id,query,matchedSender,matchedSubject,matchedBoth}}));
          }
        }
      } else if(action==='compose'||action==='reply'||action==='draft') {
        const m=action==='reply'?messages.find(m=>m.id===active):null;
        const origin=view;
        if(action==='draft'&&draft) {compose={...draft,fromDraft:true};}
        else compose=m?{to:m.address,subject:/^re:/i.test(m.subject)?m.subject:'Re: '+m.subject,body:'',reply:m.id}:{to:'',subject:'',body:'',reply:null};
        compose.origin=origin;
        view='compose';focusPaint(m?'textarea':'input[name="to"]');
      } else if(action==='cancel'&&compose) {
        if((!compose.reply&&(compose.to.trim()||compose.subject.trim()))||compose.body.trim()){
          draft={...compose};notice='Draft saved in this practice session';
        } else if(compose.fromDraft) draft=null;
        returnTo();
      } else if(['unread','trash','restore'].includes(action)) {
        const m=messages.find(x=>x.id===active);
        if(!m)return;
        if(action==='unread') {m.unread=true;notice='Marked as unread';}
        if(action==='trash') {m.box='trash';notice='Moved to Trash';}
        if(action==='restore') {m.box='inbox';notice='Moved to Inbox';}
        list();
      }
    });
    screen.addEventListener('input',e=>{
      const field=e.target;
      if(!field.closest('.pm-shell')) return;
      if(field.matches('[data-pm-search]')){
        query=field.value;
        const range=screen.querySelector('.pm-search-scopes');if(range)range.hidden=!query.trim();
        const listEl=screen.querySelector('[data-pm-results]');
        if(listEl) {
          listEl.innerHTML=rows();listEl.scrollTop=0;
          const n=listEl.querySelectorAll('.pm-message').length;
          const announce=screen.querySelector('[data-pm-announcement]');
          if(announce)announce.textContent=query.trim()?(n===0?'No matching messages':n+' matching message'+(n===1?'':'s')):'';
        }
      } else if(compose&&['to','subject','body'].includes(field.name)){
        compose[field.name]=field.value;
        if(field.name==='body') field.setCustomValidity('');
      }
    });
    screen.addEventListener('submit',e=>{
      if(!e.target.matches('[data-pm-compose]')) return;
      e.preventDefault();
      if(!compose||!e.target.checkValidity())return;
      const values=new FormData(e.target);
      const text=String(values.get('body')||'').trim();
      if(!text){const body=e.target.elements.body;body.setCustomValidity('Write a practice message first.');body.reportValidity();return;}
      messages.unshift({id:'sent-'+(++serial),name:'Me',address:String(values.get('to')).trim(),subject:String(values.get('subject')).trim()||'No Subject',date:'Just now',unread:false,body:text,color:'blue',box:'sent'});
      if(compose.fromDraft)draft=null;
      notice='Practice email sent here only · Nothing was emailed';
      returnTo();
    });
  }

  function prepare(id) {
    view='list';folder='inbox';active='';query='';scope='current';filtered=false;compose=null;notice='';
    const sample=messages.find(m=>m.id===id);
    if(sample)sample.box='inbox';
  }
  function addNoteCopy({recipient,title,text}) {
    if(!recipients.has(recipient)) return false;
    messages.unshift({id:'sent-'+(++serial),name:'Me',address:recipients.get(recipient),subject:title,date:'Just now',
      unread:false,body:text,color:'blue',box:'sent'});
    return true;
  }
  const recipients=new Map([['Maya Chen','maya@example.invalid'],['Luis Rivera','luis@example.invalid']]);
  window.PracticeMail=Object.freeze({render,init,preparePractice:prepare,addNoteCopy});
})();
