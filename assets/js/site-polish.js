/* Shared accessible navigation and restrained page behaviour. */
(()=>{if(document.getElementById('na-unified-navigation'))return;const style=document.createElement('style');style.id='na-unified-navigation';style.textContent="\n/* Nuralam Analytics unified navigation: one dark, editorial header on every route. */\n#na-unified-navigation{\n  --na-nav-bg:#08090d;--na-nav-text:#f7f8fb;--na-nav-muted:#d7dbe4;\n  --na-nav-violet:#b69cff;--na-nav-orange:#ff9a3d;\n}\nheader.site-header,#na-unified-navigation header{\n  position:sticky!important;top:0!important;z-index:100!important;\n  width:100%!important;min-height:78px!important;height:auto!important;\n  background:rgba(8,9,13,.96)!important;background-color:rgba(8,9,13,.96)!important;\n  border-bottom:1px solid rgba(255,255,255,.12)!important;\n  box-shadow:0 8px 28px rgba(0,0,0,.18)!important;\n  backdrop-filter:blur(16px) saturate(125%)!important;\n}\nheader.site-header .nav-shell,header.site-header .wrap.nav{\n  width:min(1200px,calc(100% - 48px))!important;min-height:78px!important;\n  margin-inline:auto!important;display:flex!important;align-items:center!important;\n  justify-content:space-between!important;gap:24px!important;\n}\nheader.site-header .brand{display:inline-flex!important;align-items:center!important;gap:11px!important;flex:0 0 auto!important;text-decoration:none!important}\nheader.site-header .brand-mark{\n  display:grid!important;place-items:center!important;width:36px!important;height:36px!important;\n  border:0!important;border-radius:9px!important;background:linear-gradient(135deg,#8b5cf6,#ff9a3d)!important;\n  color:#fff!important;font:700 20px/1 \"IBM Plex Sans\",Arial,sans-serif!important;letter-spacing:-.07em!important;\n}\nheader.site-header .brand-mark span{color:#fff!important}\nheader.site-header .brand-name,header.site-header .brand-name b{\n  color:#fff!important;-webkit-text-fill-color:#fff!important;\n  font:600 12px/1.2 \"IBM Plex Sans\",Arial,sans-serif!important;letter-spacing:.13em!important;\n}\nheader.site-header .brand-name b{font-weight:400!important;color:#d9dce5!important;-webkit-text-fill-color:#d9dce5!important}\nheader.site-header nav.primary-nav,header.site-header nav.navlinks,header.site-header .navlinks,header.site-header nav.links{\n  position:static!important;display:flex!important;align-items:center!important;justify-content:flex-end!important;\n  flex-direction:row!important;gap:clamp(14px,2vw,27px)!important;margin:0 0 0 auto!important;\n  padding:0!important;max-height:none!important;overflow:visible!important;\n  opacity:1!important;visibility:visible!important;transform:none!important;\n  background:transparent!important;border:0!important;box-shadow:none!important;\n}\nheader.site-header nav.primary-nav>a:not(.nav-cta),header.site-header nav.navlinks>a:not(.nav-cta),\nheader.site-header .navlinks>a:not(.nav-cta),header.site-header nav.links>a:not(.nav-cta){\n  position:relative!important;display:inline-flex!important;align-items:center!important;\n  min-height:42px!important;padding:0!important;border:0!important;background:transparent!important;\n  color:#e4e7ee!important;-webkit-text-fill-color:#e4e7ee!important;\n  font:500 14px/1.4 \"IBM Plex Sans\",Arial,sans-serif!important;letter-spacing:0!important;\n  text-transform:none!important;text-decoration:none!important;white-space:nowrap!important;\n  transition:color .22s ease!important;\n}\nheader.site-header nav.primary-nav>a:not(.nav-cta)::after,header.site-header nav.navlinks>a:not(.nav-cta)::after,\nheader.site-header .navlinks>a:not(.nav-cta)::after,header.site-header nav.links>a:not(.nav-cta)::after{\n  content:\"\"!important;display:block!important;position:absolute!important;transform:none!important;left:0!important;right:100%!important;bottom:3px!important;\n  height:2px!important;border-radius:2px!important;background:linear-gradient(90deg,#a78bfa,#ff9a3d)!important;\n  transition:right .28s cubic-bezier(.2,.7,.2,1)!important;\n}\nheader.site-header nav.primary-nav>a:not(.nav-cta):hover,\nheader.site-header nav.primary-nav>a[aria-current=\"page\"]:not(.nav-cta),\nheader.site-header nav.navlinks>a[aria-current=\"page\"]:not(.nav-cta),\nheader.site-header .navlinks>a[aria-current=\"page\"]:not(.nav-cta),\nheader.site-header nav.links>a[aria-current=\"page\"]:not(.nav-cta){\n  color:#fff!important;-webkit-text-fill-color:#fff!important;\n}\nheader.site-header nav.primary-nav>a:not(.nav-cta):hover::after,\nheader.site-header nav.primary-nav>a[aria-current=\"page\"]:not(.nav-cta)::after,\nheader.site-header nav.navlinks>a[aria-current=\"page\"]:not(.nav-cta)::after,\nheader.site-header .navlinks>a[aria-current=\"page\"]:not(.nav-cta)::after,\nheader.site-header nav.links>a[aria-current=\"page\"]:not(.nav-cta)::after{right:0!important}\n/* Lock identical navigation typography on every page and viewport. */\nhtml body header.site-header nav#site-navigation>a:not(.nav-cta){\n  font-family:"IBM Plex Sans",Arial,sans-serif!important;\n  font-size:14px!important;\n  font-style:normal!important;\n  font-weight:500!important;\n  line-height:1.4!important;\n  letter-spacing:0!important;\n  text-transform:none!important;\n}\nheader.site-header nav .nav-cta{\n  display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:9px!important;\n  min-height:44px!important;margin:0!important;padding:11px 16px!important;border:1px solid #ff9a3d!important;\n  border-radius:4px!important;background:#ff9a3d!important;color:#08090d!important;\n  -webkit-text-fill-color:#08090d!important;font:600 13px/1.3 \"IBM Plex Sans\",Arial,sans-serif!important;\n  letter-spacing:0!important;text-decoration:none!important;white-space:nowrap!important;\n  box-shadow:0 6px 20px rgba(255,154,61,.14)!important;\n  transition:background .22s ease,border-color .22s ease,transform .22s ease,box-shadow .22s ease!important;\n}\nheader.site-header nav .nav-cta:hover{background:#ffb36d!important;border-color:#ffb36d!important;transform:translateY(-1px)!important;box-shadow:0 9px 24px rgba(255,154,61,.2)!important}\nheader.site-header button.menu-toggle{\n  display:none!important;align-items:center!important;justify-content:center!important;flex-direction:column!important;\n  gap:5px!important;width:44px!important;height:44px!important;padding:0!important;margin-left:auto!important;\n  border:1px solid rgba(255,255,255,.22)!important;border-radius:5px!important;background:rgba(255,255,255,.04)!important;\n  color:#fff!important;cursor:pointer!important;\n}\nheader.site-header button.menu-toggle span{\n  display:block!important;width:18px!important;height:2px!important;margin:0!important;border-radius:2px!important;\n  background:#fff!important;transform-origin:center!important;\n  transition:transform .25s ease,opacity .18s ease,width .2s ease!important;\n}\nheader.site-header button.menu-toggle.is-open span:nth-child(1){transform:translateY(7px) rotate(45deg)!important}\nheader.site-header button.menu-toggle.is-open span:nth-child(2){opacity:0!important;transform:scaleX(.35)!important}\nheader.site-header button.menu-toggle.is-open span:nth-child(3){transform:translateY(-7px) rotate(-45deg)!important}\nheader.site-header :is(a,button):focus-visible{outline:2px solid #b69cff!important;outline-offset:4px!important}\n@media(max-width:900px){\n  header.site-header .nav-shell,header.site-header .wrap.nav{width:calc(100% - 40px)!important;min-height:72px!important}\n  header.site-header{min-height:72px!important}\n  header.site-header button.menu-toggle{display:flex!important;flex:0 0 44px!important}\n  header.site-header nav.primary-nav,header.site-header nav.navlinks,header.site-header .navlinks,header.site-header nav.links{\n    position:absolute!important;top:100%!important;left:0!important;right:0!important;z-index:110!important;\n    display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:flex-start!important;\n    gap:0!important;margin:0!important;padding:0 22px!important;max-height:0!important;overflow:hidden!important;\n    opacity:0!important;visibility:hidden!important;pointer-events:none!important;transform:translateY(-9px)!important;\n    background:#08090d!important;border-top:1px solid rgba(255,255,255,.08)!important;\n    border-bottom:1px solid rgba(255,255,255,.12)!important;box-shadow:0 18px 30px rgba(0,0,0,.28)!important;\n    transition:max-height .38s ease,opacity .24s ease,transform .3s ease,padding .3s ease,visibility .3s ease!important;\n  }\n  header.site-header nav.primary-nav.open,header.site-header nav.primary-nav.is-open,\n  header.site-header nav.navlinks.open,header.site-header nav.navlinks.is-open,\n  header.site-header .navlinks.open,header.site-header .navlinks.is-open,\n  header.site-header nav.links.open,header.site-header nav.links.is-open{\n    max-height:min(78svh,620px)!important;padding:12px 22px 22px!important;\n    opacity:1!important;visibility:visible!important;pointer-events:auto!important;transform:translateY(0)!important;\n    overflow-y:auto!important;overscroll-behavior:contain!important;\n  }\n  header.site-header nav.primary-nav>a:not(.nav-cta),header.site-header nav.navlinks>a:not(.nav-cta),\n  header.site-header .navlinks>a:not(.nav-cta),header.site-header nav.links>a:not(.nav-cta){\n    display:flex!important;min-height:49px!important;padding:12px 2px!important;\n    border-bottom:1px solid rgba(255,255,255,.1)!important;font-size:15px!important;\n  }\n  header.site-header nav.primary-nav>a:not(.nav-cta)::after,header.site-header nav.navlinks>a:not(.nav-cta)::after,\n  header.site-header .navlinks>a:not(.nav-cta)::after,header.site-header nav.links>a:not(.nav-cta)::after{bottom:5px!important}\n  header.site-header nav .nav-cta{align-self:stretch!important;min-height:48px!important;margin-top:14px!important;padding:12px 16px!important;font-size:14px!important}\n}\n/* Final, high-specificity navigation lock: bold 14px links and visible animated underline on every route. */\nhtml body header.site-header nav#site-navigation>a:not(.nav-cta){\n  font-family:\"IBM Plex Sans\",Arial,sans-serif!important;\n  font-size:14px!important;\n  font-weight:700!important;\n  line-height:1.4!important;\n}\nhtml body header.site-header nav#site-navigation>a:not(.nav-cta)::after{\n  content:\"\"!important;\n  display:block!important;\n  visibility:visible!important;\n  opacity:1!important;\n  position:absolute!important;\n  left:0!important;\n  right:100%!important;\n  bottom:3px!important;\n  width:auto!important;\n  height:2px!important;\n  padding:0!important;\n  border:0!important;\n  border-radius:2px!important;\n  background:linear-gradient(90deg,#a78bfa,#ff9a3d)!important;\n  transform:none!important;\n  transition:right .28s cubic-bezier(.2,.7,.2,1)!important;\n}\nhtml body header.site-header nav#site-navigation>a:not(.nav-cta):hover::after,\nhtml body header.site-header nav#site-navigation>a[aria-current=\"page\"]:not(.nav-cta)::after{right:0!important}\nhtml body header.site-header nav#site-navigation>a.nav-cta{\n  font-family:\"IBM Plex Sans\",Arial,sans-serif!important;\n  font-size:14px!important;\n  font-weight:700!important;\n}\n@media(prefers-reduced-motion:reduce){\n  header.site-header *,header.site-header *::before,header.site-header *::after{transition:none!important;animation:none!important}\n}\n";document.head.appendChild(style);})();
document.addEventListener('DOMContentLoaded',()=>{
 const header=document.querySelector('header');
 const nav=header?.querySelector('nav');
 const button=header?.querySelector('button.menu');
 if(header&&nav&&button){
  if(!nav.id)nav.id='site-navigation';
  button.setAttribute('aria-controls',nav.id);
  const close=({restoreFocus=false}={})=>{
   nav.classList.remove('open','is-open');
   button.setAttribute('aria-expanded','false');
   button.setAttribute('aria-label','Open navigation');
   button.classList.remove('is-open');
   if(restoreFocus)button.focus();
  };
  const open=()=>{
   nav.classList.add('open','is-open');
   button.setAttribute('aria-expanded','true');
   button.setAttribute('aria-label','Close navigation');
   button.classList.add('is-open');
  };
  if(button.dataset.sharedNav!=='true'){
   button.dataset.sharedNav='true';
   button.addEventListener('click',()=>nav.classList.contains('open')?close():open());
   nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>close()));
   document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&nav.classList.contains('open'))close({restoreFocus:true});
   });
   document.addEventListener('pointerdown',event=>{
    if(nav.classList.contains('open')&&!header.contains(event.target))close();
   });
   window.addEventListener('resize',()=>{
    if(window.matchMedia('(min-width: 901px)').matches)close();
   });
  }
  const cleanPath=value=>{const path=value.endsWith('index.html')?value.slice(0,-10):value;return path.endsWith('/')?path.slice(0,-1):path;};
  const path=cleanPath(location.pathname);
  nav.querySelectorAll('a').forEach(link=>{
   try{
    const target=cleanPath(new URL(link.href,location.href).pathname);
    const current=target===path||(path.includes('/case-studies/')&&target.endsWith('/case-studies'));
    if(current)link.setAttribute('aria-current','page');
    else if(link.getAttribute('aria-current')==='page')link.removeAttribute('aria-current');
   }catch(_){}
  });
 }
});

