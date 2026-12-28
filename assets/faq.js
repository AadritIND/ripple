(() => {
  const sections=Array.from(document.querySelectorAll('.questions section'));
  const links=Array.from(document.querySelectorAll('.sidebar a'));
  const questions=Array.from(document.querySelectorAll('.questions details')).filter(d=>!d.hidden);
  const input=document.querySelector('#faq-search'), expand=document.querySelector('#expand');
  const matches=()=>questions.filter(d=>!d.hidden);
  function update(){
    expand.textContent=matches().every(d=>d.open)?'Collapse all':'Expand all';
  }
  function filter(){
    const query=input.value.toLowerCase().trim();
    questions.forEach(d=>{
      d.hidden=!!query&&!d.textContent.toLowerCase().includes(query);
      d.open=!!query&&!d.hidden;
    });
    sections.forEach((s,i)=>links[i].hidden=s.hidden=!s.querySelector('details:not([hidden])'));
    const n=matches().length;
    document.querySelector('#found').textContent=n?n+(n===1?' result':' results'):'No matches. Try a shorter phrase.';
    expand.hidden=!n;
    update();mark();
  }
  function openTopic(){
    const target=document.getElementById(location.hash.slice(1));
    if(!target)return;
    if(input.value){input.value='';filter()}
    if(target.matches('details'))target.open=true;
    else if(target.matches('.questions section'))target.querySelector('details').open=true;
    update();
  }
  function mark(){
    let active=sections.findIndex(s=>!s.hidden);
    sections.forEach((s,i)=>{if(!s.hidden&&s.getBoundingClientRect().top<innerHeight*.38)active=i});
    links.forEach((link,i)=>link.classList.toggle('selected',active===i));
  }
  questions.forEach(d=>d.addEventListener('toggle',update));
  expand.onclick=()=>{const value=!matches().every(d=>d.open);matches().forEach(d=>d.open=value);update()};
  input.addEventListener('input',filter);
  window.addEventListener('hashchange',openTopic);
  links.forEach((link,i)=>link.onclick=()=>sections[i].querySelector('details:not([hidden])').open=true);
  document.addEventListener('scroll',mark,{passive:true});openTopic();update();mark();
  const modes={
    type:['Text mode','Open the text bar and release the microphone.'],
    mic:['Voice mode','Resume continuous listening on the selected microphone.'],
    close:['Task stopped','Cancel the current task. Completed actions stay in place.']
  };
  const buttons=document.querySelectorAll('[data-mode]');
  const panel=document.querySelector('.key-preview');
  buttons.forEach(b=>b.onclick=()=>{
    buttons.forEach(k=>k.setAttribute('aria-pressed',k===b));
    const mode=b.dataset.mode;
    panel.firstElementChild.innerHTML=window.rippleUI.icon(mode);
    panel.querySelector('strong').textContent=modes[mode][0];
    panel.querySelector('p').textContent=modes[mode][1];
    if(!window.rippleUI.reduced.matches)panel.animate([{transform:'translateY(8px)',opacity:.45},{transform:'none',opacity:1}],{duration:350});
  });
})();