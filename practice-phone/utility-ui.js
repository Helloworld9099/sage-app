(() => {
  'use strict';
  const pages=new Set(['maps','facetime','files','reminders','contacts','safari']);
  const artwork={
    search:'<circle cx="10" cy="10" r="5.5"/><path d="m14 14 5 5"/>',
    pin:'<path d="M12 21s6-5.2 6-11a6 6 0 0 0-12 0c0 5.8 6 11 6 11Z"/><circle cx="12" cy="10" r="2"/>',
    turn:'<path d="m12 2 10 10-10 10L2 12 12 2Zm-4 13v-4h7m-2-2 2 2-2 2"/>',
    indoor:'<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M11 18h2"/>',
    cloud:'<path d="M6 18a4 4 0 0 1 0-8 6 6 0 0 1 11.5 1.5A3.5 3.5 0 1 1 18 18H6Z"/>',
    folder:'<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/><path d="M3 10h18"/>',
    doc:'<path d="M6 3h8l4 4v14H6V3Zm8 0v5h4m-9 4h6m-6 4h6"/>',
    video:'<rect x="3" y="6" width="12" height="12" rx="2"/><path d="m15 10 6-3v10l-6-3"/>',
    mute:'<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M6 10v2a6 6 0 0 0 12 0v-2m-6 8v3m-3 0h6"/>',
    hang:'<path d="M3 13v-2c5-4 13-4 18 0v2l-4 1-1-3H8l-1 3-4-1Z"/>',
    list:'<path d="M9 6h10M9 12h10M9 18h10"/><circle cx="5" cy="6" r=".6"/><circle cx="5" cy="12" r=".6"/><circle cx="5" cy="18" r=".6"/>',
    globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18m-9-9c5 3.5 5 14.5 0 18-5-3.5-5-14.5 0-18Z"/>',
    lock:'<rect x="7" y="10" width="10" height="10" rx="2"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/>',
    grid:'<rect x="5" y="8" width="14" height="12" rx="2"/><path d="M7 5h10"/>'
  };
  const icon=(type)=>'<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+artwork[type]+'</svg>';
  function element(screen,tag,cls,html){
    const e=screen.ownerDocument.createElement(tag);e.className=cls;if(html)e.innerHTML=html;return e;
  }
  function search(screen,label,targets,host,before){
    const area=element(screen,'label','pu-search',icon('search')+'<input type="search" maxlength="75" autocomplete="off">');
    const field=area.querySelector('input');field.placeholder=label;field.setAttribute('aria-label',label);
    const result=element(screen,'p','pu-empty','No matching sample results.');result.hidden=true;result.setAttribute('role','status');
    host.insertBefore(area,before||null);host.append(result);
    field.addEventListener('input',()=>{
      const q=field.value.trim().toLowerCase();let matches=0;
      for(const target of targets){target.hidden=!target.textContent.toLowerCase().includes(q);if(!target.hidden)matches++;}
      result.hidden=matches!==0;
    });
  }
  function decorate(screen,page){
    if(!screen||!screen.dataset)return;
    if(!pages.has(page)){delete screen.dataset.puPage;return;}
    screen.dataset.puPage=page;
    const b=screen.querySelector('.native-body');
    const footer=screen.querySelector('.browser-foot');
    if(screen.querySelector('[data-pu-done]'))return;
    const h=screen.querySelector('h2,h3');
    if(!h)return;
    h.dataset.puDone='';
    if(page==='maps'&&b){
      const map=b.querySelector('.sample-map'), oldNote=b.querySelector('.muted');
      if(map){
        const label=element(screen,'span','pu-map-label','Oakwood');
        label.setAttribute('aria-hidden','true');map.append(label);
      }
      if(oldNote)oldNote.classList.add('pu-caption');
      const choices=[...b.querySelectorAll('[data-a="mapPlace"]')];
      for(const x of choices){const glyph=x.querySelector('span');if(glyph){glyph.innerHTML=icon('pin');glyph.setAttribute('aria-hidden','true');}}
      if(choices.length)search(screen,'Search Maps',choices,b,b.querySelector('h3'));
      b.querySelector('[data-a="mapRoute"],[data-a="mapWalk"]')?.classList.add('pu-primary');
    } else if(page==='files'&&b){
      const location=[...b.querySelectorAll('[data-a="folder"]')];
      if(location.length)for(const x of location){const glyph=x.querySelector('span');if(glyph){glyph.innerHTML=icon(x.dataset.v==='iCloud Drive'?'cloud':'indoor');glyph.setAttribute('aria-hidden','true');}}
      const file=b.querySelector('[data-a="fileOpen"]');
      if(file){const title=file.getAttribute('aria-label')||'Workshop notes.txt';file.replaceChildren(element(screen,'span','pu-doc-glyph',icon('doc')),screen.ownerDocument.createTextNode(title));}
      if(footer)footer.innerHTML='<span>'+icon('doc')+'<small>Recents</small></span><strong>'+icon('folder')+'<small>Browse</small></strong>';
    } else if(page==='facetime'&&b){
      const call=b.querySelector('.callbox');
      if(call){
        b.classList.add('pu-video-call');
        const controls=b.querySelector('.tile-grid');
        if(controls)for(const [action,shape] of [['mute','mute'],['video','video'],['videoEnd','hang']]){
          const btn=controls.querySelector('[data-a="'+action+'"]');
          if(btn){const wrapper=element(screen,'span','pu-call-icon',icon(shape));wrapper.setAttribute('aria-hidden','true');btn.prepend(wrapper);}
        }
      } else {
        const welcome=element(screen,'div','pu-video-welcome','<span>'+icon('video')+'</span><strong>New FaceTime</strong>');
        b.prepend(welcome);
        for(const btn of b.querySelectorAll('[data-a="videoStart"]')){
          const hint=btn.lastElementChild;if(hint){hint.innerHTML=icon('video');hint.setAttribute('aria-hidden','true');}
        }
      }
    } else if(page==='reminders'&&b){
      const title=b.querySelector('h3');
      if(title)title.prepend(element(screen,'span','pu-list-icon',icon('list')));
      const note=b.querySelector('form + p');
      if(note)note.classList.add('pu-caption');
    } else if(page==='contacts'){
      const filter=screen.querySelector('#search');
      if(filter&&!filter.parentElement.classList.contains('pu-search')){
        const label=element(screen,'label','pu-search pu-contact-search',icon('search'));
        filter.before(label);label.append(filter);filter.placeholder='Search Contacts';
      }
      const list=screen.querySelector('#people');
      if(list){const heading=element(screen,'p','pu-contact-heading','All Contacts');list.before(heading);}
    } else if(page==='safari'&&b&&footer){
      const address=b.querySelector('#webaddress'), label=b.querySelector('label[for="webaddress"]');
      if(address){
        address.readOnly=true;address.setAttribute('aria-label','Sample web address');
        const pill=label||element(screen,'label','');
        pill.className='pu-url';pill.replaceChildren(element(screen,'span','pu-lock',icon('lock')),address);
        footer.replaceChildren(pill);
      }
      const pageBody=element(screen,'article','pu-safari-page','<span class="pu-webmark">'+icon('globe')+'</span><h3>Example Domain</h3><p>This is a local example page. You can practice finding the address bar without visiting a website.</p>');
      b.replaceChildren(pageBody);
    }
  }
  window.PracticeUtilities=Object.freeze({decorate});
})();
