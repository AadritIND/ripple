// Particle fields use local pointer input only. Pause as soon as a scene leaves view.
(() => {
  const $=(s,root=document)=>root.querySelector(s);
  const all=(s,root=document)=>Array.from(root.querySelectorAll(s));
  const {reduced,icon}=window.rippleUI;
  const root=document.documentElement;
  const palettes={
    iris:['#aa92ff','#62cfff','#68fce5',0],
    glacier:['#68dffc','#66ffa4','#729fff',-51],
    solar:['#ff9ca9','#ffbf74','#ff77dc',118]
  };
  const read=k=>{try{return localStorage.getItem(k)}catch{return null}};
  let tone=read('rippleTone');
  if(!Object.hasOwn(palettes,tone))tone='iris';
  function theme(name,persist=false){
    tone=name;
    const [a,b,c,hue]=palettes[name];
    root.style.setProperty('--accent',a);
    root.style.setProperty('--mid',b);
    root.style.setProperty('--end',c);
    root.style.setProperty('--rotation',hue+'deg');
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
    if(!ctx)return;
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
  const tau=2*Math.PI,{cos,sin}=Math;
  const random=i=>{const r=sin(128.53*i+27.28)*83523;return r-Math.floor(r)};
  function stops(ctx,x,y,x2,y2){
    const [a,b,c]=palettes[tone],g=ctx.createLinearGradient(x,y,x2,y2);
    [a,b,c,b,a].forEach((color,i)=>g.addColorStop(i/4,color));
    return g;
  }
  const sky=$('.sky');
  if(sky){
    const hero=$('.hero'),art=$('.art');
    let mx=0,my=0,x=0,y=0,pulse=-4,now=0;
    art.addEventListener('pulse',()=>{pulse=now});
    hero.addEventListener('pointermove',e=>{
      if(reduced.matches)return;
      const bounds=hero.getBoundingClientRect();
      mx=e.clientX/bounds.width-.5;my=(e.clientY-bounds.top)/bounds.height-.5;
    },{passive:true});
    let bx=0,by=0,size=0;
    function track(){
      const r=art.getBoundingClientRect(),p=hero.getBoundingClientRect();
      size=r.width;bx=r.left-p.left+size*.515;
      by=r.top-p.top+r.height*.43;
    }
    new ResizeObserver(track).observe(art);
    document.fonts.ready.then(track);
    addEventListener('resize',track);
    renderer(sky,(ctx,w,h,t)=>{
      if(!size)return;
      now=t;
      const compact=w<=760,extent=compact?270:530;
      x+=(mx-x)*.064;y+=(my-y)*.064;
      const cy=by+(reduced.matches?0:Math.min(scrollY/innerHeight,1)*(compact?22:68));
      const g=stops(ctx,bx-size*.69,cy,bx+size*.57,cy);
      ctx.save();
      for(let i=0;i<extent;i++){
        const sx=(random(i)*w+sin(.3*t+i)*3+x*random(i)*21+w)%w, sy=(random(i+832)*h+sin(.33*t+i*5)*7+y*14+h)%h;
        const mask=compact?Math.max(.24,(sy-h*.36)/h*1.8):.18+sx/w;
        ctx.globalAlpha=Math.min(1,(.32+.27*cos(i+t*1.75))*mask);
        ctx.fillStyle=i%4?'#cfbdff':'#7ce1ff';
        const r=random(i-761)**4*1.54+.45;ctx.fillRect(sx,sy,r,r);
      }
      ctx.translate(bx,cy);ctx.scale(size,size);
      // A folded light ribbon passes behind the orb.
      ctx.globalCompositeOperation='lighter';
      const light=ctx.createLinearGradient(-1,0,.75,0);
      const [a,b,c]=palettes[tone];
      [[0,a+'00'],[.18,a+'05'],[.32,a+'90'],[.62,b+'55'],[.78,c+'ba'],[1,a+'55']].forEach(([n,s])=>light.addColorStop(n,s));
      ctx.strokeStyle=light;
      for(let j=0;j<36;j++){
        const v=j/35;
        ctx.globalAlpha=.1+.31*(1-v)**3;ctx.lineWidth=(j%8===0?1.4:.73)/size;
        ctx.beginPath();
        for(let i=-100;i<=92;i++){
          const xx=i*.01;
          const yy=.085+.153*sin(xx*4.15-v*1.04+.36*sin(t*.73))+.033*cos(v*2.75+t*.75+xx*9.1)+.09*v+my*.004+y*.1;
          ctx.lineTo(xx,yy);
        }
        ctx.stroke();
      }
      ctx.rotate(-.32+.082*sin(t*.44)+x*.12);
      for(let i=0;i<3;i++){
        const r=.508+i*.068,s=.195+i*.083;
        ctx.globalAlpha=[.49,.28,.19][i];ctx.lineWidth=.92/size;ctx.strokeStyle=g;
        ctx.setLineDash(i===1?[.004,.012]:[]);
        ctx.lineDashOffset=-.024*t;
        ctx.beginPath();ctx.ellipse(0,0,r,s,0,0,tau);ctx.stroke();
        const angle=t*(.33+i*.145)+i*4.17;
        ctx.globalAlpha=.98;ctx.fillStyle=i===0?c:a;
        ctx.beginPath();ctx.arc(cos(angle)*r,sin(angle)*s,.0045,.0,tau);ctx.fill();
      }
      if(t-pulse<1.65&&!reduced.matches){
        const u=(t-pulse)/1.65;
        ctx.globalAlpha=(1-u)**2;ctx.lineWidth=.003;ctx.strokeStyle=c;
        ctx.beginPath();ctx.arc(0,0,.24+.62*Math.sqrt(u),0,tau);ctx.stroke();
      }
      ctx.restore();
    });
  }
  const panel=$('.wave-lab');
  if(panel){
    const canvas=$('#wave'),height=$('#amplitude'),freq=$('#frequency'),pause=$('.pause-wave');
    let paused=false,px=.56,py=.51,xx=.5,yy=.5;
    const draw=renderer(canvas,(ctx,w,h,t)=>{
      xx+=(px-xx)*(reduced.matches?1:.12);yy+=(py-yy)*(reduced.matches?1:.12);
      const amp=Number(height.value)*.01,period=Number(freq.value)*.01;
      const color=stops(ctx,0,0,w,h*.05);
      ctx.strokeStyle=ctx.fillStyle=color;
      ctx.globalCompositeOperation='lighter';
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
    theme('iris');window.rippleUI.clearSound();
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