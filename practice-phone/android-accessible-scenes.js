/* Scoped Android practice scenes, rendered within the original phone shell. */
(() => {
 'use strict';
 const el=(tag,label='')=>{const n=document.createElement(tag);if(label)n.textContent=label;return n;};
 const put=(n,...items)=>{n.append(...items.filter(Boolean));return n;};
 const button=(label,cb)=>{const n=el('button',label);n.type='button';n.className='px-pill';n.addEventListener('click',cb);return n;};
 const heading=(title)=>el('h2',title);
 const wrap=(host,title)=>{const card=el('section');card.className='px-device-practice-scene';card.append(heading(title));host.replaceChildren(card);return card;};
 const independent=()=>!!window.SageAndroidFinalPractice?.()?.independent;
 const say=(ctx,msg)=>ctx.announce?.(msg);

 function magnifier(host,ctx){
  const solo=independent(), label=solo?'Gate 4':'Desk B', fixture=solo?'park-tag':'library-tag';
  const card=wrap(host,'Practice Magnifier');
  const sample=el('div');sample.className='px-magnifier-window';sample.setAttribute('role','group');sample.setAttribute('aria-label','Sample package label');
  const optical=el('div');optical.className='px-magnifier-target';
  put(sample,put(optical,el('strong',solo?'EVENT TAG':'DELIVERY TAG'),el('p',label)));
  const range=el('input');range.type='range';range.min='1';range.max='4';range.step='.5';range.value=String(ctx.state.zoom||1);range.setAttribute('aria-label','Magnification');
  const value=el('output');value.setAttribute('aria-live','polite');
  const update=()=>{const scale=Number(range.value);ctx.state.zoom=scale;
   optical.style.transform='scale('+scale+')';value.textContent=scale+'×';
   ctx.emit?.('practice-magnifier-zoom',{fixture,scale});
  };
  optical.style.transform='scale('+(ctx.state.zoom||1)+')';value.textContent=(ctx.state.zoom||1)+'×';
  range.addEventListener('input',update);
  const answer=el('input');answer.type='text';answer.maxLength=30;answer.autocomplete='off';answer.setAttribute('aria-label','Type the label');
  const form=el('form'),verify=button('Check the label',()=>{});verify.type='submit';
  form.addEventListener('submit',ev=>{
   ev.preventDefault();
   if((ctx.state.zoom||1)<2.5){say(ctx,'Increase the magnification first.');return;}
   ctx.emit?.('practice-magnifier-read',{fixture,label:answer.value.trim(),scale:ctx.state.zoom});
  });
  put(card,el('p','Illustrated labels only. Your real camera is not used.'),sample,range,value,put(form,answer,verify));
 }

 function talk(host,ctx){
  const solo=independent(), demo=solo?'messages':'maps', names=['Clock',solo?'Messages':'Maps','Photos'], ids=['clock',demo,'photos'];
  const card=wrap(host,'TalkBack gesture practice');
  const stage=el('section');
  stage.className='px-talk-practice';
  stage.setAttribute('aria-label','Simulated screen-reader targets');
  const announce=el('p');announce.setAttribute('role','status');
  const render=()=>{
   const ix=ctx.state.selected??0;
   stage.replaceChildren(...names.map((name,i)=>{
    const b=button(name,()=>focus(i));b.setAttribute('aria-pressed',String(ix===i));return b;
   }));
   announce.textContent=names[ix]+' selected';
  };
  const focus=i=>{
   ctx.state.selected=(i+names.length)%names.length;render();say(ctx,announce.textContent);
   ctx.emit?.('practice-talk-selected',{target:ids[ctx.state.selected]});
  };
  const activate=()=>{
   const target=ids[ctx.state.selected??0];
   ctx.emit?.('practice-talk-activated',{target,via:'practice-screen-reader'});
   ctx.open(target);
  };
  let gesture, tapAt=null;
  stage.addEventListener('pointerdown',ev=>{gesture={x:ev.clientX,y:ev.clientY};});
  stage.addEventListener('pointerup',ev=>{
   if(!gesture)return;
   const x=ev.clientX-gesture.x,y=ev.clientY-gesture.y;gesture=null;
   if(Math.abs(x)>28&&Math.abs(x)>Math.abs(y)){
    focus((ctx.state.selected??0)+(x>0?1:-1));tapAt=null;return;
   }
   if(Math.abs(x)>12||Math.abs(y)>12)return;
   const now=performance.now();
   if(tapAt!==null && now-tapAt<440){tapAt=null;activate();}else tapAt=now;
  });
  stage.addEventListener('pointercancel',()=>{gesture=null;tapAt=null;});
  render();
  put(card,el('p','Practice only. This does not enable your real screen reader. Swipe right to select the next item. Double-tap to activate it, or use the labeled controls.'),stage,announce,
   button('Previous item',()=>focus((ctx.state.selected??0)-1)),button('Next item',()=>focus((ctx.state.selected??0)+1)),button('Activate selected item',activate));
 }

 function captions(host,ctx){
  const id=independent()?'park':'library';
  const segments=id==='park'?['The park cleanup begins at nine.','Bring work gloves.']:['The library workshop starts at ten.','Bring a notebook.'];
  const card=wrap(host,'Practice video captions'), media=el('video');
  media.playsInline=true;media.preload='metadata';media.src=window.SageAndroidDeviceSamples?.[id]||'';
  media.setAttribute('aria-label','Offline practice video clip');
  const line=el('p');line.setAttribute('aria-live','polite');line.className='px-practice-caption';
  let played=false,seen=false,enabled=false;
  const play=button('Play practice video',()=>{
   media.currentTime=0;media.play?.().catch(()=>say(ctx,'Playback unavailable. Try the clip again.'));
  });
  const cc=button('Captions off',()=>{
   enabled=!enabled;cc.textContent=enabled?'Captions on':'Captions off';
   cc.setAttribute('aria-pressed',String(enabled));if(!enabled)line.textContent='';
   ctx.emit?.('practice-caption-toggle',{clip:id,on:enabled});
  });
  cc.setAttribute('aria-pressed','false');
  const answers=put(el('div'),...['At nine','At ten','At eleven'].map(text=>button(text,()=>{
    if(!played||!seen||!enabled){say(ctx,'Turn captions on and play until a line appears.');return;}
    ctx.emit?.('practice-caption-read',{clip:id,word:text,visible:true});
  })));
  media.addEventListener('playing',()=>{played=true;ctx.emit?.('practice-video-played',{clip:id});});
  media.addEventListener('timeupdate',()=>{
   const time=media.currentTime;
   if(!enabled||!Number.isFinite(time)||time<.2){line.textContent='';return;}
   if(time>=2.1){line.textContent=segments[1];return;}
   line.textContent=segments[0];seen=true;
  });
  ctx.onLeave?.(()=>media.pause?.());
  put(card,el('p','Play the short fictional clip and use its captions to find the stated time.'),media,play,cc,line,answers);
 }
 window.SageAndroidAccessibleScenes={magnifier,talk,captions};
})();
