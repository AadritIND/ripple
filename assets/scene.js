// Self-contained WebGL2 scene. The poster is the same scene at rest.
(() => {
  const art=document.querySelector('.art');
  if(!art)return;
  const {icon,reduced}=window.rippleUI;
  const download=document.body.dataset.page==='download';
  const demos=[
    {name:'Open apps',icon:'win',command:'Open Notepad',title:'Notepad',result:'Untitled',demo:'note'},
    {name:'Dictate text',icon:'type',command:'Type hello!',title:'Notepad',result:'Hello!',demo:'note'},
    {name:'Point & click',icon:'cursor',command:'Point to Search',title:'File Explorer',result:'Search',demo:'point'},
    {name:'Scroll',icon:'down',command:'Scroll down',title:'Reading list',result:'Chapter 04',demo:'scroll'}
  ];
  const rail=document.querySelector('.examples');
  const bars=Array.from({length:23},(_,j)=>`<i style="--i:${j};--amp:${(.14+.86*Math.sin(3.14*j/22)**2)*(.43+.57*Math.sin(j*1.28)**2)}"></i>`).join('');
  const ticks=Array.from({length:112},(_,i)=>{
    const a=i*2*Math.PI/112,x=Math.cos(a),y=Math.sin(a),r=i%7?320:311;
    return `<path d="M${r*x} ${r*.377*y} L${326*x} ${326*.377*y}"/>`;
  }).join('');
  const spots=[[-267,-35],[233,-179],[262,66],[-172,-220],[-302,139],[119,179]];
  const markers=spots.map(([x,y])=>`<path d="M${x-4} ${y}h8m-4 -4v8"/>`).join('');
  art.innerHTML=`
    <div class="field" aria-hidden="true"><canvas></canvas></div>
    <svg class="coordinates" viewBox="-340 -292 680 584" aria-hidden="true" fill="none" stroke="currentColor">
      <g class="marks">${markers}</g>
      <defs><clipPath id="ring-mask"><path d="M-360 -140H-99V-25H105V-140H360V160H-360Z"/></clipPath></defs>
      <g transform="translate(0 112)" clip-path="url(#ring-mask)">
        <ellipse rx="325" ry="123" opacity=".37"/>
        <g stroke-width="1" opacity=".69">${ticks}</g>
        <ellipse class="path-track" rx="303" ry="114.3" stroke-dasharray="2 12"/>
        <g class="satellite"><ellipse rx="5" ry="5" fill="currentColor" stroke="white" stroke-width="2"/></g>
      </g>
    </svg>
    <button class="orb" type="button" aria-label="Preview the next voice command" title="Try a voice command"></button>
    <button type="button" class="say" aria-label="Preview the next voice command">
      <span class="signal" aria-hidden="true">${bars}</span>
      <span class="phrase" aria-live="polite">${demos[0].command}</span>
      <span class="advance">${icon('right')}</span>
    </button>
    <div class="example-window" aria-live="polite" aria-atomic="true"></div>`;
  if(rail){
    rail.innerHTML=demos.map((d,i)=>`<button type="button" data-example="${i}" aria-pressed="${i===0}">
      <span class="app-symbol">${icon(d.icon)}</span><span class="example-label">${d.name}<small>“${d.command}”</small></span>
      <span class="run-example">${icon('play')}</span></button>`).join('');
  }
  const field=art.querySelector('.field');
  const canvas=art.querySelector('canvas');
  const chip=art.querySelector('.say');
  const panel=art.querySelector('.example-window');
  const trigger=art.querySelector('.orb');
  const controls=[...document.querySelectorAll('[data-example]')];
  let current=0,stop;
  let t=1.3,contact=-8,x=0,y=0,aimX=0,aimY=0,focus=0,hover=0;
  function preview(i){
    current=i;
    const example=demos[i];
    clearTimeout(stop);
    controls.forEach((b,j)=>b.setAttribute('aria-pressed',j===current));
    art.querySelector('.phrase').textContent=example.command;
    panel.innerHTML=`<div>${icon(example.icon)} ${example.title} <span>${icon('check')}</span></div><strong>${example.result}</strong>`;
    art.dataset.preview=example.demo;
    art.classList.add('responding');
    if(!reduced.matches){
      panel.animate([{transform:'translateY(10px) scale(.92)',opacity:0},{transform:'none',opacity:1}],{duration:420,easing:'cubic-bezier(.16,.85,.25,1)'});
      chip.animate([{scale:.97},{scale:1.032},{scale:1}],{duration:410});
      if(i===1)panel.lastElementChild.animate([{clipPath:'inset(0 99% 0 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:600,delay:220,easing:'steps(6)',fill:'backwards'});
      if(i===3)panel.lastElementChild.animate([{transform:'translateY(12px)'},{transform:'none'}],{duration:570,easing:'ease-out'});
    }
    stop=setTimeout(()=>art.classList.remove('responding'),2600);
    contact=t;
    if(rail&&art.getBoundingClientRect().bottom<innerHeight*.3)art.scrollIntoView({block:'center'});
  }
  controls.forEach((button,i)=>button.onclick=()=>preview(i));
  trigger.onclick=()=>preview((current+1)%demos.length);
  chip.onclick=()=>trigger.click();
  const hero=art.closest('.hero');
  hero.addEventListener('pointermove',e=>{
    if(reduced.matches||e.pointerType==='touch')return;
    const b=art.getBoundingClientRect();
    aimX=Math.tanh((e.clientX-b.left-b.width*.5)/(b.width*.58));
    aimY=Math.tanh((b.top+b.height*.42-e.clientY)/(b.height*.56));
  },{passive:true});
  hero.addEventListener('pointerleave',()=>{aimX=0;aimY=0});
  trigger.onpointerenter=()=>{focus=1};
  trigger.onpointerleave=()=>{focus=0};
  const vertex=`#version 300 es
out vec2 uv;
void main(){uv=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));gl_Position=vec4(uv*2.-1.,0.,1.);}`;
  const fragment=`#version 300 es
precision highp float;
in vec2 uv;
out vec4 pixel;
uniform float t;
uniform float hit;
uniform vec2 drift;
uniform vec2 size;
uniform float mode;
uniform float hover;
const vec3 snow=vec3(.974,.988,1.);
const vec3 blue=vec3(.028,.255,.96);
const vec3 sky=vec3(.36,.742,1.);
const vec3 steel=vec3(.445,.596,.776);
const vec3 pale=vec3(.79,.898,1.);
const vec3 graphite=vec3(.014,.026,.063);
const vec3 white=vec3(1.);
float sat(float a){return clamp(a,0.,1.);}
float bell(float a){return exp(-a*a);}
mat2 turn(float a){
  float c=cos(a),s=sin(a);
  return mat2(c,-s,s,c);
}
float stripe(float x,float width,float edge){
  return 1.-smoothstep(width,width+edge,abs(x));
}

// A moving wave train on an orthographic water surface. The two terms
// represent the quiet standing wave and the outward pulse on each press.
vec2 surface(float r){
  float f=15.62*r-1.82*log(1.+r*r);
  float amp=.023*exp(-.59*r)*(1.-smoothstep(1.25,2.6,r));
  float w=f-1.36*t+.2*sin(1.8*r+t*.9);
  float front=r-hit*1.37;
  float a=.026*bell(front*3.)*exp(-r*.66);
  float h=amp*(sin(w)+.22*sin(2.*w+.5))+a*cos(front*21.);
  float m=amp*13.4*(cos(w)+.44*cos(2.*w+.5))-a*21.*sin(front*21.);
  return vec2(h,m)*smoothstep(.01,.34,r);
}
vec3 water(vec2 p){
  float s=.377, c=.926;
  vec2 q=vec2(p.x,p.y+.452+.034*drift.y);
  vec2 x=vec2(q.x,-q.y/s);
  vec2 hm;
  for(int i=0;i<4;i++){
    hm=surface(length(x));
    x.y=mix(x.y, (c*hm.x-q.y)/s,.72);
  }
  float r=length(x);
  vec2 dir=x/max(.001,r);
  float k=hm.y;
  vec3 n=normalize(vec3(-dir.x*k,1.,-dir.y*k));
  vec3 view=vec3(0.,s,c);
  vec3 refl=reflect(-view,n);
  float az=dir.x*.62+dir.y*.39;
  float skyLight=refl.x*.58+refl.y+.024*sin(7.*az+t*.5);
  float fres=pow(1.-sat(dot(view,n)),3.);
  vec3 field=mix(snow,vec3(.633,.813,1.),.95*bell(r*.63));
  field+=white*.03*bell((r-.86)*3.);
  field=mix(field,vec3(.32,.51,.79),.72*bell(length((x-vec2(.02,.02))*vec2(2.5,2.1))));
  // Reflections of long studio lights and the suspended pointer.
  vec3 shine=mix(vec3(.22,.45,.89),snow,smoothstep(.04,.33,skyLight));
  shine=mix(shine,white,.96*stripe(skyLight-.43,.022,.1));
  shine=mix(shine,sky,.79*stripe(skyLight-.636,.046,.16));
  shine=mix(shine,vec3(.09,.27,.71),.59*stripe(skyLight-.8,.024,.07));
  shine+=vec3(.51)*stripe(skyLight-.73,.001,.016);
  shine+=vec3(.33)*stripe(skyLight-.218,.004,.019);
  float dark=bell((x.x+.065+refl.x*.76-drift.x*.13)*4.9)*bell((x.y+refl.y*1.13-.77)*1.76);
  shine=mix(shine,vec3(.028,.13,.34),.61*dark);
  float edge=abs(k)*4.;
  float mid=hm.x/.018;
  vec3 col=mix(field,shine,sat(.08+edge*.61+fres*.61));
  float light=k*(dir.x*.65+dir.y*.97);
  col-=vec3(.29,.16,.05)*sat(-light*3.2);
  col+=vec3(.13,.091,.067)*sat(light*4.);
  col-=vec3(.123,.082,.016)*bell((mid+.58)*4.)*sat(1.2-r*.4);
  col+=vec3(.25,.22,.12)*bell((mid-.64)*6.);
  col+=vec3(.43,.39,.34)*bell((skyLight-.49)*32.)*sat(edge*2.);
  col+=vec3(.34,.31,.29)*bell((skyLight-.34)*51.)*sat(edge*2.);
  col+=vec3(.26,.28,.27)*bell((k+.032)*50.)*sat(mid*4.);
  col+=vec3(.2,.22,.25)*bell((r-hit*1.37)*24.)*exp(-hit*.95);
  col-=vec3(.1,.048,.009)*bell((mid-.185)*9.)*sat(edge*2.);
  col+=vec3(.29,.24,.2)*bell((mid-.293)*15.)*sat(edge*2.);
  col-=vec3(.21,.185,.126)*bell(r*3.6);
  vec3 back=mix(snow,vec3(.794,.893,1.),.47*bell(length(p*vec2(.83,1.12))));
  return mix(back,col,(1.-smoothstep(1.2,2.35,r))*.96);
}

float edgeDist(vec2 p, vec2 a, vec2 b){
  vec2 e=b-a,w=p-a;
  vec2 d=w-e*clamp(dot(w,e)/dot(e,e),0.,1.);
  return dot(d,d);
}
float orient(vec2 p,vec2 a,vec2 b){
  return (p.x-a.x)*(b.y-a.y)-(p.y-a.y)*(b.x-a.x);
}
// Outline of Ripple's independent pointer in the plane of the glass.
float arrow(vec2 p){
  if(mode>.5){
    vec2 q=abs(p)-vec2(.342);
    return min(max(q.x,q.y),0.)+length(max(q,0.))-.171;
  }
  const vec2 a=vec2(-.568,.568), b=vec2(.575,.063), c=vec2(.111,-.111), d=vec2(-.063,-.575);
  float e=min(min(edgeDist(p,a,b),edgeDist(p,b,c)),min(edgeDist(p,c,d),edgeDist(p,d,a)));
  bool inside=orient(p,a,b)>0.&&orient(p,d,a)>0.&&(orient(p,b,c)>0.||orient(p,c,d)>0.);
  return (inside?-1.:1.)*sqrt(e)-.071;
}
float shell(vec3 p){
  float a=arrow(p.xy);
  float z=p.z-.122+.078*dot(p.xy,p.xy);
  vec2 b=vec2(a,max(z,-p.z-.118));
  return length(max(b+.042,0.))+min(0.,max(b.x,b.y)+.042)-.042;
}
vec3 normalAt(vec3 p){
  vec2 s=vec2(.00065,0);
  return normalize(vec3(shell(p+s.xyy)-shell(p-s.xyy),shell(p+s.yxy)-shell(p-s.yxy),shell(p+s.yyx)-shell(p-s.yyx)));
}
vec3 softbox(vec3 r,vec3 p){
  float a=r.y*.66+r.x*.78+p.x*.31-p.y*.11;
  float b=r.y*.86-r.x*.42;
  vec3 env=mix(vec3(.024,.035,.08),vec3(.45,.61,.82),.5+.5*r.y);
  env=mix(env,snow,.99*stripe(a-.31,.043,.075));
  env=mix(env,vec3(.018,.075,.17),.96*stripe(a-.056,.049,.093));
  env+=white*1.04*stripe(b-.47,.014,.049);
  env+=white*.87*stripe(b+.21,.05,.033);
  env+=vec3(.31,.64,1.1)*stripe(r.z-.14,.066,.19);
  env=mix(env,snow,.99*stripe(r.x+.76,.046,.14));
  return env;
}
vec3 metal(vec3 p,vec3 n,vec3 view){
  vec3 reflected=reflect(-view,n);
  vec3 room=softbox(reflected,p);
  float rim=1.-sat(dot(n,view));
  float a=arrow(p.xy);
  float d=p.y-p.x*.42;
  float z=p.z+.078*dot(p.xy,p.xy);
  float face=smoothstep(.065,.103,z);
  float arclight=reflected.x*.53+reflected.y*.93-p.x*.78+p.y*.83;
  // Rear sapphire, bright edge, recessed seam, polished chamfer and graphite face.
  vec3 sapphire=mix(vec3(.005,.052,.43),vec3(.008,.35,1.),.52+.47*sin(13.*d+4.4*p.x));
  vec3 core=sapphire+room*vec3(.19,.31,.41);
  core+=vec3(.19,.69,1.3)*bell((p.z+.056)*87.);
  core+=sky*.46*bell((p.z+.07)*39.);
  core=mix(core,vec3(.07,.12,.31)+room*.78,1.-smoothstep(-.105,-.085,p.z));
  core=mix(core,graphite+room*.16,smoothstep(-.033,-.027,p.z));
  core=mix(core,room*.84+vec3(.035,.058,.093),smoothstep(-.019,-.012,p.z));
  core=mix(core,graphite+room*.11,smoothstep(.003,.011,p.z));
  core+=vec3(.1,.31,.78)*stripe(p.z-.031,.002,.006);
  vec3 coat=mix(vec3(.004,.012,.027),vec3(.205,.261,.35),sat(.6+d*.86-p.x*.36));
  coat+=vec3(.208,.253,.32)*smoothstep(1.08,1.37,arclight);
  coat+=room*.044;
  coat+=vec3(.126,.154,.198)*smoothstep(.62,1.,p.y*.74-p.x+reflected.x*.45+.64);
  coat+=vec3(.023,.041,.061)*stripe(p.y-.55*p.x+reflected.y*.44-.033,.073,.065);
  coat=mix(coat,sky,.32*bell((a+.057)*109.));
  coat=mix(coat,room*.91+.07,smoothstep(-.047,-.037,a));
  coat+=vec3(.187,.369,.56)*stripe(a+.045,.0009,.0025);
  if(mode>.5 && a<-.046){
    vec2 q=turn(.32)*p.xy;
    float outer=length(q/vec2(.298,.181));
    float inner=length(q/vec2(.17,.096));
    float dotMark=length(q/vec2(.061,.033));
    float mask=max(max(1.-smoothstep(.99,1.016,outer),0.)*smoothstep(.99,1.024,inner),1.-smoothstep(.95,1.,dotMark));
    float rail=length(vec2(q.x,q.y+.096)/vec2(.298,.181));
    mask=max(mask,(1.-smoothstep(.985,1.014,rail))*smoothstep(.985,1.015,rail*1.38)*smoothstep(1.08,1.19,outer)*smoothstep(.002,.06,-q.y));
    coat=mix(vec3(.019,.177,.854),vec3(.025,.615,1.),sat(p.y-.4*p.x+.39))+room*.148;
    coat=mix(coat,snow,mask);
  }
  vec3 result=mix(core,coat,face);
  result+=room*(pow(rim,3.)+.12*sat(1.-n.z));
  result+=vec3(.19,.4,.87)*pow(rim,4.);
  return result;
}
void main(){
  vec2 p=(uv-.5)*size;
  vec3 color=water(p);
  float jump=exp(-4.*hit)*sin(hit*9.);
  vec2 pos=vec2(.045*drift.x,.253+.031*sin(t*1.43)+drift.y*.054-.081*jump+.043*hover);
  vec2 g=(p-pos)/(1.+.035*hover-.024*jump);
  if(abs(g.x)<.9&&abs(g.y)<.9){
    vec3 ro=vec3(g,1.2),rd=vec3(0.,0.,-1.);
    mat2 rz=turn(-.076+.038*sin(.94*t)+.078*drift.x-.12*jump);
    mat2 rx=turn(-.33+.18*drift.y+.055*cos(t)+.13*jump);
    mat2 ry=turn(.38+.205*drift.x+.074*sin(t*.81));
    if(mode>.5)rz=turn(-.18+.03*sin(t)+.08*drift.x);
    ro.xy=rz*ro.xy;
    ro.yz=rx*ro.yz;rd.yz=rx*rd.yz;
    ro.xz=ry*ro.xz;rd.xz=ry*rd.xz;
    float travel=.28;
    for(int i=0;i<42;i++){
      vec3 at=ro+rd*travel;
      float stepLength=shell(at);
      if(stepLength<.00045){
        vec3 n=normalAt(at);
        color=metal(at,n,-rd);
        break;
      }
      travel+=stepLength*.9;
      if(travel>2.25)break;
    }
  }
  float fade=smoothstep(.03,.26,uv.x)*(1.-smoothstep(.86,.998,uv.x))*smoothstep(.035,.205,uv.y)*(1.-smoothstep(.795,.984,uv.y));
  float grain=fract(sin(dot(gl_FragCoord.xy,vec2(13.766,42.818)))*15231.314);
  pixel=vec4(clamp(color+.007*(grain-.5),0.,1.),fade);
}`;

  // Skip software renderers. The sample controls work with either rendering path.
  const gl=canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:false,antialias:false,powerPreference:'low-power'});
  if(!gl)return;
  const debug=gl.getExtension('WEBGL_debug_renderer_info');
  if(debug&&/swiftshader|llvmpipe|software adapter/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL)))return;
  let loc,frame=0,last=0,visible=false;
  function setup(){
    const program=gl.createProgram();
    for(const [type,code] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
      const shader=gl.createShader(type);
      gl.shaderSource(shader,code);gl.compileShader(shader);gl.attachShader(program,shader);gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl.deleteProgram(program);return false}
    gl.useProgram(program);
    loc=Object.fromEntries(['size','mode','t','hit','drift','hover'].map(name=>[name,gl.getUniformLocation(program,name)]));
    gl.uniform2f(loc.size,4.4,3.15);
    gl.uniform1f(loc.mode,download?1:0);
    return true;
  }
  function active(){return visible&&!document.hidden&&!reduced.matches&&!gl.isContextLost()}
  function request(){if(!frame&&active())frame=requestAnimationFrame(draw)}
  function draw(now){
    frame=0;
    if(!active())return;
    if(now-last>30||last===0){
      t+=Math.min(.068,(now-last)*.001);last=now;
      x+=(aimX-x)*.097;y+=(aimY-y)*.097;hover+=(focus-hover)*.17;
      gl.uniform1f(loc.t,t);gl.uniform1f(loc.hit,t-contact);gl.uniform2f(loc.drift,x,y);
      gl.uniform1f(loc.hover,hover);
      gl.drawArrays(gl.TRIANGLES,0,3);
      field.classList.add('live');
    }
    request();
  }
  function resize(){
    const limit=matchMedia('(pointer:coarse)').matches?1220:1680;
    const w=Math.max(1,Math.min(limit,Math.round(field.clientWidth*Math.min(2,Math.max(1.45,devicePixelRatio)))));
    canvas.width=w;canvas.height=Math.round(w*3.15/4.4);
    gl.viewport(0,0,canvas.width,canvas.height);last=0;request();
  }
  if(!setup())return;
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();field.classList.remove('live')});
  canvas.addEventListener('webglcontextrestored',()=>{if(setup())resize()});
  new ResizeObserver(resize).observe(field);
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;art.classList.toggle('rest',!visible);request()}).observe(field);
  document.addEventListener('visibilitychange',request);
  reduced.addEventListener('change',()=>{if(reduced.matches)field.classList.remove('live');request()});
})();