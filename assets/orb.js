// Ripple's live, soft-shell character. The shader uses a radial height field and
// surface normals so the material and studio lights follow the animated silhouette.
(() => {
  const frag = `precision highp float;
  varying vec2 uv;
  uniform float t,press,blink,mood;
  uniform vec2 look;
  const float PI = 3.1415926;
  mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
  float sat(float x){return clamp(x,0.,1.);}
  float bell(float x){return exp(-x*x);}
  float capsule(vec2 p,vec2 a,vec2 b,float r){
    vec2 v=b-a, q=p-a;
    return length(q-v*sat(dot(q,v)/dot(v,v)))-r;
  }
  float outline(float a){
    return .846+(.060+.013*cos(t*1.53)+press*.026)*cos(7.*a-1.26+.39*sin(t*.94))
           +.019*sin(a*3.+t*1.44)+.013*cos(4.*a+t*.91)+.013*sin(a*2.+t);
  }
  float heightAt(vec2 p){
    float a=atan(p.y,p.x),r=length(p);
    float h=mix(.89,outline(a),smoothstep(.12,.84,r));
    return sqrt(max(0.,1.-(r*r)/(h*h)))*.81;
  }
  vec3 gloss(vec3 n, vec2 p, float z){
    vec3 refl=reflect(vec3(0.,0.,-1.),n);
    vec2 q=turn(.16)*p;
    float a=atan(p.y,p.x);
    float side=1.-n.z;
    float l=dot(n, normalize(vec3(-.48,-.69,.56)));
    vec3 color=mix(vec3(.25,.088,.855),vec3(.657,.495,1.),sat(.62+l*.52+p.y*.23));
    color+=vec3(.16,.07,.07)*bell((p.x-.34)*2.)*bell((p.y+.51)*3.2);
    color=mix(color,vec3(.185,.11,.815),sat(.82*side+.26*max(n.y,0.)));
    float wobble=t*.63;
    vec2 lens=p*.98+n.xy*.24;
    float band=lens.y+.18*cos(lens.x*3.2+wobble)+.11*sin(lens.y*2.4-wobble);
    color+=vec3(.18,.07,.048)*bell((band-.31)*3.)*bell(1.51*p.x);
    color+=vec3(.15,.215,.10)*bell(length(lens-vec2(-.52,-.49))*2.6);
    color+=vec3(.056,.16,.19)*bell((p.x+.62)*4.)*bell((p.y-.36)*4.);
    color+=vec3(.24,.089,.14)*bell((band+.113)*6.6)*smoothstep(.35,.85,p.x);
    float rim=pow(side,1.8);
    color=mix(color,vec3(.37,.128,.96),.41*rim);
    color+=vec3(.27,.37,.33)*bell((n.z-.22)*7.)*(.72+.28*cos(5.*a+t));
    color+=vec3(.24,.35,.34)*bell((n.z-.48)*5.)*sat(.73*n.y-.4*n.x);
    color+=vec3(.35,.37,.32)*pow(1.-n.z,3.7);
    color+=vec3(.5,.46,.46)*pow(sat(l),18.);
    color+=vec3(.70,.77,.78)*pow(sat(dot(n,normalize(vec3(-.51,-.66,.55)))),92.);
    color+=vec3(.43,.38,.44)*pow(sat(dot(n,normalize(vec3(.63,-.62,.51)))),28.);
    color+=vec3(.50,.42,.49)*pow(sat(dot(n,normalize(vec3(.82,.08,.51)))),26.);
    color+=vec3(.42,.34,.50)*pow(sat(dot(n,normalize(vec3(-.75,.28,.58)))),30.);
    color+=vec3(.27,.46,.42)*pow(sat(dot(n,normalize(vec3(.24,.78,.57)))),40.);
    vec2 s=turn(.52)*refl.xy;
    float window=bell((s.y+.899)*16.)*bell((s.x-.12)*3.4)*smoothstep(-.52,.08,refl.z);
    color+=vec3(.36,.42,.44)*window;
    vec2 other=turn(-.8)*refl.xy;
    color+=vec3(.45,.49,.52)*bell((other.x+.884)*18.)*bell((other.y-.026)*6.2)*smoothstep(-.84,-.24,refl.z);
    float angle=atan(p.y,p.x);
    float sweep=.54+.46*sin(3.*angle+t*.76);
    float path=length(p)+.062*sin(angle*4.+t*.74)+.045*cos(angle*5.-t);
    vec3 sheen=mix(vec3(.59,.41,1.),vec3(.21,1.,1.),sweep);
    color=pow(max(color,vec3(.001)),vec3(1.37,1.38,1.08));
    color=mix(color,color.bgr*.23+vec3(.07,.66,1.)*.87,.77*bell((band-.18)*5.)*smoothstep(.25,.72,abs(p.x)));
    color+=sheen*(.13*bell((path-.643)*29.)+.24*bell((path-.715)*42.)+.33*bell((path-.768)*77.))*smoothstep(.02,.75,sweep);
    color+=vec3(.16,.67,1.)*pow(sat(1.-n.z),1.42);
    color+=vec3(.19,.14,.34)*bell((n.z-.35)*19.);
    return color;
  }
  void main(){
    vec2 p=uv;
    p.y*=-1.;
    p=turn(.10+.052*sin(t*1.25)+look.x*.086)*p;
    p*=vec2(1.-.072*press+.012*sin(t*1.78),1.+.15*press-.013*sin(t*1.78));
    float d=length(p)-outline(atan(p.y,p.x));
    if(d>.004){gl_FragColor=vec4(0.);return;}
    float z=heightAt(p);
    vec2 q=vec2(.0035,0.);
    vec3 n=normalize(vec3(heightAt(p-q)-heightAt(p+q),heightAt(p-q.yx)-heightAt(p+q.yx),.007));
    vec3 c=gloss(n,p,z);
    vec2 face=p-vec2(-.045,-.015)-look*vec2(.175,.128);
    face.y+=.075*face.x*face.x;
    vec2 e=vec2(abs(face.x)-.191,face.y+.068);
    float eye=capsule(e,vec2(0.,-.063*blink),vec2(0.,.063*blink),.056);
    eye+=.043*(1.-blink);
    float smile=abs(length(face-vec2(0.,.056))-.14)-.018;
    smile=max(smile,.117-face.y);
    smile=min(smile,length(vec2(abs(face.x)-.126,face.y-.117))-.018);
    float obj=min(smile,eye);
    if (mood>.02){
      vec2 b=vec2(abs(face.x),face.y);
      float i=floor(b.x/.128+.5);
      b.x-=i*.128;
      float h=.047+(.19-i*.064)*(.55+.45*sin(14.*t+i*3.));
      float bar=capsule(b,vec2(0.,-h),vec2(0.,h),.04);
      if(i>2.)bar=1.;
      obj=mix(obj,bar,mood);
    }
    c=mix(c,vec3(.99,.394,.736),.39*bell(length((e-vec2(.104,.197))*vec2(.89,1.4))*10.)*(1.-mood));
    c*=1.-.22*bell((obj+.014)*39.);
    c+=.22*bell((obj-.004)*95.)*smoothstep(.026,.085,e.y);
    vec3 eyes=vec3(.049,.022,.103)+vec3(.082,.07,.092)*bell((obj+.014)*53.)*smoothstep(-.1,.02,-e.y);
    eyes+=vec3(.83,.83,.92)*bell(length((e-vec2(-.009,-.068))*vec2(1.,.84))*65.)*blink*(1.-mood);
    c=mix(c,eyes,1.-smoothstep(-.003,.003,obj));
    gl_FragColor=vec4(c,1.-smoothstep(-.004,.002,d));
  }`;
  const vert = 'attribute vec2 pt; varying vec2 uv; void main(){uv=pt;gl_Position=vec4(pt,0.,1.);}';
  function init(box) {
    const canvas=box.querySelector('canvas');
    const gl=canvas.getContext('webgl',{alpha:true,premultipliedAlpha:false,antialias:false});
    if(!gl) return;
    const uniforms={};
    function compile(){
      const prog=gl.createProgram();
      for(const [kind,text] of [[gl.VERTEX_SHADER,vert],[gl.FRAGMENT_SHADER,frag]]) {
        const sh=gl.createShader(kind);
        gl.shaderSource(sh,text); gl.compileShader(sh);
        if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS)){console.warn(gl.getShaderInfoLog(sh));return false;}
        gl.attachShader(prog,sh);
      }
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog,gl.LINK_STATUS))return false;
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
      const pt=gl.getAttribLocation(prog,'pt'); gl.enableVertexAttribArray(pt);
      gl.vertexAttribPointer(pt,2,gl.FLOAT,false,0,0);
      for(const key of ['t','blink','look','press','mood'])uniforms[key]=gl.getUniformLocation(prog,key);
      return true;
    }
    if(!compile())return;
    const reduce=matchMedia('(prefers-reduced-motion: reduce)');
    let x=0,y=0,tx=-.18,ty=0,active=false,mood=0,tap=-4000,prev=0,raf=0;
    function resize(){
      const width=Math.round(Math.min(1024,box.clientWidth*Math.min(devicePixelRatio*1.4,2)));
      canvas.width=canvas.height=width;
      gl.viewport(0,0,width,width); draw(performance.now(),true);
    }
    function draw(now,once=false){
      if(gl.isContextLost())return;
      if(!once)raf=0;
      const still=reduce.matches,dt=now-tap,t=still?.5:now*.001;
      if(now-prev>23||once){
        prev=now;
        const blink=still?1:1-Math.exp(-Math.pow(((t+.17)%4.71-3.98)*14,2));
        x+=(tx-x)*.12; y+=(ty-y)*.12;
        mood+=((dt<1600?1:0)-mood)*.28;
        gl.uniform1f(uniforms.t,t); gl.uniform1f(uniforms.blink,blink);
        gl.uniform2f(uniforms.look,still?0:x,still?0:y);
        gl.uniform1f(uniforms.press,still?0:Math.exp(-dt/240)*Math.sin(dt*.026));
        gl.uniform1f(uniforms.mood,still?+(dt<1600):mood);
        gl.drawArrays(gl.TRIANGLES,0,3);
        box.classList.add('rendered');
      }
      if(active&&!still&&!raf&&!document.hidden)raf=requestAnimationFrame(draw);
    }
    window.addEventListener('pointermove',e=>{
      if(!active||reduce.matches)return;
      const r=box.getBoundingClientRect();
      tx=Math.tanh((e.clientX-r.left-r.width/2)/365);
      ty=Math.tanh((e.clientY-r.top-r.height/2)/310);
    },{passive:true});
    box.addEventListener('click',()=>{
      tap=performance.now();draw(tap,true);
      if(reduce.matches)setTimeout(()=>draw(performance.now(),true),1650);
    });
    new ResizeObserver(resize).observe(box);
    new IntersectionObserver(([entry])=>{active=entry.isIntersecting;if(active)draw(performance.now(),true)}).observe(box);
    document.addEventListener('visibilitychange',()=>draw(performance.now(),true));
    reduce.addEventListener('change',()=>draw(performance.now(),true));
    canvas.addEventListener('webglcontextlost',e=>{
      e.preventDefault();
      cancelAnimationFrame(raf);raf=0;
      box.classList.remove('rendered');
    });
    canvas.addEventListener('webglcontextrestored',()=>{if(compile())resize()});
  }
  document.querySelectorAll('.orb').forEach(init);
})();
