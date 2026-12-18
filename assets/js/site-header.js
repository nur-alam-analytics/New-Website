/* Shared, accessible navigation controller. */
(()=> {
 const init=()=>{
  const header=document.querySelector('header.site-header');
  if(!header)return;
  const nav=header.querySelector('#site-navigation');
  const button=header.querySelector('button.menu-toggle');
  if(!nav||!button)return;
  const close=(restore=false)=>{
   nav.classList.remove('open');
   button.classList.remove('is-open');
   button.setAttribute('aria-expanded','false');
   button.setAttribute('aria-label','Open navigation');
   if(restore)button.focus();
  };
  const open=()=>{
   nav.classList.add('open');
   button.classList.add('is-open');
   button.setAttribute('aria-expanded','true');
   button.setAttribute('aria-label','Close navigation');
  };
  if(button.dataset.headerController!=='ready'){
   button.dataset.headerController='ready';
   button.addEventListener('click',()=>nav.classList.contains('open')?close():open());
   nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>close()));
   document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav.classList.contains('open'))close(true)});
   document.addEventListener('pointerdown',event=>{if(nav.classList.contains('open')&&!header.contains(event.target))close()});
   window.addEventListener('resize',()=>{if(window.matchMedia('(min-width: 1051px)').matches)close()});
  }
  const clean=path=>{let p=path.replace(/index\.html$/,'').replace(/\/$/,'');return p};
  const current=clean(location.pathname);
  nav.querySelectorAll('a').forEach(link=>{
   try{
    const target=clean(new URL(link.href,location.href).pathname);
    const active=target===current||(current.startsWith('/case-studies/')&&target==='/case-studies');
    if(active)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
   }catch(_){}
  });
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
 
 // Load the shared AI assistant on every page that uses the site header.
 const installAssistant=()=>{
  if(document.querySelector('script[data-nuralam-chatbot],script[src*="/assets/js/chatbot.js"]'))return;
  if(!document.querySelector('link[data-nuralam-chatbot-style]')){
   const style=document.createElement('link');
   style.rel='stylesheet';style.href='/assets/css/chatbot.css?v=20261218-restore1';
   style.dataset.nuralamChatbotStyle='true';document.head.appendChild(style);
  }
  const script=document.createElement('script');
  script.src='/assets/js/chatbot.js?v=20261218-restore1';
  script.dataset.nuralamChatbot='true';script.async=true;document.body.appendChild(script);
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',installAssistant,{once:true});else installAssistant();
})();
