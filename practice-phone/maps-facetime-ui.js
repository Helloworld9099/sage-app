(() => {
  'use strict';
  const shapes={
    search:'<circle cx="10" cy="10" r="5.4"/><path d="m14 14 5.5 5.5"/>',
    video:'<rect x="3" y="6" width="12" height="12" rx="2"/><path d="m15 10 6-3v10l-6-3"/>',
    close:'<path d="m6 6 12 12M18 6 6 18"/>',
    next:'<path d="m9 5 7 7-7 7"/>',
    walk:'<circle cx="13" cy="4" r="1.5"/><path d="m6 11 3-3 3-1 2 4 4 1m-6-5-1 6 4 4 1 4m-5-8-2 5-3 3"/>',
    pin:'<path d="M12 22S5 16 5 10a7 7 0 1 1 14 0c0 6-7 12-7 12Z"/><circle cx="12" cy="10" r="2"/>',
    flag:'<path d="M5 21V4m0 1c4-5 8 5 14 0v10c-6 5-10-5-14 0"/>'
  };
  const icon=(s)=>'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+shapes[s]+'</svg>';
  const make=(d,tag,cls,html)=>{const x=d.createElement(tag);x.className=cls;if(html)x.innerHTML=html;return x;};
  const glyph=(d,kind)=>make(d,'span','mf-glyph',icon(kind));

  function streetMap(place, route) {
    const points={Library:[331,114],'Community Park':[318,249]};
    const [x,y]=points[place]||[];
    const line=place==='Library'?'M129 252H180L231 114H331':'M129 252H180L209 174H282V249H318';
    return `<svg viewBox="0 0 400 350" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><pattern id="mf-parcels" width="21" height="21" patternUnits="userSpaceOnUse"><path d="M0 20.5h21M20.5 0v21" stroke="#d9dfd2" stroke-width=".6" fill="none"/></pattern></defs>
      <path fill="#e7eadf" d="M0 0h400v350H0z"/><path fill="url(#mf-parcels)" d="M0 0h400v350H0z"/>
      <path fill="#c9e5a8" d="M0 0h109L92 85 55 116 0 120ZM320 0h80v69l-59 14-27-36ZM284 184h116v166H280l-12-71Z"/>
      <path fill="#addceb" d="M0 211c54 12 66 104 131 116 29 6 66-10 111 23H0z"/>
      <path stroke="#c7deb2" stroke-width="2.5" fill="none" d="M10 75 74 22 102 18M292 237l28 22 59-22m-59 22v73m27-95 29 59"/>
      <path stroke="#c9cfbf" stroke-width="10" fill="none" d="M-10 114h420M-10 174h420M84 2v159L24 223m150-226v119L119 278 97 350M282-10v360M-10 252h275l145 1M-10 55h410"/>
      <path stroke="#fcfcfa" stroke-width="8" fill="none" d="M-10 114h420M-10 174h420M84 2v159L24 223m150-226v119L119 278 97 350M282-10v360M-10 252h275l145 1M-10 55h410"/>
      <path stroke="#c8c7b6" stroke-width="16" fill="none" d="M272-10 175 264l-30 96"/>
      <path stroke="#fff8d7" stroke-width="13" fill="none" d="M272-10 175 264l-30 96"/>
      <path stroke="#d1d7cb" stroke-width="6" fill="none" d="M36 115v69m84-69-10 61m38-3-22 80m128-80v82m58-199v53m-86 146v95m-33-239 57 18"/>
      <path stroke="#fff" stroke-width="4" fill="none" d="M36 115v69m84-69-10 61m38-3-22 80m128-80v82m58-199v53m-86 146v95m-33-239 57 18"/>
      <g fill="#657066" font-size="9" font-family="system-ui,sans-serif" letter-spacing=".4"><text x="27" y="49">WILLOW RD</text><text x="233" y="167">MAPLE AVE</text><text x="292" y="108">OAK ST</text><text x="139" y="195">Main St</text><text x="292" y="266">Park Dr</text></g>
      <text x="149" y="150" fill="#495950" font-size="16" font-weight="700" font-family="system-ui,sans-serif">Oakwood</text>
      ${route?`<path d="${line}" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="${line}" fill="none" stroke="#1677ed" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`:''}
      <g fill="#145fa9" stroke="#fff" stroke-width="2"><circle cx="331" cy="114" r="8"/><circle cx="318" cy="249" r="8" fill="#218657"/></g>
      <g fill="#283a33" font-size="10" font-weight="600" font-family="system-ui,sans-serif" style="paint-order:stroke;stroke:#fff;stroke-width:2.4px"><text x="316" y="97">Library</text><text x="285" y="230">Community Park</text></g>
      ${place?`<path d="M${x} ${y}c-4-4-11-10-11-17a11 11 0 0 1 22 0c0 7-7 13-11 17Z" fill="#e44055" stroke="white" stroke-width="2"/><circle cx="${x}" cy="${y-17}" r="3" fill="white"/>`:''}
      <circle cx="129" cy="252" r="15" fill="#2587ed" opacity=".23"/><circle cx="129" cy="252" r="7" fill="#146ddb" stroke="white" stroke-width="2.5"/>
    </svg>`;
  }

  function maps(screen,body,h){
    const d=screen.ownerDocument,map=body.querySelector('.sample-map');if(!map)return;
    const title=body.querySelector('h3'), originalNote=body.querySelector('.muted');
    const search=body.querySelector('.pu-search'), choices=[...body.querySelectorAll('[data-a="mapPlace"]')];
    const openRoute=body.querySelector('[data-a="mapRoute"]'), start=body.querySelector('[data-a="mapWalk"]');
    const stop=body.querySelector('[data-a="mapEnd"]'), clear=body.querySelector('[data-a="mapClear"]');
    const routeSteps=body.querySelector('ol');
    const listed=choices.length>0, label=title?.textContent.trim();
    const place=!listed&&label==='Library'?'Library':!listed&&label==='Community Park'?'Community Park':null;
    const options=Boolean(start||stop);
    const info=options?[...body.querySelectorAll('p')].find(p=>p!==originalNote&&p.textContent.startsWith('Walking')):null;
    map.innerHTML=streetMap(place,options);
    const shell=make(d,'div','mf-map');
    const sheet=make(d,'section','mf-map-sheet');
    sheet.setAttribute('aria-label', options?'Walking directions':listed?'Search and choose a destination':'Place details');
    const cap=make(d,'div','mf-map-tag','PRACTICE MAP');cap.setAttribute('aria-hidden','true');
    map.append(cap);
    if(clear){
      clear.replaceChildren(glyph(d,'close'));clear.classList.add('mf-close');
      clear.setAttribute('aria-label','Choose another place');
    }
    if(listed){
      if(title)title.textContent='Nearby';
      if(search)sheet.append(search);
      if(title)sheet.append(title);
      const list=make(d,'div','mf-find-nearby');
      for(const choice of choices)list.append(choice);
      sheet.append(list);
      const zero=body.querySelector('.pu-empty');if(zero)sheet.append(zero);
    }else{
      const header=make(d,'div','mf-map-sheet-head');
      if(title){if(options)title.textContent=stop?'Walking to '+place:'Directions';header.append(title);}
      if(clear)header.append(clear);sheet.append(header);
      if(!options){
        sheet.append(make(d,'p','mf-map-address',place==='Library'?'Oak Street · Oakwood':'Park Drive · Oakwood'));
        if(openRoute){openRoute.prepend(glyph(d,'walk'));sheet.append(openRoute);}
      }else{
        const walk=make(d,'p','mf-travel-mode',icon('walk')+'<b>Walking</b>');sheet.append(walk);
        if(!stop){
          const endpoints=make(d,'div','mf-endpoints','<span><i></i> Your sample location</span>');
          const end=make(d,'span','');end.append(glyph(d,'pin'),d.createTextNode(place));endpoints.append(end);
          sheet.append(endpoints);
          const card=make(d,'div','mf-route-card');
          const time=make(d,'div','mf-route-time');
          const minutes=place==='Library'?'6':'9';
          time.append(make(d,'strong','',minutes+' min'),make(d,'small','','Simulated walking time'));
          if(start){start.classList.add('mf-go');start.setAttribute('aria-label','Start route');start.textContent='Go';}
          card.append(time);if(start)card.append(start);sheet.append(card);
        }else{
          if(info)sheet.append(info);
          if(routeSteps)sheet.append(routeSteps);
          if(stop)sheet.append(stop);
        }
      }
    }
    if(originalNote){originalNote.classList.add('mf-map-disclaimer');sheet.append(originalNote);}
    shell.append(map,sheet);body.replaceChildren(shell);
    h.classList.add('mf-visually-hidden');
  }

  function facetime(screen,body,h){
    const d=screen.ownerDocument, call=body.querySelector('.callbox');
    if(call){
      h.classList.add('mf-visually-hidden');h.id='mf-video-heading';
      body.setAttribute('aria-labelledby',h.id);
      const badge=make(d,'span','mf-call-badge','PRACTICE CALL');call.prepend(badge);
      const avatar=call.querySelector('.person');if(avatar)avatar.setAttribute('aria-hidden','true');
      return;
    }
    body.querySelector('.pu-video-welcome')?.remove();
    const helper=body.querySelector('p');if(helper)helper.remove();
    const cards=make(d,'div','mf-video-cards');
    for(const btn of body.querySelectorAll('[data-a="videoStart"]')){
      const name=btn.dataset.v||btn.textContent.trim();
      btn.classList.remove('row');btn.classList.add('mf-video-card');
      const label=make(d,'strong','mf-video-name');label.textContent=name;
      const avatar=make(d,'span','mf-video-avatar');avatar.textContent=name.charAt(0);avatar.setAttribute('aria-hidden','true');
      const caption=make(d,'span','mf-video-caption','Suggested');
      const affordance=make(d,'span','mf-video-glyph',icon('video'));affordance.setAttribute('aria-hidden','true');
      btn.replaceChildren(label,avatar,caption,affordance);cards.append(btn);
    }
    const foot=make(d,'div','mf-video-foot');
    const start=make(d,'button','mf-new-call',icon('video')+'<span>New Call</span>');
    start.type='button';start.setAttribute('aria-expanded','false');
    const panel=make(d,'section','mf-new-call-panel');
    panel.hidden=true;panel.setAttribute('aria-label','New practice FaceTime');
    const row=make(d,'div','mf-new-call-head');
    row.append(make(d,'h3','','New FaceTime'));
    const dismiss=make(d,'button','mf-close',icon('close'));dismiss.type='button';dismiss.setAttribute('aria-label','Cancel new call');row.append(dismiss);
    const label=make(d,'label','mf-call-to','<span>To:</span><input type="search" maxlength="50" autocomplete="off" placeholder="Choose a sample contact">');
    const field=label.querySelector('input');field.setAttribute('aria-label','Find a sample FaceTime contact');
    const empty=make(d,'p','mf-no-contact','No matching sample contacts.');empty.hidden=true;empty.setAttribute('role','status');
    panel.append(row,label,empty);
    const notice=make(d,'p','mf-facetime-note','Practice only · No camera or microphone access');
    const show=(isOpen)=>{
      start.setAttribute('aria-expanded',String(isOpen));panel.hidden=!isOpen;
      body.classList.toggle('mf-choosing-contact',isOpen);
      if(isOpen)field.focus();else {field.value='';field.dispatchEvent(new d.defaultView.Event('input'));start.focus();}
    };
    start.addEventListener('click',()=>show(true));
    dismiss.addEventListener('click',()=>show(false));
    panel.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();event.stopPropagation();show(false);}});
    const filter=()=>{
      const search=field.value.trim().toLowerCase();
      for(const btn of cards.children)btn.hidden=!(btn.dataset.v||'').toLowerCase().includes(search);
      empty.hidden=[...cards.children].some(btn=>!btn.hidden);
    };
    field.addEventListener('input',filter);
    field.addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();const matches=[...cards.children].filter(btn=>!btn.hidden);if(matches.length===1)matches[0].click();}});
    foot.append(start,notice);body.replaceChildren(panel,cards,foot);
  }

  function decorate(screen,page){
    if(page!=='maps'&&page!=='facetime'){delete screen.dataset.mfPage;return;}
    const body=screen.querySelector('.native-body'),h=screen.querySelector('h2');
    if(!body||!h||body.hasAttribute('data-mf-rendered'))return;
    screen.dataset.mfPage=page;
    body.dataset.mfRendered='';
    if(page==='maps')maps(screen,body,h);else facetime(screen,body,h);
  }
  window.PracticeMapsFaceTime=Object.freeze({decorate});
})();
