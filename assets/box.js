// A boxed edition with six sample commands. The actual release lives in release.js.
(() => {
  const {waves,reduced}=window.rippleUI;
  const el=document.querySelector('.art');
  const ink='currentColor',cream='#fff9e7',hot='var(--punch)',mint='var(--mint)',sun='var(--sun)';
  const pack=`<svg class="station package" viewBox="0 0 720 610" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="5" aria-hidden="true">
    <defs>
      <pattern id="dots" width="5.3" height="5.3" patternUnits="userSpaceOnUse" patternTransform="rotate(27)"><circle cx="2" cy="2" r="1.25" fill="${ink}" stroke="none"/></pattern>
      <clipPath id="lid"><rect x="0" y="0" width="349" height="420"/></clipPath>
      <path id="spark" d="M0 -32C3 -9 8 -5 26 0C8 3 5 10 0 32C-5 9 -8 4 -26 0C-7 -5 -4 -10 0 -32Z"/>
    </defs>
    <path fill="url(#dots)" stroke="none" d="M42 491L388 421L689 480L612 567L332 597L83 528Z"/>
    <path fill="currentColor" d="M126 494L383 427L642 489L512 542L403 569Z"/>
    <g class="carton">
      <path d="M120 545L469 505L567 548L217 587Z" fill="${ink}"/>
      <path d="M149 549L469 511L556 548L219 581Z" fill="${cream}"/>
      <path d="M149 549L469 511L556 548L219 581Z" fill="url(#dots)" stroke="none"/>
      <path d="M469 85L567 130V548L469 505Z" fill="${sun}"/>
      <path d="M474 93L563 134V545L474 503Z" fill="url(#dots)" stroke="none"/>
      <path d="M474 93L550 128V541L474 502Z" fill="${sun}" stroke="none"/>
      <path d="M491 112L536 133M488 119L536 142" stroke-width="2.5"/>
      <g transform="matrix(1 -.115 0 1 120 125)">
        <rect width="349" height="420" fill="${hot}"/>
        <g clip-path="url(#lid)">
          <path d="M2 0H347V420H2Z" fill="url(#dots)" opacity=".14" stroke="none"/>
          <path d="M-36 362V300Q-36 183 87 183H166Q306 183 306 43" stroke="${ink}" stroke-width="99"/>
          <path d="M-36 362V300Q-36 183 87 183H166Q306 183 306 43" stroke="${cream}" stroke-width="89"/>
          <path d="M-36 362V300Q-36 183 87 183H166Q306 183 306 43" stroke="${ink}" stroke-width="56"/>
          <path d="M-36 362V300Q-36 183 87 183H166Q306 183 306 43" stroke="${sun}" stroke-width="49"/>
          <path d="M-36 362V300Q-36 183 87 183H166Q306 183 306 43" stroke="${ink}" stroke-width="8"/>
          <path d="M-4 -6H353V127H-4Z" fill="${cream}"/>
          <text x="23" y="90" font-family="Rubik,sans-serif" font-size="91" font-weight="700" stroke="none" letter-spacing="-7" fill="${ink}">ripple</text>
          <path d="M280 52L318 89M318 52L280 89M299 43V98M270 71H328" stroke="${hot}" stroke-width="10"/>
          <g transform="translate(104 285) rotate(-13)" stroke-width="4" fill="${mint}">
            <circle r="58" fill="${ink}" transform="translate(3 5)"/>
            <circle r="58"/>
            <path d="M-23 7Q0 43 23 7" stroke-width="7"/>
            <path d="M-17 -19V-7M17 -19V-7" stroke-width="10"/>
          </g>
          <path d="M-4 364H354V425H-4Z" fill="${cream}"/>
          <path d="M21 379H47V405H21Z" stroke="none" fill="${ink}"/>
          <path d="M34 378V406M20 392H48" stroke="${cream}" stroke-width="2.2"/>
          <text x="60" y="399" font-family="Rubik,sans-serif" font-size="21" stroke="none" fill="${ink}">Windows</text>
        </g>
      </g>
    </g>
    <g class="flourishes">
      <use href="#spark" transform="translate(615 147) rotate(11)" fill="${mint}"/>
      <use href="#spark" transform="translate(647 90) scale(.52)" fill="${ink}"/>
      <use href="#spark" transform="translate(54 321) rotate(-6)" fill="${sun}"/>
      <path d="M394 55L388 30M415 52L427 17M438 61L468 41" stroke-width="7"/>
      <path d="M78 206L46 191M76 227L31 229M79 246L57 263" stroke-width="6" stroke="${hot}"/>
    </g>
    <g transform="translate(361 238) rotate(13 145 145)">
      <g class="disk">
        <path d="M10 11H269L301 46V306Q301 317 287 317H8Q-4 317 -4 305V28Z" fill="${ink}"/>
        <path d="M11 0H259L294 35V287Q294 300 280 300H13Q0 300 0 287V12Q0 0 11 0Z" fill="${mint}"/>
        <path d="M1 23L12 12V286L0 285" fill="url(#dots)" stroke="none"/>
        <path d="M51 0H244V99Q244 110 233 110H61Q51 110 51 100Z" fill="${ink}"/>
        <rect x="89" y="0" width="145" height="106" rx="6" fill="#d1d1b8" stroke-width="3"/>
        <path d="M91 89L175 3H194L95 104ZM115 104L216 3H222L122 104Z" fill="${cream}" stroke="none"/>
        <rect x="178" y="15" width="33" height="76" rx="3" fill="${ink}"/>
        <rect x="36" y="132" width="223" height="169" rx="8" fill="${cream}" stroke-width="4"/>
        <path d="M37 260H258V298H37Z" fill="${sun}" stroke-width="3"/>
        <rect x="10" y="266" width="13" height="15" rx="2" fill="${ink}"/>
        <rect x="271" y="266" width="13" height="15" rx="2" fill="${ink}"/>
        <text x="147" y="230" fill="${ink}" stroke="none" font-size="16" letter-spacing="1.4" font-family="monospace" font-weight="700" text-anchor="middle" class="disk-name">VOICE</text>
        <text x="147" y="286" fill="${ink}" stroke="none" font-size="20" font-family="Rubik,sans-serif" font-weight="700" text-anchor="middle" class="disk-number">01 / 06</text>
        <g class="disk-icon" transform="translate(117 145) scale(2.45)" stroke-width="2"></g>
      </g>
    </g>
  </svg>`;
  const demos=[['Open Notepad','Voice','mic'],['Type hello!','Typing','type'],['Point to Search','Pointer','cursor'],['Scroll down','Scrolling','down'],['YouTube kholo','Hinglish','sound'],['Open Calculator','Apps','plus']];
  el.innerHTML=`<button type="button" class="orb" aria-label="Change the floppy disk to explore sample commands" title="Next disk">${pack}</button>
    <button type="button" class="say" aria-label="Try another example">${waves}<span class="phrase" aria-live="polite"></span></button>`;
  let n=0;
  const disk=el.querySelector('.disk');
  function show(){
    const [cmd,name,icon]=demos[n];
    el.querySelector('.disk-icon').innerHTML=window.rippleUI.icon(icon).replace('<svg ', '<svg width="24" height="24" ');
    el.querySelector('.disk-name').textContent=name.toUpperCase();
    el.querySelector('.disk-number').textContent='0'+(n+1)+' / 06';
    el.querySelector('.phrase').textContent=cmd;
  }
  const trigger=el.querySelector('.orb');
  trigger.onclick=()=>{
    n=(n+1)%demos.length;show();
    if(!reduced.matches){
      disk.animate([{translate:'0 0'},{translate:'-18px -55px',rotate:'-6deg'},{translate:'0 0'}],{duration:500,easing:'ease-out'});
      el.querySelector('.say').animate([{scale:.94},{scale:1.08},{scale:1}],{duration:400});
    }
  };
  el.querySelector('.say').onclick=()=>trigger.click();
  show();
})();