/* Customer-value model comparison: interaction changes the evidence, not the layout. */
(()=>{
 const init=()=>{
  const root=document.querySelector('.model-explorer');if(!root)return;
  const data={
   xgboost:{name:'XGBoost',value:'69.3',delta:'+49.3 pp',copy:'The top-ranked 20% of customers accounted for 69.3% of observed revenue in the holdout period.'},
   rf:{name:'Random Forest',value:'69.1',delta:'+49.1 pp',copy:'A near-identical result to XGBoost: the top-ranked fifth accounted for 69.1% of holdout revenue.'},
   bgnbd:{name:'BG/NBD + Gamma-Gamma',value:'68.4',delta:'+48.4 pp',copy:'The probabilistic customer-value approach captured 68.4% of holdout revenue in its top-ranked fifth.'},
   rfm:{name:'Naive RFM',value:'67.9',delta:'+47.9 pp',copy:'A simpler recency, frequency and monetary-value heuristic captured 67.9% of holdout revenue.'},
   linear:{name:'Linear Regression',value:'65.4',delta:'+45.4 pp',copy:'The linear baseline still concentrated 65.4% of holdout revenue in the top-ranked fifth.'}
  };
  const buttons=root.querySelectorAll('.model-row');
  const value=root.querySelector('#model-value'),name=root.querySelector('#model-name'),copy=root.querySelector('#model-copy'),delta=root.querySelector('#model-delta');
  buttons.forEach(button=>button.addEventListener('click',()=>{
   const item=data[button.dataset.model];if(!item)return;
   buttons.forEach(row=>{const active=row===button;row.classList.toggle('is-selected',active);row.setAttribute('aria-pressed',String(active));});
   if(value)value.innerHTML=item.value+'<span>%</span>';
   if(name)name.textContent=item.name;
   if(copy)copy.textContent=item.copy;
   if(delta)delta.textContent=item.delta;
  }));
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

/* Homepage portfolio selector. */
(()=>{
 const init=()=>{
  const root=document.querySelector('#portfolio-selector');if(!root)return;
  const studies={
   value:{name:'CDNOW · CUSTOMER VALUE',metric:'69.3%',detail:'Observed holdout revenue captured by the top-ranked 20% of customers.',href:'case-studies/cdnow/'},
   retention:{name:'REPEAT REVENUE · CUSTOMER RETENTION',metric:'35.9%',detail:'90-day repeat-purchase rate among customers with a complete observation window in the educational dataset.',href:'case-studies/repeat-revenue/'},
   demand:{name:'STOCKSENSE · DEMAND PLANNING',metric:'−9.9% WAPE',detail:'Mean SKU-level WAPE improved by 9.9%; 9 of 10 tested products improved in the historical backtest.',href:'case-studies/stocksense/'},
   forecast:{name:'ROSSMANN · SALES FORECASTING',metric:'13.2%',detail:'XGBoost forecast error (RMSPE) on public Rossmann data.',href:'case-studies/rossmann/'}
  };
  const buttons=[...root.querySelectorAll('[data-portfolio]')];
  const count=root.querySelector('#portfolio-count'),name=root.querySelector('#portfolio-study-name');
  const metric=root.querySelector('#portfolio-study-result'),detail=root.querySelector('#portfolio-study-detail');
  const link=root.querySelector('#portfolio-study-link');
  const select=key=>{
   const item=studies[key];if(!item)return;
   buttons.forEach((button,index)=>{
    const active=button.dataset.portfolio===key;
    button.classList.toggle('is-active',active);
    button.setAttribute('aria-pressed',String(active));
    if(active&&count)count.innerHTML=String(index+1).padStart(2,'0')+'<span> / 04</span>';
   });
   if(name)name.textContent=item.name;
   if(metric)metric.textContent=item.metric;
   if(detail)detail.textContent=item.detail;
   if(link)link.href=item.href;
  };
  buttons.forEach(button=>button.addEventListener('click',()=>select(button.dataset.portfolio)));
  select('value');
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();


/* Subtle, accessible scroll reveals and staggered card entrances. */
(()=>{
 const init=()=>{
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  if(!('IntersectionObserver' in window))return;
  const selectors=[
   'main > .hero .hero-grid > *',
   'main > section > .wrap > .section-head',
   'main .service-card','main .work-card','main .portfolio-card',
   'main .offer','main .problem','main .tool-item','main .case-card',
   'main .study','main .engagement','main .deliverable','main .focus',
   'main .services-method-grid > article','main .services-value-grid > article',
   'main .services-cases > article','main .steps > .step',
   'main .faq details','main .guardrail-grid > *'
  ];
  const elements=[...new Set(document.querySelectorAll(selectors.join(',')))];
  if(!elements.length)return;
  const observer=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{
    if(entry.isIntersecting){
     entry.target.classList.add('is-visible');
     observer.unobserve(entry.target);
    }
   });
  },{threshold:.12,rootMargin:'0px 0px -36px 0px'});
  const cards='main .service-card,main .work-card,main .portfolio-card,main .offer,main .problem,main .tool-item,main .case-card,main .study,main .engagement,main .deliverable,main .focus,main .services-method-grid > article,main .services-value-grid > article,main .services-cases > article,main .steps > .step';
  elements.forEach(element=>{
   if(element.closest('header,footer'))return;
   element.classList.add('na-reveal');
   if(element.matches(cards)){
    const siblings=[...element.parentElement.children].filter(node=>node.matches('article,.service-card,.work-card,.portfolio-card,.offer,.problem,.tool-item,.case-card,.study,.engagement,.deliverable,.focus,.step'));
    element.style.setProperty('--na-reveal-delay',Math.max(0,siblings.indexOf(element))*75+'ms');
   }
   observer.observe(element);
  });
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();


/* Homepage-specific entrance choreography (the homepage uses its own section classes). */
(()=>{
 const init=()=>{
  const root=document.querySelector('body.home-page');
  if(!root||window.matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
  const selectors=[
   'main > .hero .hero-copy','main > .hero .portrait-visual',
   'main .services-section > .section-heading',
   'main .work-heading','main .evidence-section > .section-heading',
   'main .process-section .section-heading','main .faq-section > .section-heading',
   'main .home-pricing-heading','main .home-price-card',
   'main .signature-feature-main','main .signature-feature-points',
   'main .closing-inner','main .resource-intro',
   'main .about-grid > *'
  ];
  const nodes=[...new Set(document.querySelectorAll(selectors.join(',')))];
  const observer=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}
   });
  },{threshold:.08,rootMargin:'0px 0px -28px 0px'});
  nodes.forEach((node,index)=>{
   if(node.closest('header,footer'))return;
   node.classList.add('na-reveal');
   if(node.matches('.portrait-visual,.signature-feature-points'))node.style.setProperty('--na-reveal-delay','110ms');
   if(node.matches('.home-price-card')){
    const siblings=[...node.parentElement.children].filter(item=>item.matches('.home-price-card'));
    node.style.setProperty('--na-reveal-delay',Math.max(0,siblings.indexOf(node))*65+'ms');
   }
   observer.observe(node);
  });
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();


/* Trigger the customer-lifecycle animation only when the visual is actually seen. */
(()=>{
 const init=()=>{
  const visual=document.querySelector('.retention-lifecycle-visual');
  if(!visual||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  if(!('IntersectionObserver' in window)){visual.classList.add('is-in-view');return;}
  const observer=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{
    if(entry.isIntersecting){
     visual.classList.add('is-in-view');
     observer.disconnect();
    }
   });
  },{threshold:.25,rootMargin:'0px 0px -30px 0px'});
  observer.observe(visual);
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

/* Rotate verified case-study highlights inside the original compact hero card. */
(()=>{
 const init=()=>{
  const card=document.querySelector('.hero-insight-card.hero-project-card');
  if(!card)return;
  const metric=card.querySelector('[data-count-to]');
  const kicker=card.querySelector('[data-project-kicker]');
  const index=card.querySelector('[data-project-index]');
  const caption=card.querySelector('[data-project-caption]');
  const tag=card.querySelector('[data-project-tag]');
  const description=card.querySelector('[data-project-description]');
  const footer=card.querySelector('[data-project-footer]');
  const link=card.querySelector('[data-project-link]');
  const track=card.querySelector('[data-project-track]');
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const studies=[
   {name:'REPEAT REVENUE',topic:'CUSTOMER RETENTION',value:35.90,decimals:2,sign:'',caption:'90-day repeat purchase rate',tag:'PAID ORDERS · REFUNDS RECONCILED',description:'35.90% of customers made another successful paid purchase within 90 days.',footer:'2023–2025 DATA',href:'/case-studies/repeat-revenue/',bar:35.9},
   {name:'CDNOW',topic:'CUSTOMER VALUE',value:69.3,decimals:1,sign:'',caption:'of holdout revenue captured',tag:'TOP 20% OF CUSTOMERS',description:'The top-ranked 20% of customers generated 69.3% of observed holdout revenue.',footer:'39-WEEK HOLDOUT',href:'/case-studies/cdnow/',bar:69.3},
   {name:'STOCKSENSE',topic:'DEMAND FORECASTING',value:9.9,decimals:1,sign:'−',caption:'mean SKU-level WAPE',tag:'9 OF 10 PRODUCTS IMPROVED',description:'Mean SKU-level weighted absolute percentage error improved by 9.9%; 9 of 10 tested products improved in the historical backtest.',footer:'HISTORICAL BACKTEST',href:'/case-studies/stocksense/',bar:9.9},
   {name:'ROSSMANN',topic:'SALES FORECASTING',value:13.2,decimals:1,sign:'',caption:'XGBoost RMSPE',tag:'ABOUT 40% LOWER THAN BASELINE',description:'XGBoost reached 13.2% RMSPE in a rolling evaluation across a 100-store sample.',footer:'ROLLING EVALUATION',href:'/case-studies/rossmann/',bar:13.2}
  ];
  let active=0,timer=null,paused=false;
  const format=(value,decimals,sign)=>sign+(Math.abs(value)).toFixed(decimals)+'%';
  const animate=study=>{
   const target=study.value,decimals=study.decimals,sign=study.sign;
   const duration=1150,start=performance.now();
   if(reduced){metric.textContent=format(target,decimals,sign);return;}
   metric.textContent=format(0,decimals,sign);
   const tick=now=>{
    if(!card.isConnected)return;
    const p=Math.min(1,(now-start)/duration),ease=1-Math.pow(1-p,3);
    metric.textContent=format(target*ease,decimals,sign);
    if(p<1)requestAnimationFrame(tick);
   };
   requestAnimationFrame(tick);
  };
  const show=(n)=>{
   active=(n+studies.length)%studies.length;
   const s=studies[active];
   card.classList.add('is-changing');
   if(kicker)kicker.textContent='PORTFOLIO RESULT / '+s.name;
   if(index)index.textContent=String(active+1).padStart(2,'0')+' — '+String(studies.length).padStart(2,'0');
   if(caption)caption.textContent=s.caption;
   if(tag)tag.textContent=s.tag;
   if(description)description.textContent=s.description;
   if(footer)footer.textContent=s.footer;
   if(link)link.href=s.href;
   if(track){track.style.width=s.bar+'%';track.style.animation='none';void track.offsetWidth;track.style.animation='';}
   if(metric){metric.dataset.countTo=String(s.value);metric.dataset.countDecimals=String(s.decimals);metric.textContent=format(s.value,s.decimals,s.sign);}
   requestAnimationFrame(()=>{card.classList.remove('is-changing');animate(s);});
  };
  const stop=()=>{if(timer){clearInterval(timer);timer=null;}};
  const start=()=>{stop();if(!paused&&!reduced)timer=setInterval(()=>show(active+1),6500);};
  card.addEventListener('mouseenter',()=>{paused=true;stop();});
  card.addEventListener('mouseleave',()=>{paused=false;start();});
  card.addEventListener('focusin',()=>{paused=true;stop();});
  card.addEventListener('focusout',e=>{if(!card.contains(e.relatedTarget)){paused=false;start();}});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else start();});
  show(0);start();
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();


/* Repeat the hero question's slow typing effect, with an accessible full-text label. */
(()=>{
 const init=()=>{
  const question=document.querySelector('body.home-page main .hero h1 em');
  if(!question)return;
  const phrase=question.textContent.trim();
  question.setAttribute('aria-label',phrase);
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  question.classList.add('is-typing');
  let position=0,erasing=false;
  const typeNext=()=>{
   if(!question.isConnected)return;
   if(!erasing){
    position=Math.min(position+1,phrase.length);
    question.textContent=phrase.slice(0,position);
    if(position===phrase.length){
     erasing=true;
     window.setTimeout(typeNext,2400);
    }else{
     window.setTimeout(typeNext,115);
    }
   }else{
    position=Math.max(0,position-1);
    question.textContent=phrase.slice(0,position);
    if(position===0){
     erasing=false;
     window.setTimeout(typeNext,850);
    }else{
     window.setTimeout(typeNext,55);
    }
   }
  };
  question.textContent='';
  window.setTimeout(typeNext,500);
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

/* Last-injected shared navigation layout override; keeps the logo and menu in one aligned row. */
(()=>{if(document.getElementById('na-navigation-layout-final'))return;const s=document.createElement('style');s.id='na-navigation-layout-final';s.textContent="\nhtml body header.site-header{position:sticky!important;top:0!important;z-index:100!important;display:block!important;width:100%!important;height:auto!important;min-height:196px!important;padding:0!important;overflow:visible!important;box-sizing:border-box!important;background:rgba(8,9,13,.97)!important;border-bottom:1px solid rgba(255,255,255,.12)!important;box-shadow:0 8px 28px rgba(0,0,0,.16)!important;backdrop-filter:blur(16px) saturate(125%)!important}\nhtml body header.site-header .nav-shell,html body header.site-header .wrap.nav,html body header.site-header .wrap.nav-shell{width:min(1320px,calc(100% - 56px))!important;height:auto!important;min-height:196px!important;margin:0 auto!important;padding:8px 0!important;display:flex!important;flex-flow:row nowrap!important;align-items:center!important;justify-content:space-between!important;gap:26px!important;box-sizing:border-box!important}\nhtml body header.site-header a.brand,html body header.site-header .brand{display:flex!important;align-items:center!important;justify-content:flex-start!important;flex:0 0 180px!important;width:180px!important;min-width:180px!important;min-height:180px!important;max-width:180px!important;margin:0!important;padding:0!important;gap:0!important;overflow:visible!important}\nhtml body header.site-header .brand-logo{display:block!important;width:180px!important;height:180px!important;min-width:180px!important;max-width:180px!important;max-height:180px!important;flex:0 0 180px!important;object-fit:contain!important;object-position:center!important;margin:0!important;padding:0!important}\nhtml body header.site-header nav#site-navigation,html body header.site-header nav.primary-nav,html body header.site-header nav.navlinks,html body header.site-header .navlinks{position:static!important;display:flex!important;flex:1 1 auto!important;min-width:0!important;flex-flow:row nowrap!important;align-items:center!important;justify-content:flex-end!important;gap:clamp(12px,1.55vw,24px)!important;margin:0!important;padding:0!important;height:auto!important;max-height:none!important;overflow:visible!important;opacity:1!important;visibility:visible!important;transform:none!important;pointer-events:auto!important;background:transparent!important;border:0!important;box-shadow:none!important}\nhtml body header.site-header nav#site-navigation>a:not(.nav-cta){position:relative!important;display:inline-flex!important;flex:0 0 auto!important;align-items:center!important;justify-content:center!important;min-height:48px!important;margin:0!important;padding:0 0 2px!important;border:0!important;background:transparent!important;color:#f0eef8!important;-webkit-text-fill-color:#f0eef8!important;font-family:\"IBM Plex Sans\",Arial,sans-serif!important;font-size:14px!important;font-weight:600!important;line-height:1.35!important;letter-spacing:0!important;text-decoration:none!important;text-transform:none!important;white-space:nowrap!important;transition:color .22s ease!important}\nhtml body header.site-header nav#site-navigation>a:not(.nav-cta)::after{content:\"\"!important;position:absolute!important;left:0!important;right:100%!important;bottom:5px!important;display:block!important;width:auto!important;height:2px!important;padding:0!important;border:0!important;border-radius:2px!important;background:linear-gradient(90deg,#a78bfa 0%,#ff9a3d 100%)!important;opacity:1!important;visibility:visible!important;transform:none!important;transition:right .3s cubic-bezier(.2,.75,.25,1)!important}\nhtml body header.site-header nav#site-navigation>a:not(.nav-cta):hover,html body header.site-header nav#site-navigation>a:not(.nav-cta):focus-visible,html body header.site-header nav#site-navigation>a[aria-current=\"page\"]:not(.nav-cta){color:#fff!important;-webkit-text-fill-color:#fff!important}\nhtml body header.site-header nav#site-navigation>a:not(.nav-cta):hover::after,html body header.site-header nav#site-navigation>a:not(.nav-cta):focus-visible::after,html body header.site-header nav#site-navigation>a[aria-current=\"page\"]:not(.nav-cta)::after{right:0!important}\nhtml body header.site-header nav#site-navigation>a.nav-cta{display:inline-flex!important;flex:0 0 auto!important;align-items:center!important;justify-content:center!important;gap:8px!important;min-height:46px!important;margin:0!important;padding:11px 16px!important;border:1px solid #ff9a3d!important;border-radius:4px!important;background:#ff9a3d!important;color:#08090d!important;-webkit-text-fill-color:#08090d!important;font:700 13px/1.3 \"IBM Plex Sans\",Arial,sans-serif!important;text-decoration:none!important;white-space:nowrap!important;box-shadow:0 5px 18px rgba(255,154,61,.14)!important;transition:background .22s ease,border-color .22s ease,transform .22s ease,box-shadow .22s ease!important}\nhtml body header.site-header nav#site-navigation>a.nav-cta:hover{background:#ffb36d!important;border-color:#ffb36d!important;transform:translateY(-2px)!important;box-shadow:0 9px 22px rgba(255,154,61,.2)!important}\nhtml body header.site-header button.menu-toggle{display:none!important;flex:0 0 44px!important;align-items:center!important;justify-content:center!important;flex-direction:column!important;gap:5px!important;width:44px!important;height:44px!important;margin:0 0 0 auto!important;padding:0!important;border:1px solid rgba(255,255,255,.25)!important;border-radius:5px!important;background:rgba(255,255,255,.04)!important;color:#fff!important;cursor:pointer!important}\nhtml body header.site-header button.menu-toggle span{display:block!important;width:18px!important;height:2px!important;margin:0!important;border-radius:2px!important;background:#fff!important;transform-origin:center!important;transition:transform .25s ease,opacity .18s ease!important}\nhtml body header.site-header button.menu-toggle.is-open span:nth-child(1){transform:translateY(7px) rotate(45deg)!important}\nhtml body header.site-header button.menu-toggle.is-open span:nth-child(2){opacity:0!important}\nhtml body header.site-header button.menu-toggle.is-open span:nth-child(3){transform:translateY(-7px) rotate(-45deg)!important}\nhtml body header.site-header :is(a,button):focus-visible{outline:2px solid #b69cff!important;outline-offset:4px!important}\nhtml body footer.site-footer .brand-logo,html body footer .brand-logo{width:84px!important;height:84px!important;min-width:84px!important;max-width:84px!important;flex:0 0 84px!important;object-fit:contain!important}\n@media(max-width:1100px){\nhtml body header.site-header,html body header.site-header .nav-shell,html body header.site-header .wrap.nav,html body header.site-header .wrap.nav-shell{min-height:156px!important}\nhtml body header.site-header .nav-shell,html body header.site-header .wrap.nav,html body header.site-header .wrap.nav-shell{width:calc(100% - 44px)!important;gap:20px!important}\nhtml body header.site-header a.brand,html body header.site-header .brand{flex-basis:144px!important;width:144px!important;min-width:144px!important;min-height:144px!important;max-width:144px!important}\nhtml body header.site-header .brand-logo{width:144px!important;height:144px!important;min-width:144px!important;max-width:144px!important;max-height:144px!important;flex-basis:144px!important}\nhtml body header.site-header button.menu-toggle{display:flex!important}\nhtml body header.site-header nav#site-navigation{position:absolute!important;top:100%!important;left:0!important;right:0!important;z-index:110!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:flex-start!important;gap:0!important;margin:0!important;padding:0 24px!important;max-height:0!important;overflow:hidden!important;opacity:0!important;visibility:hidden!important;pointer-events:none!important;transform:translateY(-8px)!important;background:#08090d!important;border-top:1px solid rgba(255,255,255,.08)!important;border-bottom:1px solid rgba(255,255,255,.12)!important;box-shadow:0 18px 30px rgba(0,0,0,.28)!important;transition:max-height .36s ease,opacity .22s ease,transform .25s ease,padding .25s ease,visibility .25s ease!important}\nhtml body header.site-header nav#site-navigation.open,html body header.site-header nav#site-navigation.is-open{max-height:min(78svh,620px)!important;padding:12px 24px 22px!important;opacity:1!important;visibility:visible!important;pointer-events:auto!important;transform:translateY(0)!important;overflow-y:auto!important;overscroll-behavior:contain!important}\nhtml body header.site-header nav#site-navigation>a:not(.nav-cta){display:flex!important;justify-content:flex-start!important;min-height:48px!important;padding:12px 2px!important;border-bottom:1px solid rgba(255,255,255,.1)!important;font-size:15px!important}\nhtml body header.site-header nav#site-navigation>a:not(.nav-cta)::after{bottom:5px!important}\nhtml body header.site-header nav#site-navigation>a.nav-cta{align-self:stretch!important;min-height:48px!important;margin-top:14px!important;padding:12px 16px!important;font-size:14px!important}\n}\n@media(max-width:760px){\nhtml body header.site-header,html body header.site-header .nav-shell,html body header.site-header .wrap.nav,html body header.site-header .wrap.nav-shell{min-height:108px!important}\nhtml body header.site-header .nav-shell,html body header.site-header .wrap.nav,html body header.site-header .wrap.nav-shell{width:calc(100% - 36px)!important;padding:6px 0!important;gap:12px!important}\nhtml body header.site-header a.brand,html body header.site-header .brand{flex-basis:96px!important;width:96px!important;min-width:96px!important;min-height:96px!important;max-width:96px!important}\nhtml body header.site-header .brand-logo{width:96px!important;height:96px!important;min-width:96px!important;max-width:96px!important;max-height:96px!important;flex-basis:96px!important}\nhtml body header.site-header button.menu-toggle{width:42px!important;height:42px!important;flex-basis:42px!important}\nhtml body header.site-header nav#site-navigation{padding-left:20px!important;padding-right:20px!important}\nhtml body header.site-header nav#site-navigation.open,html body header.site-header nav#site-navigation.is-open{padding:10px 20px 20px!important}\nhtml body footer.site-footer .brand-logo,html body footer .brand-logo{width:72px!important;height:72px!important;min-width:72px!important;max-width:72px!important;flex-basis:72px!important}\n}\n@media(prefers-reduced-motion:reduce){html body header.site-header *,html body header.site-header *::before,html body header.site-header *::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}\n";document.head.appendChild(s);})();
