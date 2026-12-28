(() => {
  const sections=[...document.querySelectorAll('.questions section')];
  const links=[...document.querySelectorAll('.sidebar a')];
  function openTopic(){
    const target=document.getElementById(location.hash.slice(1));
    if(target?.matches('details'))target.open=true;
    else if(target?.matches('.questions section'))target.querySelector('details').open=true;
  }
  function mark(){
    let index=0;
    sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.38)index=i});
    links.forEach((link,i)=>link.classList.toggle('selected',index===i));
  }
  window.addEventListener('hashchange',openTopic);
  links.forEach((link,i)=>link.addEventListener('click',()=>sections[i].querySelector('details').open=true));
  document.addEventListener('scroll',mark,{passive:true});openTopic();mark();
})();