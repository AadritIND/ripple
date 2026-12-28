(() => {
  const {arrow,icon,waves,reduced}=window.rippleUI;
  const preview=document.querySelector('.desk-preview');
  const steps=[...document.querySelectorAll('.steps article')];
  const scene=document.querySelector('.snapshot');
  preview.innerHTML=`<div class="desktop-wall"></div>
    <div class="mini-orb"><span>${icon('mic')}</span>${waves}</div>
    <div class="mini-prompt">“Open Notepad and type Make waves.”</div>
    <div class="mini-window">
      <header>${icon('note')} Notepad <small>−　□　×</small></header>
      <div><span class="written">Make waves.</span><i></i></div>
    </div>
    <div class="mini-arrow">${arrow('guide-arrow')}<span>Ripple</span></div>
    <div class="ask"><span>Type “Make waves.”?</span><b>Allow once</b></div>
    <div class="approved">${icon('check')} Approved</div>`;
  const story=document.querySelector('.choreo');
  const ink=preview.querySelector('.written');
  let scheduled=false;
  function paint(){
    scheduled=false;
    const centers=steps.map(el=>{const b=el.getBoundingClientRect(); return b.top+b.height/2;});
    const mobile=matchMedia('(max-width: 760px)').matches;
    const pos=innerHeight*(mobile?.75:.55);
    const spacing=centers[1]-centers[0]||1;
    const p=(pos-centers[0])/spacing;
    const index=Math.max(0,Math.min(2,Math.round(p)));
    steps.forEach((el,i)=>el.classList.toggle('active',i===index));
    scene.dataset.step=index;
    scene.style.setProperty('--travel',reduced.matches?0:Math.max(-1,Math.min(1,p-1)));
    ink.textContent=index===2?'Make waves.':'';
  }
  function update(){if(!scheduled){scheduled=true;requestAnimationFrame(paint)}}
  document.addEventListener('scroll',update,{passive:true});
  new ResizeObserver(update).observe(story);paint();
})();