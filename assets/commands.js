(() => {
  const {icon}=window.rippleUI;
  const data=[
    ['Typing','Open Notepad and type Make waves.','Opens a blank note and asks you to approve the text.','note'],
    ['Apps','Open Calculator','Opens Calculator for the maths you could totally do in your head.','calculator'],
    ['Pointer','Point to Search','Locates the search field without clicking it.','point'],
    ['Pointer','Scroll down','Moves down the scrollable area in the active window.','scroll'],
    ['Hinglish','YouTube kholo','Opens YouTube in your default browser.'],
    ['Shortcuts','Select all','Selects the contents of the focused area after approval.'],
    ['Typing','Type Meeting at five','Asks before typing where your cursor is.'],
    ['Pointer','Click File','Finds the File button and asks before clicking.'],
    ['Apps','Open downloads','Opens Downloads for that file you saved five seconds ago and already lost.'],
    ['Hinglish','Search mein wave optics likho','Finds Search and asks to type “wave optics” there.'],
    ['Shortcuts','New tab','Already on tab 47? Ripple asks before opening another.'],
    ['Apps','Open Paint','Opens Paint for when the group chat needs a diagram.'],
    ['Hinglish','Google pe Delhi weather search karo','Asks to search Google for the weather in Delhi.'],
    ['Typing','Switch to text mode','Opens the text bar and releases your microphone.'],
    ['Pointer','Scroll up','Moves toward the top of the active window.'],
    ['Shortcuts','Copy','Requests permission to copy your selection.'],
    ['Shortcuts','Paste','Asks before pasting into the active window.'],
    ['Apps','Open YouTube and search for wave optics','Shows video search results in your browser after approval.'],
    ['Hinglish','Neeche karo','Scrolls down in the active window.'],
    ['Typing','Click the text box and type Hello','Targets a single editable field. Check the field before approving.'],
    ['Shortcuts','Press Tab','Asks to move keyboard focus to the next control.'],
    ['Hinglish','Notepad kholo aur likho Namaste','Opens Notepad and asks to enter “Namaste”.'],
    ['Apps','Open settings','Opens Windows Settings.'],
    ['Apps','Open Documents','Shows your Documents folder in File Explorer.'],
    ['Apps','Open Maps','Opens Google Maps in your default browser.'],
    ['Shortcuts','Undo','Requests the active app’s undo shortcut.'],
    ['Shortcuts','Next tab','Asks to switch to the next browser tab.'],
    ['Shortcuts','Zoom in','Requests a closer view in apps that support the shortcut.'],
    ['Shortcuts','Address bar','Asks to focus your browser’s address bar.'],
    ['Apps','Play Paper City by River on Spotify','Searches your Spotify app, clicks Play for the exact song and checks playback.'],
    ['Apps','Search Spotify for Blue Moon','Types the title into Spotify and leaves the results open.'],
    ['Hinglish','Spotify par Paper City chalao','Searches Spotify and plays the matching song after you approve.'],
    ['Pointer','Stop','Cancels an active job. Completed actions stay in place.']
  ];
  const $=s=>document.querySelector(s);
  const tags={All:'sparkle',Apps:'win',Pointer:'cursor',Typing:'type',Shortcuts:'copy',Hinglish:'mic'};
  const param=new URLSearchParams(location.search).get('filter');
  let current=Object.hasOwn(tags,param)?param:'All';
  const search=$('#search'),grid=$('.command-grid');
  search.value=new URLSearchParams(location.search).get('q')||'';
  $('#shuffle').onclick=()=>{
    const choices=data.filter(([group,phrase])=>phrase!==search.value&&(current==='All'||group===current));
    if(!choices.length)return;
    search.value=choices[Math.floor(Math.random()*choices.length)][1];
    paint();
    grid.scrollIntoView({block:'center'});
  };
  let timer;
  async function copyPhrase(text,button){
    try {
      if(!navigator.clipboard)throw Error();
      await navigator.clipboard.writeText(text);
    } catch {
      const a=document.createElement('textarea');
      a.value=text;a.style.position='fixed';a.style.opacity=0;
      document.body.append(a);a.select();
      const success=document.execCommand('copy');a.remove();button.focus();
      if(!success){window.prompt('Copy this command',text);return;}
    }
    button.innerHTML=icon('check');
    setTimeout(()=>button.innerHTML=icon('copy'),1350);
    const toast=$('.toast');toast.textContent='Copied. All yours.';toast.classList.add('show');
    clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('show'),1500);
  }
  for(const name of Object.keys(tags)){
    const button=document.createElement('button');button.type='button';button.textContent=name;
    button.onclick=()=>{current=name;paint()};
    $('.filters').append(button);
  }
  function paint(){
    const query=search.value.trim().toLowerCase();
    const filtered=data.filter(row=>(current==='All'||row[0]===current)&&row.slice(0,3).join(' ').toLowerCase().includes(query));
    [...$('.filters').children].forEach(b=>b.setAttribute('aria-pressed',b.textContent===current));
    $('.no-results').hidden=!!filtered.length;
    $('.count').textContent=filtered.length+' command'+(filtered.length===1?'':'s')+(current==='Hinglish'?' · For voice, set up local Whisper first.':'');
    grid.replaceChildren();
    filtered.forEach(([group,phrase,desc,demo],i)=>{
      const card=document.createElement('article');card.className='command';
      card.style.setProperty('--i',Math.min(i,8));card.dataset.group=group;
      card.innerHTML=`<div><span class="tag">${icon(tags[group])} ${group}</span><button type="button" aria-label="Copy command" title="Copy command">${icon('copy')}</button></div>
        <h3></h3><p></p>${demo?'<a class="text-link" href="playground.html?demo='+demo+'">Try it '+icon('up')+'</a>':''}`;
      const app=/Spotify|YouTube|Google|Calculator|Notepad/i.exec(phrase);
      if(app)card.querySelector('.tag svg').outerHTML='<span data-logo="'+app[0]+'"></span>';
      card.querySelector('h3').textContent=phrase;card.querySelector('p').textContent=desc;
      const button=card.querySelector('button');
      button.setAttribute('aria-label','Copy '+phrase);
      button.onclick=()=>copyPhrase(phrase,button);
      grid.append(card);
    });
    window.rippleUI.fillLogos?.(grid);
  }
  $('.no-results button').onclick=()=>{search.value='';current='All';paint();search.focus()};
  document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.target.matches('input,textarea,select')){e.preventDefault();search.focus()}});
  const formats={
    note:['Note text','Make waves.','Open Notepad and type ','Notepad kholo aur likho '],
    search:['Search terms','Delhi weather','Search Google for ','Google pe '],
    video:['Video topic','wave optics','Search YouTube for ','YouTube pe '],
    type:['Text to insert','Send the playlist','Type ','Likho ']
  };
  const detail=$('#detail');
  function build(){
    const kind=$('#verb').value;
    const [label,example,english,mixed]=formats[kind];
    const hinglish=$('#language').value==='Hinglish';
    const query=kind==='search'||kind==='video';
    detail.placeholder=example;
    $('#detail-label').textContent=label;
    $('#built').textContent=(hinglish?mixed:english)+(detail.value.trim()||example)+(hinglish&&query?' search karo':'');
    $('#builder-help').textContent=(query?'Check the search before it opens in your browser.':'Check the target and text before you approve.')+(hinglish?' For speech, enable local Whisper.':'');
  }
  $('#verb').onchange=()=>{detail.value='';build()};
  $('#language').onchange=build;detail.oninput=build;
  $('#copy-built').onclick=()=>copyPhrase($('#built').textContent,$('#copy-built'));
  build();
  search.addEventListener('input',paint);
  paint();
})();
