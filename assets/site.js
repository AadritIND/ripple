(() => {
  const $ = sel => document.querySelector(sel);
  const $$ = sel => [...document.querySelectorAll(sel)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const icons = {
    download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4"/>',
    play:'<path d="M7 4.7q0-1.4 1.35-.62l12 7.23q1.15.7 0 1.4l-12 7.2Q7 20.7 7 19.3Z" stroke="none" fill="currentColor"/>',
    right:'<path d="M3.5 12h17M13 4.5l7.5 7.5-7.5 7.5"/>',
    up:'<path d="M5 19 19 5M5 5h14v14"/>',
    down:'<path d="M12 3v18m-8-8 8 8 8-8"/>',
    win:'<path fill="currentColor" stroke="none" d="M1 1h10v10H1zm12 0h10v10H13zM1 13h10v10H1zm12 0h10v10H13z"/>',
    close:'<path d="M5 5l14 14M19 5 5 19"/>',
    menu:'<path d="M3 7h18M3 16h18"/>',
    mic:'<rect x="8" y="2" width="8" height="13" rx="4" fill="currentColor" stroke="none"/><path d="M4.75 11.7a7.25 7.25 0 0 0 14.5 0M12 19v3M9 22h6"/>',
    type:'<path d="M4 8V4h16v4M12 4v16M8 20h8"/>',
    cursor:'<path d="M3.9 3.9q-.45-1.38 1.1-.84l15.9 6.12q1.49.6.15 1.39l-7.03 3.32-3.41 7.03q-.68 1.24-1.17-.15Z" fill="currentColor"/>',
    search:'<circle cx="10" cy="10" r="7.5"/><path d="m16 16 5.5 5.5"/>',
    copy:'<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5V4q0-2-2-2H5Q2 2 2 5v8q0 2 3 2"/>',
    check:'<path d="m3 13 6 6L21 6"/>',
    plus:'<path d="M3 12h18M12 3v18"/>',
    back:'<path d="m12 4-8 8 8 8M4 12h17"/>',
    sound:'<path d="M3 10v4m4-8v12M12 3v18m5-15v12m4-8v4"/>',
    mute:'<path d="M3 10v4m4-7v10m5-13v16m4-10 6 6m0-6-6 6"/>',
    repeat:'<path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/>',
    note:'<path d="M3 3h18v18H3zM7 8h10M7 12h10M7 16h6"/>',
    folder:'<path d="M2 5q0-2 2-2h5l3 3h8q2 0 2 2v10q0 2-2 2H4q-2 0-2-2Z"/>',
    shield:'<path d="M12 2 3 5v6q0 7 9 11 9-4 9-11V5ZM8 11l3 3 5-5"/>',
    clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    spark:'<path stroke="none" fill="currentColor" d="M12 0C10 9 9 10 0 12c9 2 10 3 12 12 2-9 3-10 12-12C15 10 14 9 12 0Z"/>',
    sparkle:'<path stroke="currentColor" stroke-width="4.3" d="M12 2v20M2 12h20M5 5l14 14M5 19 19 5"/>'
  };
  const icon = (id,cls='')=>'<svg class="ic '+cls+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">'+icons[id]+'</svg>';
  const brand='<a class="brand" href="index.html" aria-label="Ripple home"><img src="assets/mark.svg" width="52" height="50" alt="">ripple</a>';
  const links = [['index','Home'],['playground','Playground'],['commands','Commands'],['faq','FAQ']];
  const here = document.body.dataset.page;
  if(location.protocol!=='file:'&&!reduced.matches){
    const crossPage=document.createElement('style');
    crossPage.textContent='@view-transition{navigation:auto}';
    document.head.append(crossPage);
  }
  const route=([key,label])=>'<a '+(key===here?'aria-current="page" ':'')+'href="'+key+'.html">'+label+'</a>';
  const release=window.RIPPLE_RELEASE||{};
  const releasePath=String(release.url||'').trim();
  const ready=/^(?:https:\/\/[^/\s]+\/[^\s]+|(?:\.\/)?(?:[a-zA-Z0-9_-]+\/)*[\w.-]+\.(?:zip|exe|msi))$/i.test(releasePath);
  const waves='<span class="bars" aria-hidden="true">'+[8,16,25,14,23,11,18,7].map((h,i)=>'<i style="--i:'+i+';--h:'+h+'px"></i>').join('')+'</span>';
  window.rippleUI={icon,waves,ready,reduced};
  $('.mast').innerHTML=`<div class="wrap mast-inner">${brand}
    <nav id="nav" aria-label="Main">${links.map(route).join('')}<a class="mobile-get" href="download.html">Get Ripple ${icon('download')}</a></nav>
    <div class="mast-buttons"><button type="button" class="sound magnet" aria-label="Interface sounds" title="Turn interface sounds on" aria-pressed="false">${icon('sound')}</button>
      <a class="btn dark compact" href="download.html">${icon('download')} Get Ripple</a>
      <button type="button" class="menu" aria-label="Open navigation" aria-controls="nav" aria-expanded="false">${icon('menu')}</button>
    </div></div>`;
  $('footer').innerHTML=`<div class="wrap foot-top">${brand}<nav aria-label="Footer">${[...links,['download','Download']].map(route).join('')}</nav><a href="#top" class="totop" aria-label="Back to top">${icon('down')}</a></div><div class="wrap foot-bottom"><span>© ${new Date().getFullYear()} Ripple</span><span>Voice control for Windows</span></div>`;
  const menu=$('.menu');
  function setMenu(on){
    document.body.classList.toggle('nav-open',on);
    menu.innerHTML=icon(on?'close':'menu');
    menu.setAttribute('aria-expanded',on);
    menu.setAttribute('aria-label',on?'Close navigation':'Open navigation');
  }
  menu.onclick=()=>setMenu(!document.body.classList.contains('nav-open'));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('nav-open')){setMenu(false);menu.focus()}});
  document.addEventListener('click',e=>{if(document.body.classList.contains('nav-open')&&!e.composedPath().includes($('.mast')))setMenu(false)});
  let enabled=false,ctx;
  try{enabled=localStorage.getItem('rippleSound')==='on'}catch{}
  const sound=$('.sound');
  function paintSound(){
    sound.setAttribute('aria-pressed',enabled);
    sound.title='Turn interface sounds '+(enabled?'off':'on');
    sound.innerHTML=icon('sound');
  }
  function clickFx(heavy=false){
    if(!enabled||!window.AudioContext)return;
    ctx=ctx||new AudioContext();
    if(ctx.state==='suspended')ctx.resume();
    const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;
    o.frequency.setValueAtTime(heavy?430:840,t);
    o.frequency.exponentialRampToValueAtTime(heavy?91:278,t+.08);
    g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.081,t+.004);
    g.gain.exponentialRampToValueAtTime(.0001,t+.139);
    o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+.145);
  }
  paintSound();sound.onclick=()=>{enabled=!enabled;paintSound();try{localStorage.setItem('rippleSound',enabled?'on':'off')}catch{}};
  document.addEventListener('click',e=>{const ctl=e.composedPath().find(n=>n.matches?.('button,a,summary'));if(ctl&&!ctl.matches('.say'))clickFx(ctl.matches('.orb,.btn'))});
  window.rippleUI.fx=clickFx;
  const arrow=`<svg viewBox="0 0 104 104" class="mouse" aria-hidden="true"><defs><linearGradient id="arrow" x1="0" y1="0" x2=".54" y2="1"><stop stop-color="#454555"/><stop offset=".55" stop-color="#181822"/><stop offset="1" stop-color="#090911"/></linearGradient></defs><path d="M6 17Q1 2 17 7L91 36Q104 41 91 48L62 62 48 92Q41 105 35 91Z" fill="url(#arrow)" stroke="#fff" stroke-width="6"/></svg>`;
  window.rippleUI.arrow=arrow;
  function art(el){
    el.innerHTML=`
     <div class="halo" aria-hidden="true"></div><div class="pool" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
     <div class="orbitals" aria-hidden="true">
       <span class="decor blackstar">${icon('spark')}${icon('spark')}</span>
       <span class="decor rays"><svg viewBox="0 0 80 80"><path d="m14 24 26 17M36 7l17 26M65 4l-2 23" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/></svg></span>
       <span class="decor dot-a"></span><span class="decor dot-b"></span>
       <span class="decor key mic-key"><i>${icon('mic')}</i></span>
       <span class="decor tangerine"><svg viewBox="-72 -70 144 148"><defs><linearGradient id="sherbet" x2=".36" y2="1"><stop stop-color="#ff9867"/><stop offset=".48" stop-color="#ff6029"/><stop offset="1" stop-color="#ff5314"/></linearGradient></defs>
       ${[...Array(7)].map((_,i)=>'<g transform="translate('+(.5*(6-i))+' '+(1.28*(6-i))+')" stroke="'+(i===6?'url(#sherbet)':i===5?'#ffab64':'#d1370c')+'" stroke-width="24" stroke-linecap="round">'+[0,45,90,135].map(a=>'<path d="M-52 0H52" transform="rotate('+a+')"/>').join('')+'</g>').join('')}</svg></span>
     </div>
     <button type="button" class="orb" aria-label="Animate Ripple and try a new example" title="Tap Ripple">
        <span class="fallback"><i></i></span><canvas aria-hidden="true"></canvas>
     </button>
     <span class="decor butter" aria-hidden="true"><svg viewBox="0 0 120 128"><defs><linearGradient id="lemon" x1=".2" y1="0" x2=".65" y2="1"><stop stop-color="#fff898"/><stop offset=".37" stop-color="#ffe341"/><stop offset=".72" stop-color="#ffbe0d"/><stop offset="1" stop-color="#ff8902"/></linearGradient></defs><path id="shine" d="M51 12q8-21 18 0C80 42 80 42 109 51q20 8 0 18C83 78 78 83 69 109q-9 21-18 0C42 83 38 78 11 69q-21-9 0-18C38 42 42 38 51 12" fill="#ed8703" transform="translate(1 5)"/><use href="#shine" y="-5" x="-1" style="fill:url(#lemon)"/><path d="M51 12q8-21 18 0C80 42 80 42 109 51q20 8 0 18C83 78 78 83 69 109q-9 21-18 0C42 83 38 78 11 69q-21-9 0-18C38 42 42 38 51 12" fill="url(#lemon)"/><path d="M14 57Q48 48 56 14" fill="none" stroke="#fffab7" stroke-width="5" stroke-linecap="round"/></svg></span>
     <div class="decor hero-pointer" aria-hidden="true">${arrow}<span>Ripple</span></div>
     <button type="button" class="say" aria-label="Cycle through voice command examples">${waves}<span class="phrase">Open Notepad</span></button>
    `;
    const orb=el.querySelector('.orb'),say=el.querySelector('.say'),phrase=el.querySelector('.phrase');
    const samples=['Open Notepad','Type hello!','Scroll down','YouTube kholo','Point to Search','Open Calculator'];
    let n=0;
    function play(){
      n=(n+1)%samples.length;phrase.textContent=samples[n];
      if(!reduced.matches){
        say.animate([{transform:'scale(.86) rotate(-5deg)'},{transform:'scale(1.08) rotate(3deg)',offset:.55},{transform:'none'}],{duration:530,easing:'ease-out'});
        el.querySelectorAll('.decor').forEach((s,i)=>{const a=i%2?1:-1;s.animate([{scale:1},{scale:1.22,rotate:22*a+'deg'},{scale:1}],{duration:650,easing:'ease-out'})});
      }
    }
    say.onclick=()=>orb.click();orb.addEventListener('click',play);
    const area=el.closest('section')||el;
    area.addEventListener('pointermove',e=>{
      if(reduced.matches||e.pointerType==='touch')return;
      const r=el.getBoundingClientRect();
      el.style.setProperty('--mx',(e.clientX-r.left-r.width*.5)/r.width+'');
      el.style.setProperty('--my',(e.clientY-r.top-r.height*.5)/r.height+'');
    });
    area.addEventListener('pointerleave',()=>{el.style.setProperty('--mx',0);el.style.setProperty('--my',0)});
  }
  $$('.art').forEach(art);
  $$('.ticker').forEach(el=>{
    const text=['Open Calculator','Scroll down','Type hello','YouTube kholo','Click Search','Open Paint','Copy','Paste'];
    el.innerHTML='<div class="track">'+Array(2).fill('<div>'+text.map((q,i)=>'<span>'+q+'</span>'+icon(['sparkle','spark','sound','cursor'][i%4])).join('')+'</div>').join('')+'</div>';
  });
  $$('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
  $$('[data-release-note]').forEach(el=>{if(ready)el.textContent=el.dataset.releaseNote});
  $$('[data-release-link]').forEach(el=>{
    if(!ready)return;
    el.href=releasePath;el.setAttribute('download','');
    el.innerHTML=icon('download')+'Download for Windows';
    el.removeAttribute('aria-disabled');
  });
  if(ready){
    if($('[data-version]'))$('[data-version]').textContent=release.version||'';
    $$('[data-launch-faq]').forEach(el=>el.hidden=true);
  }
  const dialog=$('#film');
  if(dialog){
    const video=dialog.querySelector('video');
    $$('[data-film]').forEach(btn=>btn.onclick=()=>{
      dialog.showModal();document.body.classList.add('modal-open');video.play().catch(()=>{});
    });
    dialog.querySelector('.exit').onclick=()=>dialog.close();
    dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
    dialog.onclose=()=>{video.pause();document.body.classList.remove('modal-open')};
  }
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
    if(e.isIntersecting){e.target.classList.add('in');observer.unobserve(e.target)}
  }),{threshold:.08});
  $$('[data-reveal]').forEach(el=>{el.classList.add('wait');observer.observe(el)});
  let queued=false;
  function update(){
    queued=false;
    $('.mast').classList.toggle('fixed',scrollY>22);
    if(!reduced.matches){
      const p=Math.min(1,scrollY/innerHeight);
      document.documentElement.style.setProperty('--scroll',p);
    }
  }
  window.addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(update)}},{passive:true});update();
})();