// A miniature desktop made of separate moving parts. Everything works offline.
(() => {
  const {waves,reduced}=window.rippleUI;
  const el=document.querySelector('.art');
  if(!el)return;
  const ink='currentColor',cream='#fff8de',shell='#f5e9c9',sand='#cfb993',hot='var(--punch)',sun='var(--sun)',glass='var(--mint)';
  const repeat=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('');
  function keybed(){
    let keys='';
    const rows=[
      [1,...Array(11).fill(1),2],
      [1.5,...Array(11).fill(1),1.5],
      [1.9,...Array(10).fill(1),2.1],
      [2.4,...Array(9).fill(1),2.6],
      [1.3,1.3,1.3,6.2,1.3,1.3,1.3]
    ];
    rows.forEach((row,j)=>{
      let x=10;
      row.forEach((u,i)=>{
        const w=u*24-3.2,y=9+j*18;
        const color=(!i&&!j)||(i===11&&j===2)?hot:u>5?sun:u>1?'#dac9a8':cream;
        keys+=`<g transform="translate(${x} ${y})">
          <rect x="1" y="4" width="${w}" height="13.6" rx="3" fill="${ink}"/>
          <g class="cap" style="--press:${((17*i+j*3)%31)*.085}s">
            <rect width="${w}" height="13.8" rx="3" fill="${color}"/>
            <path d="M3.5 4H${u>1?10:7}" stroke-width="1.4" opacity=".65"/>
          </g></g>`;
        x+=24*u;
      });
    });
    return keys;
  }
  function star(x,y,size,fill,tilt=0){
    return `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${size/60})">
      <path class="glint" fill="${fill}" stroke-width="3.4" d="M0 -34C4 -10 6 -5 27 0C7 4 5 8 0 34C-5 8 -7 4 -27 0C-7 -5 -4 -10 0 -34Z"/></g>`;
  }
  const screen='M53 42Q178 31 309 42Q328 44 330 65Q338 126 329 209Q327 227 306 229Q174 241 55 229Q37 227 34 208Q25 135 34 65Q36 46 53 42Z';
  const wire='M560 340C653 347 684 429 639 451C583 478 596 384 665 425C735 466 673 534 561 506';
  const deck=`
   <svg class="station" viewBox="0 0 720 610" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="4.6" aria-hidden="true">
     <defs>
       <pattern id="stipple" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(27)"><circle cx="2" cy="2" r="1.13" fill="${ink}" stroke="none"/></pattern>
       <pattern id="screen-lines" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 1H5" stroke-width="1" opacity=".18"/></pattern>
       <pattern id="hatch" width="6" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 0v5" stroke-width="2.3"/></pattern>
       <clipPath id="glass"><path d="${screen}"/></clipPath>
     </defs>
     <!-- Feet, tabletop and coiled mouse cable -->
     <path d="M38 512Q5 524 58 537L337 591Q367 599 406 588L650 511Q690 496 636 482L362 431Z" fill="url(#stipple)" stroke="none" opacity=".75"/>
     <path d="M138 427L290 385L589 390L639 416L473 493L84 473Z" fill="${ink}" stroke="none"/>
     <path d="M128 395V424Q128 435 145 438L463 471L572 416L572 368Z" fill="${sand}"/>
     <path d="M140 437L140 424L459 454V470Z" fill="url(#hatch)" stroke-width="2"/>
     <path d="${wire}" stroke-width="12"/>
     <path d="${wire}" stroke-width="4" stroke="${cream}"/>
     <g class="case">
       <!-- Sloping lid and vented side -->
       <path d="M138 99L243 48Q255 42 275 44L571 72Q603 75 603 109V358Q604 391 585 402L470 458L412 368L153 207Z" fill="${shell}"/>
       <path d="M467 135L583 79Q603 87 603 113L603 363Q603 393 584 403L470 458Z" fill="${sand}" stroke="none"/>
       <path d="M467 143L588 84Q601 88 601 111V366Q601 395 584 401L470 456Z" fill="url(#stipple)" stroke="none" opacity=".68"/>
       <path d="M465 131L580 75M603 109V359Q603 393 584 403L470 458"/>
       <path d="M161 101L249 58Q256 54 272 55L548 81" stroke="#fffdf1" stroke-width="6"/>
       <path d="M442 128L552 73M534 118L532 426" stroke-width="2.3"/>
       <path d="M509 140L508 434" stroke-width="2.6"/>
       <path d="M488 427L602 371" stroke-width="2"/>
       <g transform="matrix(1 -.49 0 1 487 132)">
         ${repeat(8,i=>`<rect x="${57+i*6.8}" y="26" width="3" height="73" rx="1.5" fill="${ink}" stroke-width="1"/>`)}
         ${repeat(4,i=>`<path d="M60 ${242+i*8}H100" stroke-width="4"/>`)}
         <circle cx="33" cy="28" r="3" fill="${ink}" stroke="none"/>
         <circle cx="33" cy="270" r="3" fill="${ink}" stroke="none"/>
         <path d="M27 95V45M39 177V64" stroke-width="1.9"/>
       </g>
       <g transform="matrix(1 .097 0 1 124 96)">
         <!-- The outer case and recessed bezel -->
         <rect x="0" y="0" width="363" height="327" rx="31" fill="${cream}"/>
         <rect x="8" y="9" width="347" height="311" rx="24" fill="${shell}" stroke="none"/>
         <path d="M14 271V36Q14 12 35 12H327" stroke="#fffef2" stroke-width="7"/>
         <path d="M3 302Q11 316 37 316H312Q351 316 352 286L353 20Q362 31 361 51V292Q361 325 332 325H33Q9 323 3 302" fill="${sand}" stroke="none"/>
         <path d="M3 304Q10 316 37 316H312Q351 316 352 285L353 30L361 49V295Q361 325 331 325H33Q9 324 3 304" fill="url(#stipple)" stroke="none"/>
         <rect x="17" y="19" width="329" height="233" rx="35" fill="${sand}" stroke-width="3"/>
         <path d="M20 70Q20 23 58 23H299Q342 23 343 65V210Q344 248 309 249H56Q20 249 20 212Z" fill="url(#stipple)" stroke="none"/>
         <path d="M26 227L53 197H313L337 231Q333 249 304 249H55Q32 249 26 227Z" fill="#fffbef" stroke="none"/>
         <path d="${screen}" fill="${glass}" stroke-width="6.5"/>
         <g clip-path="url(#glass)" stroke="none">
           <path d="${screen}" fill="none" stroke="#143f32" stroke-width="21" opacity=".38"/>
           <path d="M-9 190L104 22H149L1 254H-15M32 242L168 23H181L44 242M264 269L349 129V154L282 269" fill="#fff9cf" opacity=".28"/>
           <path d="M66 54Q116 47 182 49M48 90Q49 61 59 58" stroke="#fffcec" stroke-width="5"/>
           <g class="face">
             <g class="eyes" fill="${ink}">
               <rect x="110" y="92" width="26" height="61" rx="13"/>
               <rect x="219" y="92" width="26" height="61" rx="13"/>
               <path d="M119 103v10M228 103v10" stroke="#fffee9" stroke-width="6"/>
             </g>
             <ellipse cx="94" cy="162" rx="19" ry="9" fill="#ff8966"/>
             <ellipse cx="262" cy="162" rx="19" ry="9" fill="#ff8966"/>
             <path class="grin" d="M139 162C150 197 204 197 216 162" stroke="${ink}" stroke-width="10"/>
           </g>
           <g class="response" fill="${ink}"></g>
           <rect x="22" y="33" width="321" height="219" fill="url(#screen-lines)"/>
           <rect class="scan" x="22" y="40" width="322" height="8" opacity=".16" fill="#fff"/>
         </g>
         <path d="${screen}" stroke-width="5.4"/>
         <!-- Power LED, ink logo and tape slot -->
         <g transform="translate(46 284) rotate(-18)" stroke-width="3.7"><ellipse cy="-5" rx="16" ry="8"/><path d="M-16 -5V2C-16 13 16 13 16 2V-5M-16 2V8C-16 19 16 19 16 8V2"/><ellipse cy="-5" rx="6.7" ry="3.1" fill="${ink}" stroke="none"/></g>
         <text x="70" y="295" font-size="29" font-family="Rubik,sans-serif" letter-spacing="-1.4" fill="${ink}" stroke="none" font-weight="700">ripple</text>
         <rect x="199" y="274" width="133" height="17" rx="6" fill="${sand}" stroke-width="2.6"/>
         <rect x="204" y="276" width="125" height="9" rx="3" fill="${ink}" stroke="none"/>
         <rect x="309" y="298" width="21" height="7" rx="3" fill="${hot}" stroke-width="2.4"/>
         <circle cx="187" cy="282" r="5" stroke-width="2.5" class="led" fill="${glass}"/>
       </g>
     </g>

     <!-- A pitched, five-row keyboard -->
     <path d="M36 522L401 557L486 498V511Q486 517 479 521L411 573Q404 579 394 578L47 545Q36 544 36 535Z" fill="${ink}" stroke-width="6"/>
     <path d="M32 517L401 552L480 494V508L402 568L33 534Z" fill="${sand}"/>
     <path d="M401 553V567L480 508V497Z" fill="url(#hatch)" stroke-width="2.6"/>
     <g transform="matrix(1 .097 -.84 .67 121 442)">
       <rect width="361" height="111" rx="10" fill="${cream}" stroke-width="5.5"/>
       <g stroke-width="2.6">${keybed()}</g>
     </g>
     <g transform="translate(554 522) rotate(-21)" stroke-width="4">
       <ellipse cx="3" cy="20" rx="60" ry="25" fill="${ink}"/>
       <path d="M-54 19Q-57 -12 -30 -28Q-4 -43 36 -23Q57 -13 54 9Q53 31 11 37Q-51 41 -54 19Z" fill="${sand}"/>
       <path d="M-53 10Q-53 -26 -11 -34Q29 -40 49 -10Q56 18 3 25Q-50 33 -53 10Z" fill="${cream}" stroke-width="3"/>
       <path d="M-17 -32Q4 -28 13 -16Q28 1 26 19M12 -17L38 -22" stroke-width="3"/>
       <path d="M-43 5Q-43 -25 -7 -28" stroke="white" stroke-width="5"/>
     </g>
     <g class="flourishes">
       ${star(59,242,57,sun,7)}${star(32,196,22,ink,-6)}${star(654,185,47,hot,12)}${star(681,142,23,ink)}
       <path d="M600 48l16 -31M621 61l33 -18M635 81l23 1" stroke-width="7"/>
       <path d="M93 377q-34 -24 -42 -28M98 404l-36 1M101 425l-19 12" stroke-width="5.5" stroke="${hot}"/>
     </g>
     <!-- Oversize die-cut pointer, lifted from the screen -->
     <g class="mouse-art">
       <g class="click-strokes" stroke-width="6">
         <path d="M408 309l-30 -9M418 289l-15 -26M439 289l7 -19"/>
       </g>
       <g transform="translate(427 310) rotate(-11)" stroke-width="6">
         <path id="cut" d="M0 11Q-3 -7 14 2L156 84Q173 94 155 99L104 109L137 165Q142 172 134 177L103 194Q96 198 91 191L60 135L23 174Q13 185 12 167Z" fill="${ink}" transform="translate(6 9)"/>
         <use href="#cut" transform="translate(-6 -9)" stroke="#fffaec" stroke-width="21"/>
         <path d="M0 11Q-3 -7 14 2L156 84Q173 94 155 99L104 109L137 165Q142 172 134 177L103 194Q96 198 91 191L60 135L23 174Q13 185 12 167Z" fill="${hot}"/>
         <path d="M23 157L58 116L99 191L92 188L60 134L21 173M88 110L153 85L161 93L104 109L113 126Z" fill="url(#stipple)" stroke="none"/>
         <path d="M18 77L14 21L76 56M88 63l10 6" stroke="#ffcf96" stroke-width="5"/>
       </g>
     </g>
   </svg>`;
  el.innerHTML=`<button type="button" class="orb" aria-label="Tap the computer to try another voice command" title="Try a new command">${deck}</button>
    <button type="button" class="say" aria-label="Cycle through example commands">${waves}<span class="phrase" aria-live="polite">Open Notepad</span></button>`;
  const pc=el.querySelector('.orb'),say=el.querySelector('.say'),phrase=el.querySelector('.phrase'),response=el.querySelector('.response');
  const items=[
    ['Open Notepad','Notepad','New note'],
    ['Type hello!','Notepad','Hello!'],
    ['Scroll down','Reading list','↓  3 pages'],
    ['YouTube kholo','Browser','YouTube'],
    ['Point to Search','Explorer','Search ↖'],
    ['Open Calculator','Calculator','7 × 6 = 42']
  ];
  let n=0,timeout;
  function cycle(){
    n=(n+1)%items.length;
    const [cmd,title,result]=items[n];
    phrase.textContent=cmd;
    response.innerHTML=`<rect x="68" y="70" width="231" height="140" rx="9"/><rect x="61" y="63" width="231" height="140" rx="9" fill="${cream}" stroke="${ink}" stroke-width="4"/>
      <path d="M61 102H292" stroke="${ink}" stroke-width="3"/>
      <circle cx="79" cy="83" r="6" fill="${hot}"/>
      <text text-anchor="middle" x="177" y="90" font-size="20" font-weight="700">${title}</text>
      <text text-anchor="middle" x="177" y="164" font-size="31" font-weight="700">${result}</text>`;
    clearTimeout(timeout);
    el.classList.add('performing');
    timeout=setTimeout(()=>el.classList.remove('performing'),1900);
    if(reduced.matches)return;
    const punch=(s,frames,ms)=>el.querySelector(s).animate(frames,{duration:ms,easing:'cubic-bezier(.2,.8,.25,1)'});
    punch('.station',[{scale:1},{scale:.955,rotate:'-2deg'},{scale:1.025},{scale:1,rotate:'0deg'}],550);
    punch('.say',[{scale:.94},{scale:1.1},{scale:1}],450);
    punch('.response',[{scale:.6},{scale:1.09},{scale:1}],420);
    punch('.click-strokes',[{scale:.1},{scale:1.9},{scale:1}],490);
  }
  pc.onclick=cycle;say.onclick=()=>pc.click();
  function follow(e){
    if(reduced.matches||e.pointerType==='touch')return;
    const r=pc.getBoundingClientRect();
    el.style.setProperty('--mx',Math.tanh((e.clientX-r.left-r.width*.425)/230));
    el.style.setProperty('--my',Math.tanh((e.clientY-r.top-r.height*.42)/210));
  }
  const stage=el.closest('.hero');
  stage.addEventListener('pointermove',follow,{passive:true});
  stage.addEventListener('pointerleave',()=>{el.style.setProperty('--mx',0);el.style.setProperty('--my',0)});
  new IntersectionObserver(([entry])=>el.classList.toggle('sleeping',!entry.isIntersecting)).observe(stage);
})();
