// Local app artwork and the floating command previews.
(() => {
  const $=s=>document.querySelector(s);
  const {icon,reduced}=window.rippleUI;
  const marks={
    Spotify:'<circle cx="24" cy="24" r="23.6" fill="#1ed760"/><path d="M9 17Q25 12 39 20M11 24Q24 20 36 27M13 31Q24 28 33 33" fill="none" stroke="#08120d" stroke-width="3.65" stroke-linecap="round"/>',
    YouTube:'<rect width="48" height="34" y="7" rx="9" fill="#ff002c"/><path d="M19 16l14 8-14 8" fill="white"/>',
    Chrome:'<circle cx="24" cy="24" r="23.5" fill="#fbbc04"/><path fill="#ea4335" d="M4 11.7A23.5 23.5 0 0 1 45 13.4H24L14.7 29Z"/><path fill="#34a853" d="M4 11.7A23.5 23.5 0 0 0 24 47.5L34 29H14Z"/><circle cx="24" cy="24" r="10.5" fill="#4285f4" stroke="white" stroke-width="2.2"/>',
    Google:'<path fill="#4285f4" d="M46.5 24.6c0-1.6-.1-3.1-.4-4.6H24v8.9h12.6a10.8 10.8 0 0 1-4.7 7v5.8h7.6c4.4-4 7-10 7-17.1Z"/><path fill="#34a853" d="M24 47c6.3 0 11.6-2.1 15.5-5.7l-7.6-5.8C23.4 41.2 13.6 36.2 11 28H3v6.1A23.4 23.4 0 0 0 24 47Z"/><path fill="#fbbc05" d="M11 28c-.9-2.5-.9-5.5 0-8v-6.1H3A23.9 23.9 0 0 0 3 34Z"/><path fill="#ea4335" d="M24 1C14.8 1 7 6.2 3 14l8 6c2.6-8.4 13-13.6 21.9-6.4l6.8-6.7A23 23 0 0 0 24 1Z"/>',
    Windows:'<path fill="#008bf5" d="M2 2h21v21H2zm23 0h21v21H25zM2 25h21v21H2zm23 0h21v21H25z"/>',
    Explorer:'<path fill="#ffac16" d="M1 8q0-3 3-3h14l5 5h21q3 0 3 3v26q0 4-4 4H5q-4 0-4-4Z"/><rect x="4" y="14" width="40" height="21" rx="2" fill="#fff"/><path d="M1 15h18l5 4h23v20q0 4-4 4H5q-4 0-4-4Z" fill="#ffda44"/><path d="M13 31h22v7q0 5-6 5H19q-6 0-6-5Z" fill="#007ae2"/><path fill="#fff" d="M18 35h12v3H18z"/>',
    Notepad:'<rect x="6" y="5" width="37" height="42" rx="4" fill="#008ce1"/><rect x="6" y="12" width="34" height="32" rx="3" fill="#ddf9ff"/><path d="M12 20h21M12 27h21M12 34h12" stroke="#3674a9" stroke-width="2.8" stroke-linecap="round"/><path d="M13 3v5m7-5v5m7-5v5m7-5v5" stroke="#364965" stroke-width="4" stroke-linecap="round"/>',
    Calculator:'<rect x="6" y="1" width="36" height="46" rx="5" fill="#275079"/><rect x="11" y="6" width="26" height="10" rx="1" fill="#cbf6ff"/><path stroke="#fff" stroke-width="5" stroke-dasharray="6 4" d="M11 23h26M11 31h26M11 39h16"/><path stroke="#3ccaff" stroke-width="6" d="M31 39h6"/>'
  };
  function logo(name){
    return '<svg aria-hidden="true" class="logo" viewBox="0 0 48 48">'+marks[name]+'</svg>';
  }
  function fillLogos(root){
    root.querySelectorAll('[data-logo]').forEach(el=>el.innerHTML=logo(el.dataset.logo));
  }
  window.rippleUI.fillLogos=fillLogos;
  const track=$('.runway');
  if(track){
    const apps=['Windows','Spotify','YouTube','Chrome','Notepad','Google','Explorer','Calculator'];
    const labels=apps.map(a=>'<span>'+logo(a)+(a==='Explorer'?'File Explorer':a)+icon('spark')+'</span>').join('');
    track.innerHTML='<div>'+labels+'</div><div aria-hidden="true">'+labels+'</div>';
  }
  fillLogos(document);

  const page=document.body.dataset.page;
  const stage=$('.art,.package');
  const mast=$('.page-title,.lab-head,.legal-head');
  const image=(name,cls='')=>'<img class="'+cls+'" src="assets/'+name+'.webp" alt="">';
  if(mast){
    const sculpt={playground:'cursor',commands:'mic',faq:'chat',privacy:'lock',terms:'file'}[page];
    mast.insertAdjacentHTML('beforeend','<div class="sculpt" aria-hidden="true">'+image(sculpt)+image('star','tiny')+icon('spark')+'</div>');
  }
  if($('.score')){
    const count=()=>$('.score').textContent=document.querySelectorAll('.tasks .complete').length+' / 4 quests';
    new MutationObserver(count).observe($('.tasks'),{attributes:true,subtree:true,attributeFilter:['class']});
    count();
  }
  if(stage){
    stage.insertAdjacentHTML('afterbegin',`
      <div class="air" aria-hidden="true">
        <div class="hoop"></div><div class="hoop inner"></div>
        ${image('star','gold one')}${image('star','gold two')}
        ${Array.from({length:9},(_,i)=>'<i style="--i:'+i+'">'+icon('spark')+'</i>').join('')}
      </div>`);
    const hero=$('.hero');
    hero.addEventListener('pointermove',e=>{
      if(reduced.matches||e.pointerType==='touch')return;
      const r=hero.getBoundingClientRect();
      stage.style.setProperty('--x',e.clientX/r.width-.5);
      stage.style.setProperty('--y',(e.clientY-r.top)/r.height-.5);
    });
    hero.onpointerleave=()=>{stage.style.setProperty('--x',0);stage.style.setProperty('--y',0)};
    new IntersectionObserver(([e])=>hero.classList.toggle('offstage',!e.isIntersecting)).observe(hero);
  }
  if(page==='index'){
    const commands=[
      ['Spotify','Open Spotify','Spotify is open','The repeat button fears you.'],
      ['YouTube','YouTube kholo','YouTube is open','That one tutorial better be worth it.'],
      ['Explorer','Open Downloads','Downloads is open','Found final_final_v8.pdf.'],
      ['Chrome','New tab','New tab in Chrome','Tab 73. At this point it’s a collection.'],
      ['Notepad','Type hello!','Hello!','Typed in Notepad after approval.'],
      ['Calculator','Open Calculator','Calculator is open','For the maths you could totally do.']
    ];
    const signal=Array.from({length:19},(_,i)=>'<i style="--i:'+i+';height:'+(19+78*Math.sin(.67*i)**2*Math.sin(.17*i+.1))+'%"></i>').join('');
    stage.insertAdjacentHTML('beforeend',`
      <button class="orb" aria-label="Preview next command">${image('cursor')}</button>
      ${commands.slice(0,4).map(([app,label],i)=>'<button class="float-app a'+i+'" title="Preview '+label+'" aria-label="Preview '+label+'" data-example="'+i+'">'+logo(app)+'</button>').join('')}
      <button class="say" type="button" aria-label="Preview the displayed command">
        <span class="mic">${icon('mic')}</span><span class="phrase"></span><span class="signal" aria-hidden="true">${signal}</span>
      </button>
      <div class="example-window" role="status"></div>`);
    const panel=$('.example-window');
    let selected=0,timer;
    function setCommand(i){
      selected=i;
      $('.phrase').textContent=commands[i][1];
      $('.say').setAttribute('aria-label','Preview '+commands[i][1]);
    }
    function preview(i){
      clearTimeout(timer);setCommand(i);
      const [app,,title,result]=commands[i];
      panel.innerHTML='<div>'+logo(app)+'<b>'+title+'</b></div>'+result+'<small>Simulated preview</small>';
      stage.classList.add('responding');
      if(!reduced.matches){
        panel.animate([{transform:'translateY(14px) scale(.75)',opacity:0},{transform:'none',opacity:1}],{duration:450,easing:'cubic-bezier(.2,1.5,.5,1)'});
        $('.orb').animate([{scale:1},{scale:.9,rotate:'-9deg'},{scale:1.07,rotate:'4deg'},{scale:1}],{duration:710});
      }
      timer=setTimeout(()=>stage.classList.remove('responding'),3100);
    }
    setCommand(0);
    $('.orb').onclick=()=>preview((selected+1)%commands.length);
    $('.say').onclick=()=>preview(selected);
    stage.querySelectorAll('[data-example]').forEach(b=>b.onclick=()=>preview(Number(b.dataset.example)));
    setInterval(()=>{
      if(document.hidden||reduced.matches||$('.hero.offstage')||stage.matches(':hover,:focus-within,.responding')||$('#film').open)return;
      setCommand((selected+1)%commands.length);
      $('.phrase').animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:440});
    },4100);
  }

  // Small local bursts stay tied to the pressed control, including keyboard activation.
  document.addEventListener('click',e=>{
    if(reduced.matches||!e.target.closest('button,.btn:not([aria-disabled]),summary'))return;
    const r=e.target.getBoundingClientRect();
    const x=e.detail?e.clientX:r.left+r.width/2, y=e.detail?e.clientY:r.top+r.height/2;
    for(let j=0;j<8;j++){
      const spark=document.createElement('i'),angle=j*Math.PI/4,d=28+Math.random()*46;
      spark.className='pop';
      spark.style.cssText='left:'+x+'px;top:'+y+'px;background:'+['#ffbd22','#09ceff','var(--accent)','#fff'][j%4];
      document.body.append(spark);
      const fx=spark.animate([{transform:'scale(0)'},{transform:'translate('+Math.cos(angle)*d*.5+'px,'+Math.sin(angle)*d*.5+'px) scale(1)'},{transform:'translate('+Math.cos(angle)*d+'px,'+(Math.sin(angle)*d+12)+'px) scale(0)'}],{duration:570,easing:'ease-out'});
      fx.onfinish=()=>spark.remove();
    }
  });
})();
