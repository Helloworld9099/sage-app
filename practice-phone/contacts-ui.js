/* All contact data and messages in this module are fictional and local. */
(() => {
 'use strict';
 const cards=Object.freeze({
  luis:{name:'Luis',family:'Rivera',phone:'(202) 555-0112',email:'luis@example.com'},
  maya:{name:'Maya',family:'Chen',phone:'(202) 555-0115',email:'maya@example.com'},
  nina:{name:'Nina',family:'Patel',phone:'(202) 555-0141',email:'nina@example.com'},
  owen:{name:'Owen',family:'Brooks',phone:'(202) 555-0149',email:'owen@example.com'}
 });
 const fields={phone:'Mobile',email:'Email'};
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
 const btn=(a,label,cls='',v='')=>'<button type="button" data-a="'+a+'"'+(v?' data-v="'+esc(v)+'"':'')+' class="'+cls+'">'+esc(label)+'</button>';
 const header=(title,back,backLabel='Back',right='')=>'<div class="top contacts-top">'+(back?btn(back,backLabel):'<span></span>')+'<h2 tabindex="-1">'+esc(title)+'</h2>'+(right||'<span></span>')+'</div>';
 const name=c=>c.name+' '+c.family;
 const initials=c=>c.name[0]+c.family[0];
 const avatar=c=>'<span class="contact-avatar" aria-hidden="true">'+esc(initials(c))+'</span>';
 const isOverlay=x=>x.startsWith('contact:');
 function blank(){return {key:'',query:'',recipient:'',recipientQuery:'',included:['phone','email']};}
 function emit(type,data){window.dispatchEvent(new CustomEvent('sage-practice-action',{detail:{type,...data}}));}
 function filtered(value){const q=value.trim().toLowerCase();return Object.entries(cards).filter(([,c])=>[name(c),c.phone,c.email].some(s=>s.toLowerCase().includes(q))).sort(([,a],[,b])=>a.family.localeCompare(b.family));}
 function list(value){
  let prev='';
  return filtered(value).map(([key,c])=>{
   const initial=c.family[0], divider=prev===initial?'':'<h3 class="contact-letter">'+initial+'</h3>';
   prev=initial;
   return divider+'<button type="button" class="contact-row" data-a="contactOpen" data-v="'+key+'">'+avatar(c)+'<span>'+esc(name(c))+'</span><span aria-hidden="true">›</span></button>';
  }).join('')||'<p class="contact-empty">No contacts found</p>';
 }
 function recipients(value){
  const q=value.trim().toLowerCase();
  return ['Maya','Luis'].filter(n=>name(cards[n.toLowerCase()]).toLowerCase().includes(q)).map(n=>'<button type="button" class="contact-row" data-a="contactRecipient" data-v="'+n+'">'+avatar(cards[n.toLowerCase()])+'<span>'+esc(name(cards[n.toLowerCase()]))+'</span><span aria-hidden="true">›</span></button>').join('')||'<p class="contact-empty">No matching practice recipients</p>';
 }
 function preview(card,cls=''){
  return '<div class="contact-preview '+cls+'" role="group" aria-label="'+esc(card.contact)+' contact card"><strong>'+esc(card.contact)+'</strong>'+card.fields.map(k=>'<span>'+esc(fields[k])+': '+esc(cards[card.key][k])+'</span>').join('')+'</div>';
 }
 function view(state,overlay){
  const c=cards[state.key];
  let html;
  if(!c)html='<h2 class="big" tabindex="-1">Contacts</h2><div id="contactList" class="contact-list">'+list(state.query)+'</div><div class="contact-find"><input type="search" class="search" id="contactSearch" aria-label="Search contacts" placeholder="Search" autocomplete="off" value="'+esc(state.query)+'"></div>';
  else html=header('Contact','contactList','Contacts')+'<div class="contact-detail"><div class="contact-poster">'+avatar(c)+'<h3>'+esc(name(c))+'</h3></div><div class="contact-info">'+Object.keys(fields).map(k=>'<p><span>'+fields[k]+'</span><strong>'+esc(c[k])+'</strong></p>').join('')+'</div>'+btn('contactShare','Share Contact','contact-share-action')+'<p class="contact-caption">Practice contact information only.</p></div>';
  if(!c||!isOverlay(overlay))return html;
  const data={contact:name(c),fields:state.included,key:state.key};
  let label,body;
  if(overlay==='contact:fields'){
   label='Share Contact';
   body=header(label,'contactCancel','Cancel',btn('contactFieldsDone','Done'))+'<div class="contact-sheet-content"><p>Choose what you want to share.</p><div class="contact-info"><p><span>Name</span><strong>'+esc(name(c))+'</strong></p>'+Object.entries(fields).map(([k,title])=>'<label class="contact-check"><span><small>'+title+'</small><strong>'+esc(c[k])+'</strong></span><input type="checkbox" data-contact-field="'+k+'"'+(state.included.includes(k)?' checked':'')+'></label>').join('')+'</div></div>';
  }else if(overlay==='contact:method'){
   label='Share';
   body=header(label,'contactCancel')+'<div class="contact-sheet-content">'+preview(data)+btn('contactMessages','Messages','contact-share-method')+'</div>';
  }else{
   label='New Message';
   body=header(label,'contactCancel',state.recipient?'Back':'Cancel')+'<div class="contact-sheet-content"><label class="contact-to" for="contactTo"><span>To:</span><input id="contactTo" type="search" maxlength="80" autocomplete="off" placeholder="Name" value="'+esc(state.recipient||state.recipientQuery)+'"'+(state.recipient?' readonly aria-label="Selected recipient"':' aria-label="Find a practice recipient"')+'></label>'+(state.recipient?'':'<div id="contactRecipients">'+recipients(state.recipientQuery)+'</div>')+preview(data)+(state.recipient?btn('contactSend','Send','contact-send'):'')+'</div>';
  }
  return '<div class="contact-share-bg" inert aria-hidden="true">'+html+'</div><section class="sheet contact-sheet" role="dialog" aria-modal="true" aria-label="'+label+'"><span class="grabber" aria-hidden="true"></span>'+body+'</section>';
 }
 function input(e,state,screen){
  if(e.target.id==='contactSearch'){state.query=e.target.value;screen.querySelector('#contactList').innerHTML=list(state.query);}
  if(e.target.id==='contactTo'&&!state.recipient){state.recipientQuery=e.target.value;screen.querySelector('#contactRecipients').innerHTML=recipients(state.recipientQuery);}
 }
 function field(e,state){
  const field=e.target.dataset.contactField;
  if(!Object.hasOwn(fields,field))return;
  state.included=Object.keys(fields).filter(k=>k===field?e.target.checked:state.included.includes(k));
  emit('contact-share-fields',{contact:name(cards[state.key]),fields:[...state.included]});
 }
 function action(state,overlay,a,v){
  const c=cards[state.key];
  const detail=()=>({contact:name(c),fields:[...state.included],channel:'messages'});
  const show=(op)=>({overlay:op});
  if(a==='contactOpen'&&Object.hasOwn(cards,v)){state.key=v;emit('contact-opened',{contact:name(cards[v])});return show('');}
  if(a==='contactList'&&c&&!overlay){const previous=state.key;state.key='';return {...show(''),focus:'[data-a="contactOpen"][data-v="'+previous+'"]'};}
  if(!c)return null;
  if(a==='contactShare'&&!overlay){state.included=['phone','email'];emit('contact-share-fields',detail());return show('contact:fields');}
  if(a==='contactFieldsDone'&&overlay==='contact:fields'){emit('contact-share-method',detail());return show('contact:method');}
  if(a==='contactMessages'&&overlay==='contact:method'){state.recipient='';state.recipientQuery='';emit('contact-share-recipient',detail());return {...show('contact:recipient'),focus:'contactTo'};}
  if(a==='contactRecipient'&&overlay==='contact:recipient'&&['Maya','Luis'].includes(v)){
   state.recipient=v;emit('contact-share-ready',{...detail(),recipient:v});return {...show('contact:ready'),focus:'[data-a=contactSend]'};
  }
  if(a==='contactCancel'&&isOverlay(overlay)){
   if(overlay==='contact:ready'){state.recipient='';return {...show('contact:recipient'),focus:'contactTo'};}
   if(overlay==='contact:recipient'){state.recipientQuery='';return show('contact:method');}
   if(overlay==='contact:method')return show('contact:fields');
   state.recipient='';state.recipientQuery='';return {...show(''),focus:'[data-a=contactShare]'};
  }
  if(a==='contactSend'&&overlay==='contact:ready'&&['Maya','Luis'].includes(state.recipient)){
   return {send:{...detail(),key:state.key,recipient:state.recipient}};
  }
  return null;
 }
 function sent(card){const {contact,recipient,fields,channel}=card;emit('contact-share',{contact,recipient,fields:[...fields],channel});}
 window.PracticeContacts={blank,isOverlay,view,input,field,action,preview,sent};
})();
