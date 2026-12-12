/* Shared accessible navigation and restrained page behaviour. */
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
   button.textContent='☰';
   if(restoreFocus)button.focus();
  };
  const open=()=>{
   nav.classList.add('open','is-open');
   button.setAttribute('aria-expanded','true');
   button.setAttribute('aria-label','Close navigation');
   button.textContent='×';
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
   demand:{name:'STOCKSENSE · DEMAND PLANNING',metric:'−38.5%',detail:'Estimated stockout lost-sales value versus baseline in a public-data simulation.',href:'case-studies/stocksense/'},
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


/* Count the featured portfolio metric when the hero result card enters view. */
(()=>{
 const init=()=>{
  const counter=document.querySelector('.hero-insight-counter[data-count-to]');
  if(!counter)return;
  const target=Number(counter.dataset.countTo)||0;
  const decimals=Math.max(0,Math.min(2,Number(counter.dataset.countDecimals)||0));
  const format=value=>value.toFixed(decimals)+'%';
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const animate=()=>{
   if(reduced){counter.textContent=format(target);return;}
   const duration=1350,start=performance.now();
   const tick=now=>{
    const progress=Math.min(1,(now-start)/duration);
    const eased=1-Math.pow(1-progress,3);
    counter.textContent=format(target*eased);
    if(progress<1)requestAnimationFrame(tick);
   };
   requestAnimationFrame(tick);
  };
  if(!('IntersectionObserver' in window)){animate();return;}
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){animate();observer.disconnect();}
  },{threshold:.35});
  observer.observe(counter);
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();;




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
   {name:'CDNOW',topic:'CUSTOMER VALUE',value:69.3,decimals:1,sign:'',caption:'of holdout revenue captured',tag:'TOP 20% OF CUSTOMERS',description:'The top-ranked 20% of customers generated 69.3% of observed holdout revenue.',footer:'39-WEEK HOLDOUT',href:'/case-studies/cdnow/',bar:69.3},
   {name:'REPEAT REVENUE',topic:'CUSTOMER RETENTION',value:35.90,decimals:2,sign:'',caption:'90-day repeat purchase rate',tag:'PAID ORDERS · REFUNDS RECONCILED',description:'35.90% of customers made another successful paid purchase within 90 days.',footer:'2023–2025 DATA',href:'/case-studies/repeat-revenue/',bar:35.9},
   {name:'STOCKSENSE',topic:'INVENTORY PLANNING',value:38.5,decimals:1,sign:'−',caption:'estimated stockout lost-sales value',tag:'VERSUS BASELINE SIMULATION',description:'The inventory simulation estimated 38.5% lower stockout lost-sales value; this is a proxy, not realised savings.',footer:'PUBLIC-DATA SIMULATION',href:'/case-studies/stocksense/',bar:38.5},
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
   if(track){track.style.setProperty('--result-progress',s.bar+'%');track.classList.remove('is-running');void track.offsetWidth;if(!reduced)track.classList.add('is-running');}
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
