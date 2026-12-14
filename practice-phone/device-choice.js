(() => {
  'use strict';
  const key='sage-practice-device-v1';
  const here=document.documentElement.dataset.practiceDevice || 'iphone';
  const query=new URLSearchParams(location.search);
  const choose=()=>{try{return localStorage.getItem(key);}catch{return null;}};
  if(here==='iphone'&&!query.has('practice')&&query.get('device')!=='iphone'&&choose()==='android'){
    location.replace('./android.html'+location.hash);return;
  }
  const dialog=document.getElementById('deviceChoiceDialog');
  if(!dialog)return;
  const buttons=[...dialog.querySelectorAll('[data-phone]')];
  let opener=null;
  // Any control can open the chooser: the Home phone chip (#deviceChoiceGear)
  // or the Settings "Change" button. The hub re-renders, so listen on document.
  function open(trigger){
    opener=trigger;
    for(const button of buttons)button.setAttribute('aria-pressed',String(button.dataset.phone===here));
    if(typeof dialog.showModal==='function')dialog.showModal();
    else dialog.setAttribute('open','');
    (buttons.find(button=>button.dataset.phone===here)||buttons[0])?.focus();
  }
  document.addEventListener('click',event=>{
    const trigger=event.target.closest?.('#deviceChoiceGear,[data-device-choice-open]');
    if(trigger&&!dialog.contains(trigger))open(trigger);
  });
  function restoreFocus(){
    const target=opener?.isConnected?opener:document.getElementById('deviceChoiceGear');
    target?.focus();
  }
  function close(){
    if(typeof dialog.close==='function')dialog.close();
    else dialog.removeAttribute('open');
    restoreFocus();
  }
  dialog.addEventListener('cancel',()=>queueMicrotask(restoreFocus));
  dialog.addEventListener('click',event=>{const button=event.target.closest?.('[data-phone]');if(button&&dialog.contains(button)){selectPhone(button.dataset.phone);return;}if(event.target===dialog){
    const r=dialog.getBoundingClientRect();
    if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)close();
  }});
  function selectPhone(setting){
    if(setting!=='android'&&setting!=='iphone')return;
    try{localStorage.setItem(key,setting);}catch{}
    window.SageProfile?.saveProfile({device:setting,deviceSource:'chosen'});
    if(setting===here){close();return;}
    location.assign(setting==='android'?'./android.html':'./index.html?device=iphone');
  }
})();
