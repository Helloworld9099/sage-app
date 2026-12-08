(() => {
 'use strict';
 const rounds = [
  {id:101, slug:'share-contact', folder:2, app:'Contacts', title:'Share a contact card', keywords:'send contact phone number Messages privacy',
   takeaway:'Choose contact fields before sharing, so you don’t accidentally send a home address or an email address.',
   realPractice:'Open your own contact card and try sharing only one field. Check the preview, then cancel without sending.',
   guided:{goal:'Send Nina Patel’s phone number to Maya without sharing her email.',steps:'Open Contacts and choose Nina Patel. Tap Share Contact, leave only Mobile selected, then use Messages to send the card to Maya.',action:'contact-share',contact:'Nina Patel',recipient:'Maya'},
   solo:{goal:'Send Owen Brooks’s phone number to Luis without sharing his email.',action:'contact-share',contact:'Owen Brooks',recipient:'Luis'}},
  {id:102, slug:'find-email', folder:3, app:'Mail', title:'Find an email by sender and subject', keywords:'inbox search sender subject email',
   takeaway:'Mail can match names and words in a message. Verify both the sender and subject on the result you open. Try All Mailboxes if it’s not in your current mailbox.',
   realPractice:'Find a newsletter you recognize using one word from the sender and another from the subject. Check that both match before opening any links.',
   guided:{goal:'Use Mail Search to find and open “Saturday’s library workshop” from Oakwood Library.',steps:'Open Mail, tap Search, and enter words from both places: for example, Oakwood and workshop. Open the right result.',action:'mail-open-result',id:'library',sender:'Oakwood Library',subject:'Saturday’s library workshop'},
   solo:{goal:'Use Mail Search to find and open “A photo from the garden” from Maya Chen.',action:'mail-open-result',id:'maya',sender:'Maya Chen',subject:'A photo from the garden'}},
  {id:103, slug:'pin-note', folder:8, app:'Notes', title:'Pin an important note', keywords:'pin important note find Notes',
   takeaway:'Pinning keeps a note at the top of its list without moving it to another folder.',
   realPractice:'Create a note called Test note, swipe right on it in the list, and tap the pin. Confirm it appears under Pinned, then unpin it.',
   guided:{goal:'Pin “Library workshop” so you can find it at the top of Notes.',steps:'Open Notes and find Library workshop. Swipe right on the note or open it and tap Note Actions, then choose Pin.',action:'note-pin',id:'2'},
   solo:{goal:'Pin “Weekend walk” so you can find it at the top of Notes.',action:'note-pin',id:'3'}},
  {id:104, slug:'send-note-copy', folder:8, app:'Notes', title:'Send a copy of a note', keywords:'share send independent copy Notes Messages collaboration',
   takeaway:'Send Copy shares the note as it is now. Collaborate or Share a Link can give someone access to the live note and later changes.',
   realPractice:'Make a note with harmless text. Open Share, choose Send Copy or Send a Copy, and preview it in Messages. Cancel without sending.',
   guided:{goal:'Send Maya Chen a copy of “Books to borrow” in Messages, not a collaboration invite.',steps:'Open Notes, then Books to borrow. Tap Share, choose Send Copy instead of Collaborate, then choose Messages, Maya Chen, and Send.',action:'note-copy',id:'4',recipient:'Maya Chen'},
   solo:{goal:'Send Luis Rivera a copy of “Shopping list” in Messages, not a collaboration invite.',action:'note-copy',id:'5',recipient:'Luis Rivera'}}
 ];
 const name = value=>String(value??'').toLowerCase().trim().split(/\s+/)[0];
 const tokens=value=>String(value??'').toLowerCase().match(/[\p{L}\p{N}]+/gu)||[];
 function correct(goal, detail) {
  if(detail?.type!==goal.action) return false;
  if(goal.id!==undefined && String(detail.id)!==goal.id) return false;
  if(goal.action==='contact-share')return detail.contact===goal.contact&&name(detail.recipient)===name(goal.recipient)&&detail.channel==='messages'&&Array.isArray(detail.fields)&&detail.fields.length===1&&detail.fields[0]==='phone';
  if(goal.action==='mail-open-result'){
   const findings=tokens(detail.query), from=tokens(goal.sender), subject=tokens(goal.subject).filter(token=>!from.includes(token));
   return findings.some(token=>from.includes(token))&&findings.some(token=>subject.includes(token)&&token.length>2);
  }
  if(goal.action==='note-pin')return detail.pinned===true;
  if(goal.action==='note-copy')return detail.delivery==='messages'&&name(detail.recipient)===name(goal.recipient);
  return false;
 }
 function exitUrl(lesson) {
  try {
   const saved=JSON.parse(sessionStorage.getItem('sage-ui-v1:return')||'null');
   if(saved&&typeof saved.url==='string'&&saved.url.startsWith('/')&&!saved.url.startsWith('//')&&!saved.url.includes('practice='))return saved.url;
  } catch {}
  return './index.html?device=iphone#'+(lesson?'topic-'+(lesson.folder+1):'learn');
 }
 function init({start}) {
  const query=new URLSearchParams(location.search), slug=query.get('practice');
  const lesson=rounds.find(row=>row.slug===slug);
  if(!lesson)return null;
  const panel=document.getElementById('nativeLesson');
  const title=document.getElementById('nativeTitle'), goalText=document.getElementById('nativeGoal');
  const phase=document.getElementById('nativePhase'), guideLabel=document.getElementById('nativeGuideLabel');
  const guide=document.getElementById('nativeGuide'), steps=document.getElementById('nativeSteps');
  const feedback=document.getElementById('nativeFeedback'), next=document.getElementById('nativeNext');
  const transfer=document.getElementById('nativeTransfer'), completeBox=document.getElementById('nativeComplete');
  const stage=document.getElementById('practiceStage');
  document.getElementById('nativeTakeaway').textContent=lesson.takeaway;
  document.getElementById('nativeRealPractice').textContent=lesson.realPractice;
  const progress=window.SageLessonProgress;
  function checkpoint(step){
   if(!progress?.completed().includes(lesson.id))progress?.save({id:lesson.id,title:lesson.title,step,total:2});
  }
  function say(text,kind){
   feedback.textContent=text;
   feedback.classList.toggle('is-ok',kind==='ok');
   feedback.classList.toggle('is-try',kind==='try');
  }
  function hideComplete(){
   if(completeBox){completeBox.hidden=true;completeBox.replaceChildren();}
   stage?.classList.remove('is-complete');
  }
  function nextLesson(){
   const C=window.SageCatalog;
   if(!C)return null;
   const list=C.iphoneCatalog(window.SageLessonSets||[],rounds), i=list.findIndex(l=>l.id===lesson.id);
   return i>=0?list[i+1]||null:null;
  }
  function showComplete(){
   const ui=window.SageLessonUI;
   if(!ui||!completeBox){transfer.hidden=false;return;}
   const after=nextLesson();
   stage?.classList.add('is-complete');
   const C=window.SageCatalog,done=new Set(progress?.completed?.()||[]);
   const unitItems=C?C.iphoneCatalog(window.SageLessonSets||[],rounds).filter(l=>l.topic===lesson.folder):[];
   ui.complete(completeBox,{lesson:lesson.title,takeaway:lesson.takeaway,real:lesson.realPractice,badge:'Done on your own',device:'iphone',lessonId:lesson.id,
    unit:C?{title:C.TOPICS[lesson.folder]?.title||'',done:unitItems.filter(l=>done.has(l.id)).length,total:unitItems.length,style:window.SageArt?.unitStyle('iphone',lesson.folder)}:null,
    actions:[
    {label:'Continue',href:exitUrl(lesson)},
    {label:'Try it on my phone',icon:'iphone',kind:'secondary',href:'./lessons.html#guide-'+lesson.id},
    {label:'Practice again',icon:'again',kind:'ghost',onClick:()=>{hideComplete();begin(false);}},
    ...(after?[{label:'Next lesson',icon:'arrow',kind:'ghost',href:after.kind==='sim'?'./index.html?practice='+encodeURIComponent(after.slug):'./lessons.html#lesson-'+after.id}]:[])
   ]});
   window.scrollTo(0,0);
  }
  let current, independent, completed=false, misses=0;
  function begin(solo) {
   independent=solo;completed=false;misses=0;current=solo?lesson.solo:lesson.guided;checkpoint(solo?1:0);
   hideComplete();
   if(current.action==='mail-open-result')window.PracticeMail?.preparePractice?.(current.id);
   if(current.action.startsWith('note-'))window.PracticeNotes?.preparePractice?.(current.id,current.action==='note-pin'?'pin':'copy');
   start();
   title.textContent=lesson.title;
   if(phase){phase.textContent=solo?'On your own · Round 2 of 2':'Guided practice · Round 1 of 2';phase.classList.toggle('is-solo',solo);}
   goalText.textContent=current.goal;
   panel.hidden=false;guide.hidden=solo;guide.open=false;
   if(guideLabel)guideLabel.textContent='Show the steps';
   steps.textContent=lesson.guided.steps||'';
   say('');next.hidden=true;next.textContent='';transfer.hidden=true;transfer.open=false;
   title.focus({preventScroll:true});
  }
  next.addEventListener('click',()=>begin(!independent));
  window.addEventListener('sage-practice-action',event=>{
   const detail=event.detail;
   if(completed||panel.hidden||detail?.type!==current.action)return;
   if(!correct(current,detail)){
    const isPinUndo=current.action==='note-pin'&&!detail.pinned&&String(detail.id)===current.id;
    if(!isPinUndo){
     misses+=1;
     say('Not quite. That didn’t finish the task, and nothing real was sent or changed. Check the goal and try again.','try');
     // In the on-your-own round, offer the guided steps once the learner is stuck.
     if(independent&&guide.hidden){guide.hidden=false;if(guideLabel)guideLabel.textContent='Need a hint? See the steps';}
     if(!independent&&misses>1)guide.open=true;
    }
    return;
   }
   completed=true;guide.hidden=true;guide.open=false;next.hidden=false;
   if(independent){
    progress?.complete(lesson.id);say('You did it on your own!','ok');next.textContent='Practice again';
    showComplete();
   }else{
    checkpoint(1);say('You did it. Now try a different example on your own.','ok');next.textContent='Try it on your own';
    next.focus({preventScroll:true});
   }
  });
  const saved=query.get('resume')==='1'?progress?.read(lesson.id):null;
  begin(saved?.total===2&&saved.step===1);
  return {lesson,exitUrl:()=>exitUrl(lesson)};
 }
 window.SageSimulatorLessons={rounds,init};
})();
