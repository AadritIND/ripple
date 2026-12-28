(() => {
  const {icon,arrow,reduced,fx}=window.rippleUI;
  const $=s=>document.querySelector(s);
  const presets=[...document.querySelectorAll('[data-demo]')];
  const app=$('.app-layer'),pointer=$('.sim-pointer'),output=$('.result'),confirm=$('.approval');
  const replay=$('.again');
  pointer.innerHTML=arrow('demo-arrow')+'<b>Ripple</b>';
  let running='',token=0,waiting=false,note='Make waves.';
  const tasks=[...document.querySelectorAll('[data-task]')];
  const completed=new Set();
  function track(task){
    if(task)completed.add(task);
    $('.practice-meter span').style.width=(completed.size/tasks.length*100)+'%';
    $('.tasks-count').textContent=completed.size===tasks.length?'All four complete. Ready for your own desktop?':completed.size+' of '+tasks.length+' complete. Pick a task to try it.';
    for(const button of tasks){
      const done=completed.has(button.dataset.task);
      button.classList.toggle('complete',done);
      const img=button.querySelector('span');
      img.innerHTML=icon(done?'check':img.dataset.icon);
      button.setAttribute('aria-label',button.textContent+(done?', completed':''));
    }
  }
  function showDesktop(){
    const box=$('#simulator');box.focus({preventScroll:true});
    box.scrollIntoView({block:'center',behavior:reduced.matches?'instant':'smooth'});
  }
  tasks.forEach(button=>button.onclick=()=>{run(button.dataset.task);showDesktop()});
  $('#clear-progress').onclick=()=>{completed.clear();clear();track()};
  track();
  const noteField=$('#note-input');
  function syncNote(){
    noteField.setCustomValidity(noteField.value.trim()?'':'Write a short note first.');
    $('#length').value=noteField.value.length+' / 60';
  }
  noteField.oninput=syncNote;
  document.querySelectorAll('.samples button').forEach(b=>b.onclick=()=>{
    noteField.value=b.textContent;syncNote();noteField.focus();
  });
  $('#demo-form').onsubmit=e=>{
    e.preventDefault();syncNote();
    if(!noteField.reportValidity())return;
    run('note',noteField.value.trim());showDesktop();
  };
  const delay=ms=>new Promise(resolve=>setTimeout(resolve,reduced.matches?20:ms));
  const set=(x,y)=>{pointer.style.left=x+'%';pointer.style.top=y+'%'};
  const allowed=id=>presets.some(b=>b.dataset.demo===id);
  function clear(){
    token++;waiting=false;running='';
    output.textContent='Choose a command to start.';
    confirm.hidden=true;
    app.replaceChildren();
    set(73,60);
    pointer.classList.remove('clicked');
    replay.disabled=true;
    presets.forEach(el=>el.setAttribute('aria-pressed','false'));
  }
  function drawWindow(title,name,body){
    app.innerHTML=`<div class="demo-window ${name}"><div class="demo-title">${icon(name==='pad'?'note':name==='calc'?'plus':'folder')}${title}<span>−　□　×</span></div>${body}</div>`;
  }
  function runCalc(){
    drawWindow('Calculator','calc','<output id="screen">0</output><div class="numpad">'+
      ['C','±','⌫','÷','7','8','9','×','4','5','6','−','1','2','3','+','0','.','='].map(c=>'<button type="button">'+c+'</button>').join('')+'</div>');
    const value=$('#screen');
    let left=null,op='',next=false;
    function key(input){
      let cur=value.value;
      if(input==='C'||cur==='Error'){value.value='0';left=null;op='';next=false;return}
      if(/^[0-9.]$/.test(input)){
        if(next){cur='0';next=false}
        if(input==='.'&&cur.includes('.'))return;
        if(cur.length<10)value.value=(cur==='0'&&input!=='.'?'':cur)+input;
      }else if(input==='±')value.value=String(-Number(cur));
      else if(input==='⌫'){value.value=cur.slice(0,-1).replace(/^-$|^$/,'0')||'0'}
      else{
        if(op&&!next){
          const b=Number(cur);
          const result={'+':left+b,'−':left-b,'×':left*b,'÷':left/b}[op];
          if(input==='='&&Number.isFinite(result))track('calculator');
          value.value=Number.isFinite(result)?String(Number(result.toPrecision(8))):'Error';
        }
        left=Number(value.value);op=input==='='?'':input;next=true;
      }
      value.style.fontSize=value.value.length>9?'3.2cqw':'';
    }
    $('.numpad').addEventListener('click',e=>{if(e.target.tagName==='BUTTON')key(e.target.textContent)});
  }
  async function run(id,content='Make waves.'){
    if(!allowed(id))return;
    clear();const index=token;
    running=id;note=content;replay.disabled=false;
    presets.find(b=>b.dataset.demo===id).setAttribute('aria-pressed','true');
    output.textContent={note:'Opening Notepad…',point:'Looking for Search…',calculator:'Opening Calculator…',scroll:'Finding the page…'}[id];
    set(43,80);
    await delay(420);if(index!==token)return;
    if(id==='calculator'){
      runCalc();set(76,42);output.textContent='Calculator is open. Try the keys.';fx(true);return;
    }
    if(id==='note'){
      drawWindow('Notepad','pad','<div class="paper-text"><span></span><i></i></div>');
      set(18,38);output.textContent='Checking the text field…';
      await delay(860);if(index!==token)return;
      $('.approval strong').textContent='Type “'+note+'”?';
      $('.paper-text').classList.toggle('long',note.length>15);
      waiting=true;confirm.hidden=false;output.textContent='Review the text before typing.';fx();return;
    }
    if(id==='point'){
      drawWindow('File Explorer','files',`<div class="files-tools"><span>Home　 /　 Documents</span><b>${icon('search')} Search</b></div><div class="folders">${['Design','School','Photos'].map(k=>'<div>'+icon('folder')+k+'</div>').join('')}</div>`);
      set(70,32);await delay(690);if(index!==token)return;
      $('.files-tools b').classList.add('pointed');track('point');output.textContent='Search located. No click needed.';fx();return;
    }
    drawWindow('Reading list','reader',`<div class="reader-feed">${['The night sky','City sounds','Sea of light','Make waves.','Life on Mars','A trip to the moon'].map((text,i)=>'<div><i>'+icon(['spark','sound','sparkle','cursor','folder','mic'][i])+'</i><div>'+text+'<small>Chapter 0'+(i+1)+'</small></div></div>').join('')}</div>`);
    set(55,50);await delay(760);if(index!==token)return;
    $('.reader-feed').classList.add('moved');output.textContent='Scrolling the reading list…';fx(true);
    await delay(1150);if(index!==token)return;
    track('scroll');output.textContent='Scrolled down three chapters.';
  }
  $('[data-approve]').onclick=async()=>{
    if(!waiting)return;
    const index=token;waiting=false;confirm.hidden=true;
    output.textContent='Typing into Notepad…';
    pointer.classList.add('clicked');set(69,54);
    $('.again').focus({preventScroll:true});
    for (const c of note){
      await delay(Math.min(78,2200/note.length));if(index!==token)return;
      $('.paper-text span').textContent+=c;
    }
    track('note');output.textContent='Done. Your note is ready.';fx();
  };
  $('[data-cancel]').onclick=()=>{
    if(!waiting)return;waiting=false;confirm.hidden=true;set(71,59);
    output.textContent='Cancelled. Nothing was typed.';replay.focus({preventScroll:true});
  };
  replay.onclick=()=>run(running,note);
  $('.reset').onclick=clear;
  presets.forEach(b=>b.onclick=()=>{run(b.dataset.demo);if(matchMedia('(max-width:760px)').matches)showDesktop()});
  const id=new URLSearchParams(location.search).get('demo');
  run(allowed(id)?id:'note');
})();