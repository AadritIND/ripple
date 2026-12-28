// The waveform uses local pointer input only and pauses when it leaves view.
(() => {
  const $=(s,root=document)=>root.querySelector(s);
  const all=(s,root=document)=>Array.from(root.querySelectorAll(s));
  const {reduced,icon}=window.rippleUI;
  const root=document.documentElement;
  const palettes={
    citrus:['#fa572d','#ffcf4e','#a6e0bb','#be3818'],
    glacier:['#55a7e2','#ffd060','#aadfea','#01588d'],
    solar:['#fb5368','#ffd481','#ffc8ad','#ac183b']
  };
  const read=k=>{try{return localStorage.getItem(k)}catch{return null}};
  let tone=read('rippleTone');
  if(!Object.hasOwn(palettes,tone))tone='citrus';
  function theme(name,persist=false){
    tone=name;
    const [accent,sun,mint,emphasis]=palettes[name];
    root.style.setProperty('--punch',accent);
    root.style.setProperty('--sun',sun);
    root.style.setProperty('--mint',mint);
    root.style.setProperty('--emphasis',emphasis);
    all('[data-tone]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.tone===name));
    if(persist)try{localStorage.setItem('rippleTone',name)}catch{}
    document.dispatchEvent(new Event('palette'));
  }
  all('[data-tone]').forEach(el=>el.onclick=()=>theme(el.dataset.tone,true));
  theme(tone);
  const progress=document.createElement('div');progress.className='read-progress';
  $('.mast').append(progress);
  function reportProgress(){
    const range=document.documentElement.scrollHeight-innerHeight;
    progress.style.transform='scaleX('+(range?Math.min(1,scrollY/range):0)+')';
  }
  addEventListener('scroll',reportProgress,{passive:true});
  new ResizeObserver(reportProgress).observe(document.body);
  function renderer(canvas,paint,paused=()=>false){
    const ctx=canvas.getContext('2d');
    if(!ctx)return ()=>{};
    let visible=false,raf=0,last=0,t=0,width,height;
    function request(){
      if(!raf&&visible&&!document.hidden)raf=requestAnimationFrame(update);
    }
    function update(ts){
      raf=0;
      const running=!reduced.matches&&!paused();
      if(!visible||document.hidden||!width||!height)return;
      if(!running||ts-last>=30){
        if(running)t+=Math.min(.08,(ts-last)*.001);
        last=ts;ctx.clearRect(0,0,width,height);
        paint(ctx,width,height,t);
      }
      if(running)request();
    }
    new ResizeObserver(()=>{
      const d=Math.min(1.6,devicePixelRatio);
      width=canvas.clientWidth;height=canvas.clientHeight;
      canvas.width=Math.floor(width*d);canvas.height=Math.floor(height*d);
      ctx.setTransform(d,0,0,d,0,0);request();
    }).observe(canvas);
    new IntersectionObserver(([e])=>{visible=e.isIntersecting;request()}).observe(canvas);
    document.addEventListener('visibilitychange',request);
    document.addEventListener('palette',request);reduced.addEventListener('change',request);
    return request;
  }
  function stops(ctx,x,y,x2,y2){
    const [a]=palettes[tone],g=ctx.createLinearGradient(x,y,x2,y2);
    ['#163a31',a,'#133b30',a,'#163a31'].forEach((color,i)=>g.addColorStop(i/4,color));
    return g;
  }
  const {sin,cos}=Math;
  const panel=$('.wave-lab');
  if(panel){
    const canvas=$('#wave'),height=$('#amplitude'),freq=$('#frequency'),pause=$('.pause-wave');
    let paused=false,px=.56,py=.51,xx=.5,yy=.5;
    const draw=renderer(canvas,(ctx,w,h,t)=>{
      xx+=(px-xx)*(reduced.matches?1:.12);yy+=(py-yy)*(reduced.matches?1:.12);
      const amp=Number(height.value)*.01,period=Number(freq.value)*.01;
      const color=stops(ctx,0,0,w,h*.05);
      ctx.strokeStyle=ctx.fillStyle=color;
      ctx.globalCompositeOperation='source-over';
      const rows=w>560?49:36,cols=Math.min(256,Math.floor(w/3.7));
      for(let row=0;row<=rows;row++){
        const v=row/rows;
        ctx.globalAlpha=.19+.62*Math.sin(v*Math.PI)**2;
        ctx.lineWidth=.75;ctx.beginPath();
        for(let col=0;col<=cols;col++){
          const u=col/cols,rx=u-xx;
          const signal=cos(u*9.3*period+t*1.6+v*3.2)*.54+sin(u*16*period-t*1.25-v*2.1)*.26+.2*sin(27*rx+v*3.87+t);
          const pulse=Math.exp(-22*rx*rx)*(.52-yy);
          const y=h*(.5+.28*(v-.5)+amp*.365*signal+Math.min(.25,Math.max(-.25,pulse)));
          ctx.lineTo(u*w,y);
          if((row+col)%5===0)ctx.fillRect(u*w,y,1.7,1.7);
        }
        ctx.stroke();
      }
      ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
    },()=>paused);
    canvas.addEventListener('pointermove',e=>{
      const r=canvas.getBoundingClientRect();
      px=(e.clientX-r.left)/r.width;py=(e.clientY-r.top)/r.height;draw();
    },{passive:true});
    canvas.addEventListener('pointerleave',()=>{px=.56;py=.51;draw()});
    for(const input of [height,freq])input.oninput=()=>{
      input.nextElementSibling.value=input.value+'%';draw();
    };
    pause.onclick=()=>{paused=!paused;pause.setAttribute('aria-pressed',paused);pause.innerHTML=paused?icon('play')+'Resume':'<i></i>Pause';draw()};
    const sync=()=>{pause.hidden=reduced.matches;draw()};
    reduced.addEventListener('change',sync);sync();
  }
  const reset=$('#clear-site');
  if(reset)reset.onclick=()=>{
    try{localStorage.removeItem('rippleTone')}catch{}
    theme('citrus');window.rippleUI.clearSound();
    $('#reset-status').textContent='Default colours restored. Interface sounds are off.';
  };
})();
(() => {
  const plan=document.querySelector('.setup');
  if(!plan)return;
  function estimate(){
    const speech=plan.querySelector('#speech').value;
    const mixed=speech==='mixed',ai=plan.querySelector('#models').checked;
    plan.querySelector('h3').textContent=ai?(mixed?'About 11 GB + 200 MB':'About 11 GB'):mixed?'About 200 MB':'None needed';
    plan.querySelector('.estimate p').textContent=({
      english:'Offline English is included with Ripple.',
      mixed:'Install local Whisper from Transcription. Select Auto / Hinglish after setup.',
      text:'Click the orb or press Ctrl + Alt + R for the text bar.'
    })[speech]+(ai?' Install Ollama and the Qwen text and vision models separately.':' Basic commands work without Ollama.');
  }
  plan.addEventListener('change',estimate);estimate();
})();
(() => {
  const links=[...document.querySelectorAll('.contents a')];
  if(!links.length)return;
  document.querySelector('#print').onclick=()=>window.print();
  const sections=links.map(a=>document.querySelector(a.hash));
  function mark(){
    let at=0;
    sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<=innerHeight*.31)at=i});
    if(scrollY+innerHeight>=document.documentElement.scrollHeight-5)at=links.length-1;
    links.forEach((a,i)=>{
      if(i===at)a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    });
  }
  addEventListener('scroll',mark,{passive:true});mark();
})();