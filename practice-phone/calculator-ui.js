(() => {
  'use strict';

  const icons={history:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5H8"/>',mode:'<rect x="6" y="3.5" width="12" height="17" rx="2"/><path d="M9 7h6m-6 4h.01m3 0h.01m3 0h.01m-6 3h.01m3 0h.01m3 0h.01m-6 3h.01m3 0h.01m3 0h.01"/>',backspace:'<path d="M8.5 5.5H20v13H8.5L2 12z"/><path d="m11 9 6 6m0-6-6 6"/>'};
  const svg=(name)=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>';
  const esc=(value)=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const operations={'+':(a,b)=>a+b,'−':(a,b)=>a-b,'×':(a,b)=>a*b,'÷':(a,b)=>a/b,'^':(a,b)=>a**b};
  const operators=Object.keys(operations);
  const rank={'^':3,'×':2,'÷':2,'+':1,'−':1};
  const entryOf=(x)=>Number.isFinite(x)?String(Number(x.toPrecision(13))):'Error';

  function calculate(parts) {
    if(!parts.length)return 0;
    const values=[Number(parts[0])], stack=[];
    const apply=()=>{const op=stack.pop(),right=values.pop(),left=values.pop();values.push(operations[op](left,right));};
    for(let i=1;i<parts.length;i+=2){
      const op=parts[i];
      while(stack.length&&(rank[stack.at(-1)]>rank[op]||rank[stack.at(-1)]===rank[op]&&op!=='^'))apply();
      stack.push(op);values.push(Number(parts[i+1]));
    }
    while(stack.length)apply();
    return values[0];
  }
  const s={parts:[],entry:'',shown:'',result:null,repeat:null,percent:null,panel:null,mode:'basic',log:[]};
  function reset(){Object.assign(s,{parts:[],entry:'',shown:'',result:null,repeat:null,percent:null});}
  function nextInput(){
    if(s.result!==null){s.parts=[];s.shown='';s.entry='';s.result=null;}
    s.percent=null;
  }
  function format(raw){
    if(raw==='Error')return raw;
    if(raw.includes('e'))return raw.replace('-', '−');
    let [whole,dot]=raw.split('.');
    whole=whole.replace(/\B(?=(\d{3})+(?!\d))/g,',').replace('-', '−');
    return whole+(dot===undefined?'':'.'+dot);
  }
  function expression(parts){
    return parts.map((v,i)=>i%2===0?format(String(v)):(v==='^'?' ^ ':v)).join('');
  }
  function publish(n,source,repeat){
    s.result=entryOf(n);s.entry='';s.parts=[];s.shown=source;s.repeat=s.result==='Error'?null:repeat;s.percent=null;
    if(s.result!=='Error'){s.log.unshift({expression:source,result:s.result,repeat:s.repeat});s.log=s.log.slice(0,30);}
  }
  function key(k){
    if(k==='AC'){reset();return;}
    if(k==='C'){
      if(s.entry!==''&&s.result===null){s.entry='';s.percent=null;}else reset();return;
    }
    if(k==='delete'){
      if(s.result!==null){
        if(s.result==='Error'){reset();return;}
        const value=s.result;nextInput();s.entry=value.includes('e')?'':value.slice(0,-1);
      }else if(s.percent!==null){s.entry=s.percent.original;s.percent=null;}
      else if(s.entry!=='')s.entry=s.entry.slice(0,-1);
      else if(s.parts.length){s.parts.pop();s.entry=String(s.parts.pop());}
      if(s.entry==='-'||s.entry==='-0'&&k==='delete')s.entry='';
      return;
    }
    if(/^\d$/.test(k)||k==='.'){
      nextInput();
      if(k==='.') {if(!s.entry.includes('.')&&!s.entry.includes('e'))s.entry=(s.entry||'0')+'.';return;}
      if(s.entry.includes('e')||s.entry.replace(/[^0-9]/g,'').length>=12)return;
      if(s.entry==='0'||s.entry==='-0')s.entry=s.entry.startsWith('-')?'-':'';
      s.entry+=k;return;
    }
    if(k==='±'){
      if(s.result==='Error'){reset();return;}
      const value=s.result;nextInput();if(value!==null)s.entry=value;
      s.entry=s.entry.startsWith('-')?s.entry.slice(1):'-'+(s.entry||'0');return;
    }
    if(k==='%'){
      if(s.result==='Error'){reset();return;}
      if(s.percent!==null)return;
      const value=s.result;nextInput();if(value!==null)s.entry=value;
      const raw=s.entry||'0', rate=Number(raw)/100, op=s.parts.at(-1);
      const v=op==='+'||op==='−'?calculate(s.parts.slice(0,-1))*rate:rate;
      s.entry=entryOf(v);s.percent={rate,original:raw};return;
    }
    if(operators.includes(k)){
      if(s.result==='Error'){reset();return;}
      if(s.result!==null){s.entry=s.result;s.result=null;s.shown='';}
      if(s.parts.length>=100)return;
      if(s.entry!==''){s.parts.push(s.entry,k);s.entry='';}
      else if(s.parts.length)s.parts[s.parts.length-1]=k;
      else s.parts=['0',k];
      s.percent=null;s.repeat=null;return;
    }
    if(k==='='){
      if(s.result==='Error')return;
      if(!s.parts.length){
        if(!s.repeat)return;
        const raw=s.result??s.entry;
        if(raw==='')return;
        const {op,operand,rate}=s.repeat,n=Number(raw), follow=rate===null?operand:((op==='+'||op==='−')?n*rate:rate);
        publish(operations[op](n,follow),rate===null?expression([raw,op,follow]):expression([raw,op])+format(entryOf(rate*100))+'%',s.repeat);
        return;
      }
      const rhs=s.entry||String(s.parts.at(-2)), op=s.parts.at(-1);
      const parts=[...s.parts,rhs], source=s.percent===null?expression(parts):expression(s.parts)+format(s.percent.original)+'%';
      publish(calculate(parts),source,{op,operand:Number(rhs),rate:s.percent?.rate??null});return;
    }
    if(['π','x²','√','1/x'].includes(k)){
      if(s.result==='Error'){reset();return;}
      const value=s.result??s.entry; nextInput();
      const n=Number(value);
      const out=k==='π'?Math.PI:k==='x²'?n*n:k==='√'?Math.sqrt(n):1/n;
      if(!Number.isFinite(out)){s.result='Error';s.parts=[];s.shown='';s.repeat=null;}
      else s.entry=entryOf(out);
    }
  }

  const labels={delete:'Delete last digit',AC:'All Clear',C:'Clear','%':'Percentage','÷':'Divide','×':'Multiply','−':'Subtract','+':'Add','=':'Equals','±':'Change sign','.':'Decimal point','π':'Pi','x²':'Square','√':'Square root','1/x':'Reciprocal','^':'Raise to power'};
  function btn(action,label,content,cls='',pres=''){
    return '<button type="button" class="'+cls+'" data-calculator="'+action+'" aria-label="'+esc(label)+'" '+pres+'>'+content+'</button>';
  }
  function render(){
    const current=s.result??(s.entry||(s.parts.length?expression(s.parts):'0'));
    const visible=s.result!==null||s.entry?format(current):current;
    const expressionLine=s.result!==null?s.shown:s.entry&&s.parts.length?expression(s.parts):'';
    const large=visible.length>14?' calc-small':visible.length>9?' calc-mid':'';
    const clear=s.entry&&s.result===null?'C':'AC';
    const pad=['delete',clear,'%','÷','7','8','9','×','4','5','6','−','1','2','3','+','±','0','.','='];
    const renderKey=(v,i)=>btn('key',labels[v]||v,v==='delete'?svg('backspace'):esc(v),
      'calc-key '+(i%4===3?'calc-op':i<3?'calc-func':''),'data-key="'+esc(v)+'"');
    return '<section class="practice-calculator" aria-label="Calculator" tabindex="0">'+
      '<div class="calc-main"'+(s.panel?' inert':'')+'><h2 class="calc-visually-hidden" tabindex="-1">Calculator</h2><header class="calc-actions">'+btn('history','History',svg('history'),'calc-round','aria-expanded="'+(s.panel==='history')+'"')+
      btn('modes','Change Mode',svg('mode'),'calc-round','aria-expanded="'+(s.panel==='modes')+'"')+'</header>'+
      '<div class="calc-display"><div class="calc-expression">'+esc(expressionLine)+'</div><output class="calc-value'+large+'" aria-live="polite" aria-label="Calculator display">'+esc(visible)+'</output></div>'+
      (s.mode==='scientific'?'<div class="calc-science" aria-label="Scientific functions">'+['x²','√','^','1/x','π'].map(v=>btn('key',labels[v],v,'calc-special','data-key="'+esc(v)+'"')).join('')+'</div>':'')+
      '<div class="calc-keypad">'+pad.map(renderKey).join('')+'</div></div>'+
      (s.panel==='modes'?'<div class="calc-dismiss" data-calculator="close"></div><section class="calc-menu" aria-label="Calculator mode" role="dialog" aria-modal="true">'+
        ['basic','scientific'].map(v=>btn('mode',v==='basic'?'Basic':'Scientific',(s.mode===v?'<span aria-hidden="true">✓</span>':'<span></span>')+(v==='basic'?'Basic':'Scientific'),
        'calc-choice','data-mode="'+v+'" aria-pressed="'+(s.mode===v)+'"')).join('')+'</section>':'')+
      (s.panel==='history'?'<section class="calc-history" aria-label="Previous calculations" role="dialog" aria-modal="true"><header><h2 tabindex="-1">History</h2>'+btn('close','Done','Done','calc-done')+'</header>'+
        (s.log.length?'<h3>Today</h3><div class="calc-history-list">'+s.log.map((h,i)=>btn('recall','Reload '+h.expression+' equals '+format(h.result),'<span>'+esc(h.expression)+'</span><strong>'+esc(format(h.result))+'</strong>','calc-record','data-index="'+i+'"')).join('')+'</div>':'<p>No calculations yet</p>')+'</section>':'')+'</section>';
  }

  const wired=new WeakSet();let navigateBack=()=>false;
  function init({screen,paint}){
    if(wired.has(screen))return;wired.add(screen);
    function update(action,target,keyboard=false){
      const inside=document.activeElement===target, lastPanel=s.panel;
      if(action==='key'){key(target.dataset.key);}
      if(action==='modes'||action==='history'){s.panel=s.panel===action?null:action;}
      if(action==='close'){s.panel=null;}
      if(action==='mode'){s.mode=target.dataset.mode;s.panel=null;}
      if(action==='recall'){
        const entry=s.log[Number(target.dataset.index)];
        if(entry){reset();s.result=entry.result;s.shown=entry.expression;s.repeat=entry.repeat;}
        s.panel=null;
      }
      paint();
      if(s.panel==='history')screen.querySelector('.calc-history h2')?.focus();
      else if(s.panel==='modes')screen.querySelector('.calc-choice[aria-pressed="true"]')?.focus();
      else if(action==='close'||action==='mode'||action==='recall')screen.querySelector('[data-calculator="'+(action==='mode'||lastPanel==='modes'?'modes':'history')+'"]')?.focus();
      else if((keyboard||inside)&&action==='key'){
        const requested=target.dataset.key;
        const buttons=[...screen.querySelectorAll('[data-key]')];
        (keyboard?screen.querySelector('.practice-calculator'):buttons.find(b=>b.dataset.key===requested||(['C','AC'].includes(requested)&&['C','AC'].includes(b.dataset.key))))?.focus({preventScroll:true});
      }
    }
    navigateBack=()=>{
      if(!s.panel)return false;
      update('close',{dataset:{}});
      return true;
    };
    screen.addEventListener('click',e=>{
      const node=e.target.closest('[data-calculator]');
      if(node&&node.closest('.practice-calculator'))update(node.dataset.calculator,node);
    });
    screen.addEventListener('keydown',e=>{
      const calc=e.target.closest('.practice-calculator');
      if(!calc||e.altKey||e.ctrlKey||e.metaKey)return;
      if(e.key==='Escape'&&s.panel){e.preventDefault();update('close',{dataset:{}});return;}
      if(s.panel||e.key==='Enter'&&e.target.tagName==='BUTTON')return;
      const remap={'/':'÷','*':'×','-':'−',Enter:'=',Backspace:'delete',Delete:'C',Escape:'AC'};
      const k=remap[e.key]??e.key;
      if(!/^\d$/.test(k)&&!['.','%','+','÷','×','−','=','delete','C','AC','^'].includes(k))return;
      e.preventDefault();update('key',{dataset:{key:k}},true);
    });
  }

  window.PracticeCalculator=Object.freeze({render,init,back:()=>navigateBack()});
})();
