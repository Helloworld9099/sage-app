(() => {
  'use strict';
  const registry = window.SageAndroidApps ||= {};
  const people = [
    {name: 'Maya', phone: '(407) 555-0101', color: '#735568'},
    {name: 'Luis', phone: '(407) 555-0102', color: '#3b675a'},
    {name: 'Aunt Rosa', phone: '(407) 555-0103', color: '#7a5237'}
  ];
  const threads = new Map([
    ['Maya', [{text: "I'd love to see your garden!", incoming: true}]],
    ['Luis', [{text: 'Can you send me that photo of the lake?', incoming: true}]],
    ['Aunt Rosa', [{text: 'Thanks for calling earlier.', incoming: true}]]
  ]);
  const pictures = [
    {name:'Garden', scene:'garden', date:'Today'},
    {name:'Lake', scene:'lake', date:'Today'},
    {name:'Park', scene:'park', date:'Yesterday'},
    {name:'Sunset', scene:'sunset', date:'Yesterday'}
  ];
  const calls = [{person:'Aunt Rosa', when:'Yesterday', type:'Incoming'}, {person:'Luis', when:'Monday', type:'Outgoing'}];
  const original = JSON.stringify({people,threads:[...threads],pictures,calls});
  window.SageAndroidCommsReset = () => {
    const baseline=JSON.parse(original);
    people.splice(0, people.length, ...baseline.people);
    pictures.splice(0, pictures.length, ...baseline.pictures);
    calls.splice(0, calls.length, ...baseline.calls);
    threads.clear();
    baseline.threads.forEach(([name,history])=>threads.set(name,history));
  };
  const symbols = {
    back:'M19 12H5m7-7-7 7 7 7', close:'m6 6 12 12M18 6 6 18', menu:'M4 6h16M4 12h16M4 18h16',
    more:'M12 5h.01M12 12h.01M12 19h.01', plus:'M12 5v14M5 12h14',
    search:'M17 17l4 4m-2-9a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z',
    chat:'M4 5h16v12H8l-4 3V5Z', person:'M20 21H4v-3c0-2 3-4 8-4s8 2 8 4v3ZM16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
    dial:'M5 5h.01M12 5h.01M19 5h.01M5 12h.01M12 12h.01M19 12h.01M5 19h.01M12 19h.01M19 19h.01',
    call:'M4 4h4l2 5-3 2a15 15 0 0 0 6 6l2-3 5 2v4C11 21 3 13 4 4Z', video:'M3 6h12v12H3zm12 4 6-3v10l-6-3',
    clock:'M12 6v6l4 2m5-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
    camera:'M4 7h4l2-2h4l2 2h4v12H4zm11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
    image:'M3 4h18v16H3Zm0 13 6-6 4 4 3-3 5 5M15 8h.01',
    send:'M3 4l18 8-18 8 3-8-3-8Zm3 8h15',
    share:'M7 11l10-5M7 13l10 5M7 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm14-7a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm0 14a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
    edit:'m4 16 12-12 4 4L8 20H4v-4Zm10-10 4 4',
    favorite:'m12 3 2.8 6.1 6.7.8-5 4.6 1.3 6.5-5.8-3.3-5.8 3.3 1.3-6.5-5-4.6 6.7-.8Z',
    rotate:'M4 10a8 8 0 1 1 2 8M4 4v6h6', crop:'M6 3v15h15M3 6h15v15', info:'M12 11v6m0-10h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z',
    flash:'m13 2-8 12h6l-1 8 9-12h-7l1-8Z', switch:'M7 6h11l-3-3m3 3-3 3M17 18H6l3 3m-3-3 3-3',
    sliders:'M6 3v6m0 4v8m6-18v10m0 4v4m6-18v2m0 4v12M3 9h6m0 8h6m0-12h6',
    grid:'M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z',
    check:'m4 12 5 5L20 6', mute:'m4 9 8-5v16l-8-5H2V9Zm13 0 5 6m0-6-5 6',
    sound:'m5 9 7-5v16l-7-5H2V9Zm10-1a5 5 0 0 1 0 8m3-11a9 9 0 0 1 0 14',
    lock:'M5 10h14v11H5Zm3 0V7a4 4 0 0 1 8 0v3',
    trash:'M4 6h16m-14 0 1 15h10l1-15M9 6V3h6v3m-5 4v7m4-7v7'
  };
  const icon = (id) => '<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + symbols[id] + '"/></svg>';
  const html = (s = '') => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const pget = (name) => people.find(p => p.name === name);
  const findPic = (name) => pictures.find(p => p.name === name);
  const round = (label, id, act, cls='') => '<button type="button" class="ac-round ' + cls + '" aria-label="' + html(label) + '" title="' + html(label) + '" data-ac="' + act + '">' + icon(id) + '</button>';
  const fab = (label, id, act) => '<button type="button" class="ac-fab" data-ac="' + act + '">' + icon(id) + '<span>' + label + '</span></button>';
  const bar = (title, right='', back=false) => '<header class="ac-bar">' + (back ? round('Back','back','back') : '') + '<h2>' + html(title) + '</h2>' + right + '</header>';
  const search = (placeholder, right='') => '<div class="ac-search">' + icon('search') + '<input aria-label="' + placeholder + '" placeholder="' + placeholder + '" data-ac-filter>' + right + '</div>';
  const footer = (tabs, current) => '<nav aria-label="App tabs" class="ac-tabs">' + tabs.map(([id,label,i]) => '<button type="button" data-ac="' + id + '" ' + (id===current?'aria-current="page"':'') + '><span>' + icon(i) + '</span>' + label + '</button>').join('') + '</nav>';
  const avatar = (name) => '<span class="ac-avatar" style="--ac-avatar:' + (pget(name)?.color || '#4d5e80') + '" aria-hidden="true">' + html(name.slice(0,1).toUpperCase()) + '</span>';
  const personRow = (name, sub, act, right='') => '<div class="ac-row" data-ac-match="' + html(name+' '+sub) + '"><button type="button" class="ac-row-main" data-ac="' + act + '" data-name="' + html(name) + '">' + avatar(name) + '<span><strong>' + html(name) + '</strong><small>' + html(sub) + '</small></span></button>' + right + '</div>';
  const photoArt = (p) => {
    const palettes = {
      garden:['#9dd4ec','#87af56','#376e44','#c84370','#ef81a2'], lake:['#b8d9f1','#578184','#559db5','#f7ebca','#a3dddf'],
      park:['#cbe0b3','#78a765','#376954','#e1bf83','#b6dc78'], sunset:['#f4ad89','#99566b','#e66f57','#ffe2a4','#fdc176'],
      city:['#cfdbf7','#6d819a','#53677e','#ffd178','#8eafc8'], selfie:['#b9a9d2','#786d9e','#6a6685','#deb3a0','#614352']
    };
    const [sky, hill, lower, detail, light] = palettes[p.scene] || palettes.garden;
    let landscape = '<path fill="' + hill + '" d="M0 112Q35 90 74 110 130 71 169 109 199 88 240 111v49H0Z"/><path fill="' + lower + '" d="M0 126q52 10 96-6t144 6v34H0Z"/>';
    if (p.scene === 'garden') landscape += Array.from({length:12},(_,i) => {
      const x=11+19*i, y=113+(i*7)%30;
      return '<path stroke="'+hill+'" stroke-width="2" d="M'+x+' 160V'+y+'l-7 8m7 5 8-8"/><circle fill="'+(i%3?detail:light)+'" cx="'+x+'" cy="'+y+'" r="'+(4+i%4)+'"/><circle fill="#ffdf92" cx="'+x+'" cy="'+y+'" r="2"/>';
    }).join('');
    if (p.scene === 'lake' || p.scene === 'sunset') landscape += '<path stroke="'+light+'" stroke-width="2" opacity=".64" d="M15 138h58m13 10h62m15-10h48m-92-10h34m-124 27h82m66-5h45"/>';
    if (p.scene === 'park') landscape += '<path fill="'+detail+'" d="M76 160 124 124l5 1-27 35Z"/><g fill="'+hill+'"><circle cx="32" cy="102" r="21"/><circle cx="211" cy="93" r="27"/></g><path stroke="#614431" stroke-width="4" d="M32 101v40m179-50v44"/>';
    if (p.scene === 'city') landscape += '<path fill="'+hill+'" d="M12 123V70h35v53m10 0V53h26v70m12 0V82h42v41m10 0V27h24v96m15 0V63h36v60"/><path stroke="'+detail+'" stroke-width="2" d="M22 90h16m-16 8h16m26-29h12m-12 8h12m82-34h9m-9 8h9m-9 8h9m37 30h17"/>';
    if (p.scene === 'selfie') landscape = '<circle cx="120" cy="72" r="31" fill="'+light+'"/><path fill="'+hill+'" d="M60 160c3-43 117-43 120 0Z"/><path fill="'+detail+'" d="M96 68c0-32 48-30 48 0v12c0 31-48 31-48 0Z"/><path stroke="'+light+'" stroke-width="2" stroke-linecap="round" d="M109 72h.1m22 0h.1m-17 13q6 5 12 0"/>';
    return '<svg class="ac-art" viewBox="0 0 240 160" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="filter:'+html(p.filter==='Mono'?'grayscale(1)':p.filter==='Warm'?'saturate(1.35) sepia(.24)':p.filter==='Vivid'?'saturate(1.55)':'none')+';transform:rotate('+(Number(p.rotation) || 0)+'deg) scale('+(p.crop ? 1.25 : 1)+')"><path fill="'+sky+'" d="M0 0h240v160H0Z"/><circle fill="'+(p.scene==='sunset'?detail:'#fff2bd')+'" cx="176" cy="'+(p.scene==='sunset'?82:43)+'" r="23"/><path stroke="#fff" opacity=".42" stroke-linecap="round" stroke-width="4" d="M15 39h34m26 16h28m86 11h30"/>'+landscape+'</svg>';
  };

  function view(host, ctx, body, handler, cls='') {
    host.innerHTML = '<div class="ac-app '+cls+'">'+body+'</div>';
    const node=host.firstElementChild;
    node.addEventListener('click', e => {
      const b=e.target.closest('[data-ac]');
      if (!b || !node.contains(b)) return;
      const act=b.dataset.ac;
      if (act==='back') ctx.back();
      else handler(act,b,e);
    });
    node.querySelectorAll('[data-ac-filter]').forEach(input => input.addEventListener('input', () => {
      const term=input.value.trim().toLowerCase();
      node.querySelectorAll('[data-ac-match]').forEach(row => row.hidden=!row.dataset.acMatch.toLowerCase().includes(term));
      const empty=node.querySelector('[data-ac-empty]');
      if (empty) empty.hidden=!!node.querySelector('[data-ac-match]:not([hidden])');
    }));
    return node;
  }
  const emit = (ctx, name, detail) => ctx.emit?.(name, detail);
  const announce = (ctx, msg) => ctx.announce?.(msg);

  function renderMessages(host, ctx) {
    const params = ctx.params || {};
    const go = next => ctx.open('messages', next);
    const who = params.person || '';
    const rows = people.map(p => personRow(p.name, p.phone, 'recipient')).join('');
    if (params.pick || params.compose) {
      return view(host, ctx, bar(params.pick ? 'Select conversation' : 'New conversation','',true) + search('Type a name or phone number') + '<div class="ac-scroll"><p class="ac-section">Contacts</p>' + rows + '<p class="ac-empty" data-ac-empty hidden>No matching contacts</p></div>', (act,b) => {
        if (act==='recipient') go({person:b.dataset.name, photo:params.photo, contact:params.contact});
      });
    }
    if (who) {
      const log=threads.get(who) || [];
      const drafts=ctx.state.drafts ||= Object.create(null);
      const draft=drafts[who] ||= {text:'',photo:'',contact:''};
      if (!params.attached && (params.photo || params.contact)) {
        draft.photo=params.photo || ''; draft.contact=params.contact || ''; params.attached=true;
      }
      ctx.onBack?.(() => {
        if (!draft.picker) return false;
        draft.picker=''; renderMessages(host,ctx); return true;
      });
      const img=findPic(draft.photo);
      const attachmentStrip=img || draft.contact ? '<div class="ac-draft"><span>' + (img ? '<span class="ac-thumb">'+photoArt(img)+'</span>'+html(img.name) : icon('person')+html(draft.contact)+'.vcf') + '</span>' + round('Remove attachment','close','remove') + '</div>' : '';
      const body = bar(who, round('Call '+who,'call','call'), true) + '<div class="ac-scroll ac-convo"><p class="ac-stamp">Today · Texting with '+html(who)+'</p>' + log.map(m => '<div class="ac-bubble '+(m.incoming?'incoming':'outgoing')+'">' + (m.photo && findPic(m.photo) ? '<div class="ac-message-photo" role="img" aria-label="'+html(m.photo)+'">'+photoArt(findPic(m.photo))+'</div><span>'+html(m.photo)+'</span>' : '') + (m.contact ? '<span class="ac-contact-chip">'+icon('person')+html(m.contact)+'.vcf</span>' :'') + (m.text ? '<p>'+html(m.text)+'</p>' : '') + '</div>').join('') + '</div>' + attachmentStrip + '<form class="ac-composer">' + round('Add attachment','plus','attach') + '<div class="ac-compose-field"><input aria-label="Text message" placeholder="Text message" maxlength="300" autocomplete="off" value="'+html(draft.text)+'">' + round('Open photo picker','image','gallery') + '</div><button class="ac-send" aria-label="Send" type="submit">'+icon('send')+'</button></form>' + (draft.picker ? '<div class="ac-scrim" data-ac="unpick"></div><section class="ac-picker" aria-label="Choose an attachment"><div class="ac-handle"></div><div class="ac-picker-head"><h3>'+ (draft.picker==='gallery'?'Select a photo':'Add an attachment') + '</h3>' + round('Close attachment picker','close','unpick') + '</div>' + (draft.picker==='gallery' ? '<div class="ac-gallery ac-gallery-picker">'+pictures.filter(p=>!p.trashed).map(p=>'<button type="button" aria-label="'+html(p.name)+'" data-ac="pick-photo" data-name="'+html(p.name)+'">'+photoArt(p)+'<span>'+html(p.name)+'</span></button>').join('')+'</div>' : '<div class="ac-attach-choices">'+[['gallery','image','Gallery'],['camera','camera','Camera'],['contact','person','Contacts']].map(([a,i,l])=>'<button type="button" data-ac="'+a+'">'+icon(i)+l+'</button>').join('')+'</div>') + '</section>' : '');
      const node = view(host, ctx, body, (act,b) => {
        if (act==='call') ctx.open('phone',{call:who});
        if (act==='attach' || act==='gallery') {draft.picker=act; renderMessages(host,ctx);}
        if (act==='unpick') {draft.picker=''; renderMessages(host,ctx);}
        if (act==='pick-photo') {draft.photo=b.dataset.name; draft.contact=''; draft.picker=''; renderMessages(host,ctx);}
        if (act==='remove') {draft.photo=''; draft.contact=''; renderMessages(host,ctx);}
        if (act==='camera') {draft.picker=''; ctx.open('camera',{recipient:who});}
        if (act==='contact') {draft.picker=''; ctx.open('contacts',{attachTo:who});}
      });
      const field=node.querySelector('.ac-composer input');
      const scroller=node.querySelector('.ac-convo'); scroller.scrollTop=scroller.scrollHeight;
      field.addEventListener('input', () => { draft.text=field.value; });
      node.querySelector('form').addEventListener('submit',e=>{
        e.preventDefault(); const clean=draft.text.trim();
        if (!clean && !draft.photo && !draft.contact) return;
        log.push({text:clean,photo:draft.photo,contact:draft.contact}); threads.set(who,log);
        const sentPhoto=draft.photo, sentContact=draft.contact;
        draft.photo=''; draft.contact=''; draft.text='';
        renderMessages(host,ctx);
        if (sentPhoto) emit(ctx,'photo-sent',{person:who,photo:sentPhoto});
        if (sentContact) emit(ctx,'contact-shared',{person:sentContact,to:who});
        if (clean) emit(ctx,'message-sent',{person:who,text:clean});
        announce(ctx,'Sent to '+who);
      });
      return;
    }
    const entries = [...threads].map(([name,arr]) => {
      const latest=arr.at(-1);
      return personRow(name,latest.photo?'Photo · '+latest.photo:latest.contact?'Contact card':latest.text,'thread','<span class="ac-row-side">Now</span>');
    }).join('');
    return view(host,ctx,bar('Messages',round('Account and settings','more','options'))+search('Search messages')+'<div class="ac-scroll">'+entries+'<p class="ac-empty" data-ac-empty hidden>No matching conversations</p></div>' + (ctx.state.options?'<div class="ac-note">Practice messages only. No messages are sent from your real phone.</div>':'') + fab('Start chat','chat','compose'),(act,b)=>{
      if (act==='compose') go({compose:true});
      if (act==='thread') go({person:b.dataset.name});
      if (act==='options') {ctx.state.options=!ctx.state.options; renderMessages(host,ctx);}
    });
  }

  const shareSheet = (banner, name) => '<div class="ac-scrim" data-ac="close-share"></div><section class="ac-picker" role="dialog" aria-label="Share"><div class="ac-handle"></div><div class="ac-picker-head"><h3>'+banner+'</h3>'+round('Close share sheet','close','close-share')+'</div><p class="ac-section">'+html(name)+'</p><div class="ac-attach-choices"><button type="button" data-ac="share-messages">'+icon('chat')+'Messages</button></div></section>';

  function renderContacts(host,ctx) {
    const params=ctx.params || {};
    const go = next=>ctx.open('contacts',next);
    const person=pget(params.person);
    if (params.new || params.edit) {
      const edit=pget(params.edit);
      const node=view(host,ctx,bar(edit?'Edit contact':'Create contact','',true)+'<form class="ac-scroll ac-form"><div class="ac-person-hero">'+avatar(edit?.name || 'New contact')+'<p>Save to this practice phone</p></div><label>Name<input required maxlength="60" name="name" autocomplete="off" value="'+html(edit?.name)+'"></label><label>Phone<input type="tel" required maxlength="30" name="phone" autocomplete="off" value="'+html(edit?.phone)+'"></label><label>Email <small>(optional)</small><input type="email" maxlength="120" name="email" autocomplete="off" value="'+html(edit?.email)+'"></label><button class="ac-filled" type="submit">Save</button><p role="alert" class="ac-note" hidden></p></form>',()=>{});
      node.querySelector('form').addEventListener('submit',e=>{
        e.preventDefault();
        const data=new FormData(e.target),name=String(data.get('name')).trim(),phone=String(data.get('phone')).trim(),email=String(data.get('email')).trim();
        const error=e.target.querySelector('[role=alert]');
        if (!name || phone.replace(/\D/g,'').length<3) {error.hidden=false;error.textContent='Enter a name and a phone number.';return;}
        if (people.some(p=>p!==edit && p.name.toLowerCase()===name.toLowerCase())) {error.hidden=false;error.textContent='A contact already has that name.';return;}
        if (edit) {
          if (edit.name!==name && threads.has(edit.name)) {const history=threads.get(edit.name);threads.delete(edit.name);threads.set(name,history);}
          calls.forEach(call=>{if(call.person===edit.name)call.person=name;});
          Object.assign(edit,{name,phone,email});
        } else people.push({name,phone,email,color:'#4d5e80'});
        go({person:name}); emit(ctx,'contact-saved',{name,phone});announce(ctx,name+' saved');
      });
      return;
    }
    if (person) {
      const closeShare=()=>{if(!params.sharing)return false;params.sharing=false;renderContacts(host,ctx);return true;};
      ctx.onBack?.(closeShare);
      return view(host,ctx,bar('Contact',round('Edit contact','edit','edit'),true)+'<div class="ac-scroll"><div class="ac-person-hero">'+avatar(person.name)+'<h3>'+html(person.name)+'</h3></div><div class="ac-action-grid">'+[['call','call','Call'],['text','chat','Text'],['video','video','Video'],['share','share','Share']].map(([a,i,l])=>'<button type="button" data-ac="'+a+'">'+icon(i)+l+'</button>').join('')+'</div><div class="ac-card"><small>Mobile</small><strong>'+html(person.phone)+'</strong></div>'+(person.email?'<div class="ac-card"><small>Email</small><strong>'+html(person.email)+'</strong></div>':'')+'<div class="ac-card">Contact stored on this practice phone</div></div>'+(params.sharing?shareSheet('Sharing contact',person.name+'.vcf'):''),act=>{
        if (act==='edit') go({edit:person.name});
        if (act==='text') ctx.open('messages',{person:person.name});
        if (act==='call' || act==='video') ctx.open('phone',{call:person.name,video:act==='video'});
        if (act==='share') {params.sharing=true;renderContacts(host,ctx);host.querySelector('[data-ac=share-messages]')?.focus();}
        if (act==='close-share') {closeShare();host.querySelector('[data-ac=share]')?.focus();}
        if (act==='share-messages') {params.sharing=false;ctx.open('messages',{pick:true,contact:person.name});}
      });
    }
    return view(host,ctx,bar(params.attachTo?'Select a contact':'Contacts','',!!params.attachTo)+search('Search contacts')+'<div class="ac-scroll"><p class="ac-section">All contacts</p>'+[...people].sort((a,b)=>a.name.localeCompare(b.name)).map(p=>personRow(p.name,p.phone,'contact')).join('')+'<p class="ac-empty" data-ac-empty hidden>No matching contacts</p></div>'+(!params.attachTo?fab('Add contact','plus','new'):''), (act,b)=>{
      if (act==='contact') {
        if(params.attachTo) ctx.open('messages',{person:params.attachTo,contact:b.dataset.name});
        else go({person:b.dataset.name});
      }
      if (act==='new') go({new:true});
    });
  }

  function renderPhone(host,ctx) {
    const params=ctx.params || {};
    const go=next=>ctx.open('phone',next);
    if (params.call) {
      const who=params.call, phone=pget(who)?.phone || who;
      if(!params.logged) {params.logged=true;calls.unshift({person:who,when:'Just now',type:'Outgoing'});emit(ctx,'call-started',{person:who});}
      return view(host,ctx,'<div class="ac-calling"><p>'+ (params.video?'Practice video call':'Practice call') +'</p>'+avatar(who)+'<h2>'+html(who)+'</h2>'+ (phone!==who?'<p>'+html(phone)+'</p>':'') +'<p class="ac-muted">Simulated only · no live connection</p><div class="ac-action-grid">'+[['mute','mute','Mute'],['speaker','sound','Speaker']].map(([a,i,l])=>'<button type="button" data-ac="'+a+'" aria-pressed="'+!!params[a]+'">'+icon(i)+l+'</button>').join('')+'</div>'+round('End call','call','hangup','ac-hangup')+'</div>',act=>{
        if (act==='hangup') {ctx.back();announce(ctx,'Practice call ended');}
        if (act==='mute'||act==='speaker') {params[act]=!params[act];renderPhone(host,ctx);}
      },'ac-call-screen');
    }
    const state=ctx.state, current=state.tab || 'recents';
    const tabs=[['recents','Recents','clock'],['contacts','Contacts','person'],['dialpad','Keypad','dial']];
    const keys = [['1',''],['2','ABC'],['3','DEF'],['4','GHI'],['5','JKL'],['6','MNO'],['7','PQRS'],['8','TUV'],['9','WXYZ'],['*',''],['0','+'],['#','']];
    let content;
    if(current==='dialpad') content='<div class="ac-scroll ac-dial"><div class="ac-number"><output aria-live="polite">'+html(state.number || '')+'</output>'+round('Delete digit','back','delete')+'</div><div class="ac-keypad">'+keys.map(([n,l])=>'<button type="button" data-ac="key" data-name="'+n+'">'+n+'<small>'+l+'</small></button>').join('')+'</div>'+round('Place practice call','call','place-call','ac-call-now')+'</div>';
    else if(current==='contacts') content='<div class="ac-scroll">'+people.map(p=>personRow(p.name,p.phone,'person', '<button class="ac-round" aria-label="Call '+html(p.name)+'" data-ac="call-person" data-name="'+html(p.name)+'">'+icon('call')+'</button>')).join('')+'</div>';
    else content='<div class="ac-scroll"><p class="ac-section">Call history</p>'+calls.map(c=>personRow(c.person,c.type+' · '+c.when,'person','<button class="ac-round" aria-label="Call '+html(c.person)+'" data-ac="call-person" data-name="'+html(c.person)+'">'+icon('call')+'</button>')).join('')+'<p class="ac-empty" data-ac-empty hidden>No results</p></div>';
    return view(host,ctx,bar('Phone')+(current!=='dialpad'?search('Search contacts and places'):'')+content+footer(tabs,current),(act,b)=>{
      if(tabs.some(([k])=>k===act)){state.tab=act;renderPhone(host,ctx);}
      if(act==='person') {if(pget(b.dataset.name))ctx.open('contacts',{person:b.dataset.name});else go({call:b.dataset.name});}
      if(act==='call-person')go({call:b.dataset.name});
      if(act==='key') {state.number=((state.number || '')+b.dataset.name).slice(0,20);renderPhone(host,ctx);host.querySelector('[data-ac="key"][data-name="'+b.dataset.name+'"]')?.focus();}
      if(act==='delete') {state.number=(state.number || '').slice(0,-1);renderPhone(host,ctx);host.querySelector('[data-ac="delete"]')?.focus();}
      if(act==='place-call' && state.number) {const number=state.number;state.number='';const match=people.find(p=>p.phone.replace(/\D/g,'')===number);go({call:match?.name || number});}
    });
  }

  function renderPhotos(host,ctx) {
    const params=ctx.params || {}, state=ctx.state;
    const go=next=>ctx.open('photos',next);
    const p=findPic(params.photo);
    if(p && params.edit){
      const draft=params.draft ||= {rotation:p.rotation || 0,filter:p.filter || 'Original',crop:!!p.crop};
      return view(host,ctx,bar('Edit photo','',true)+'<div class="ac-scroll"><div class="ac-photo-large">'+photoArt({...p,...draft})+'</div><div class="ac-action-grid ac-photo-edit"><button type="button" data-ac="rotate">'+icon('rotate')+'Rotate</button><button type="button" data-ac="crop" aria-pressed="'+draft.crop+'">'+icon('crop')+'Crop</button></div><div class="ac-filter-chips">'+['Original','Vivid','Warm','Mono'].map(f=>'<button type="button" data-ac="filter" data-name="'+f+'" aria-pressed="'+(draft.filter===f)+'">'+f+'</button>').join('')+'</div><div class="ac-edit-save"><button class="ac-filled" data-ac="apply">Save copy</button></div></div>',(act,b)=>{
        if(act==='rotate')draft.rotation=(draft.rotation+90)%360;
        if(act==='filter')draft.filter=b.dataset.name;
        if(act==='crop')draft.crop=!draft.crop;
        if(act==='apply') {let name=p.name+' copy', suffix=2; while(findPic(name))name=p.name+' copy '+suffix++; pictures.unshift({...p,...draft,name, favorite:false,date:'Today'}); go({photo:name});emit(ctx,'photo-edited',{photo:name});announce(ctx,'Photo copy saved');return;}
        renderPhotos(host,ctx);
      },'ac-photo-view');
    }
    if(p){
      const closeShare=()=>{if(!params.sharing)return false;params.sharing=false;renderPhotos(host,ctx);return true;};
      ctx.onBack?.(closeShare);
      const tabs=[['share','Share','share'],['edit','Edit','edit'],['favorite',p.favorite?'Favorited':'Favorite','favorite'],['trash',p.trashed?'Restore':'Delete','trash']];
      return view(host,ctx,bar(p.name,round('Photo details','info','info'),true)+'<div class="ac-scroll ac-image-stage"><div class="ac-photo-large" role="img" aria-label="'+html(p.name)+'">'+photoArt(p)+'</div>'+(state.info===p.name?'<div class="ac-note">'+html(p.date)+' · '+(p.video?'Practice video':'Practice photo')+'</div>':'')+'</div>'+footer(tabs,'')+(params.sharing?shareSheet('Sharing photo',p.name):''),(act)=>{
        if(act==='edit' && !p.trashed)go({photo:p.name,edit:true});
        if(act==='share' && !p.trashed){params.sharing=true;renderPhotos(host,ctx);host.querySelector('[data-ac=share-messages]')?.focus();}
        if(act==='close-share'){closeShare();host.querySelector('[data-ac=share]')?.focus();}
        if(act==='share-messages'){params.sharing=false;ctx.open('messages',{pick:true,photo:p.name});}
        if(act==='favorite') {p.favorite=!p.favorite;renderPhotos(host,ctx);announce(ctx,p.favorite?'Added to Favorites':'Removed from Favorites');}
        if(act==='info') {state.info=state.info===p.name?'':p.name;renderPhotos(host,ctx);}
        if(act==='trash') {
          p.trashed=!p.trashed;go({tab:p.trashed?'trash-tab':'photos'});announce(ctx,p.trashed?'Moved to Trash. You can restore it in Collections.':'Photo restored');
        }
      },'ac-photo-view');
    }
    const tab=params.tab || state.tab || 'photos';
    const labels={favorites:'Favorites','trash-tab':'Trash'};
    const picGrid = imgs => '<div class="ac-gallery">'+imgs.map(x=>'<button type="button" aria-label="'+html(x.name)+'" data-ac="photo" data-name="'+html(x.name)+'">'+photoArt(x)+'<span>'+html(x.name)+(x.video?' · Video':'')+'</span></button>').join('')+'</div>';
    let content='';
    if(tab==='collections') content='<div class="ac-collections">'+[['favorites','favorite','Favorites'],['trash-tab','trash','Trash']].map(([a,i,l])=>'<button type="button" class="ac-card" data-ac="'+a+'">'+icon(i)+l+'</button>').join('')+'</div>';
    else if(tab==='favorites'||tab==='trash-tab') {
      const imgs=pictures.filter(x=>tab==='favorites'?x.favorite&&!x.trashed:x.trashed);
      content=imgs.length?picGrid(imgs):'<p class="ac-empty">No photos here yet</p>';
    } else {
      content=['Today','Yesterday'].map(d=>{
        const imgs=pictures.filter(x=>x.date===d&&!x.trashed);
        return imgs.length?'<p class="ac-section">'+d+'</p>'+picGrid(imgs):'';
      }).join('') || '<p class="ac-empty">No photos yet</p>';
    }
    return view(host,ctx,bar(labels[tab]||'Google Photos',avatar('Practice'),!!labels[tab])+'<div class="ac-scroll">'+content+'</div>'+(!labels[tab]?footer([['photos','Photos','image'],['collections','Collections','grid']],tab):''),(act,b)=>{
      if(act==='photo')go({photo:b.dataset.name});
      if(act==='photos'||act==='collections'){state.tab=act;params.tab=act;renderPhotos(host,ctx);}
      if(act==='favorites'||act==='trash-tab')go({tab:act});
    });
  }

  function renderCamera(host,ctx) {
    const params=ctx.params || {}, state=ctx.state;
    const modes=['Night Sight','Portrait','Photo','Video','Panorama'];
    const mode=state.mode || 'Photo', zoom=state.zoom || '1×';
    const video=mode==='Video';
    const front=!!state.front;
    const scenes=['city','garden','lake','park','sunset'];
    const scene=front?'selfie':scenes[(state.sceneIndex||0)%scenes.length];
    const latest=pictures.find(p=>!p.trashed);
    const shutterLabel=video?(state.recording?'Stop recording':'Record video'):'Take photo';
    const body = '<div class="ac-viewfinder" role="img" aria-label="Simulated '+scene+' viewfinder">'+photoArt({scene})+'</div><div class="ac-cam-top">'+(params.recipient?round('Back','back','back'):'')+round('Camera settings','sliders','options')+'<span class="ac-camera-caption">'+(state.recording?'● Recording':'Practice camera')+'</span>'+round('Flash '+(state.flash?'on':'off'),'flash','flash',state.flash?'ac-selected':'')+'</div>' + (state.options?'<div class="ac-cam-options"><strong>Camera settings</strong><button type="button" data-ac="scene">Change practice scene</button><button type="button" data-ac="grid" aria-pressed="'+!!state.grid+'">Grid lines</button><button type="button" data-ac="options">Done</button></div>':'') + (state.grid?'<div class="ac-cam-grid" aria-hidden="true"></div>':'')+'<div class="ac-camera-controls"><div class="ac-zoom">'+['0.5×','1×','2×','5×'].map(z=>'<button type="button" data-ac="zoom" data-name="'+z+'" aria-pressed="'+(zoom===z)+'">'+z+'</button>').join('')+'</div><div class="ac-camera-main"><button class="ac-camera-latest" aria-label="Open last photo" data-ac="latest">'+(latest?photoArt(latest):icon('image'))+'</button><button class="ac-shutter '+(video?'video':'')+(state.recording?' recording':'')+'" aria-label="'+shutterLabel+'" data-ac="shutter"></button>'+round('Switch camera','switch','flip')+'</div><div class="ac-camera-modes" aria-label="Camera modes">'+modes.map(m=>'<button type="button" data-ac="mode" data-name="'+m+'" aria-pressed="'+(mode===m)+'">'+m+'</button>').join('')+'</div></div>';
    const node=view(host,ctx,body,(act,b)=>{
      if(act==='options')state.options=!state.options;
      if(act==='flash')state.flash=!state.flash;
      if(act==='grid')state.grid=!state.grid;
      if(act==='scene'){state.sceneIndex=(state.sceneIndex||0)+1;state.options=false;}
      if(act==='flip')state.front=!state.front;
      if(act==='zoom')state.zoom=b.dataset.name;
      if(act==='mode'){state.mode=b.dataset.name;state.recording=false;}
      if(act==='latest' && latest){ctx.open('photos',{photo:latest.name});return;}
      if(act==='shutter'){
        if(video && !state.recording){state.recording=true;announce(ctx,'Recording practice video');renderCamera(host,ctx);return;}
        state.recording=false;
        let count=(state.count || 0)+1;
        while(findPic((video?'Video ':'Photo ')+count))count++;
        state.count=count;
        const name=(video?'Video ':'Photo ')+count;
        pictures.unshift({name,scene,date:'Today',video});
        if(!video)emit(ctx,'photo-captured',{photo:name});
        else emit(ctx,'video-recorded',{video:name});
        announce(ctx,video?'Practice video saved':'Practice photo captured');
        if(params.recipient){ctx.open('messages',{person:params.recipient,photo:name});return;}
        renderCamera(host,ctx);
        host.querySelector('.ac-viewfinder')?.classList.add('ac-flash-frame');
        return;
      }
      renderCamera(host,ctx);
    },'ac-camera');
    const factor={ '0.5×':1,'1×':1.05,'2×':1.35,'5×':2 }[zoom];
    const art=node.querySelector('.ac-viewfinder svg');
    art.style.transform='scale('+factor+')';
    if(mode==='Night Sight')art.style.filter='brightness(.76) contrast(1.13)';
    if(mode==='Portrait')art.style.filter='saturate(1.1)';
    let swipe=null;
    node.querySelector('.ac-viewfinder').addEventListener('pointerdown',e=>{swipe={x:e.clientX,y:e.clientY};});
    node.querySelector('.ac-viewfinder').addEventListener('pointerup',e=>{
      if(!swipe||state.recording)return;
      const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;swipe=null;
      if(Math.abs(dx)<38||Math.abs(dy)>=Math.abs(dx))return;
      const i=modes.indexOf(mode)+(dx<0?1:-1);
      if(modes[i]){state.mode=modes[i];renderCamera(host,ctx);}
    });
  }

  Object.assign(registry, {
    phone:{name:'Phone',icon:'phone',render:renderPhone},
    contacts:{name:'Contacts',icon:'contacts',render:renderContacts},
    messages:{name:'Messages',icon:'messages',render:renderMessages},
    photos:{name:'Photos',icon:'photos',render:renderPhotos},
    camera:{name:'Camera',icon:'camera',render:renderCamera}
  });
})();
