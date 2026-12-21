(function(){
  "use strict";
  var reduce=window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var heroSelectors=[
    "main > .ds8-hero",
    "main > .ds8-services-hero",
    "main > .hero",
    "main > .blog-hero",
    "main > .ds8-pricing-hero",
    "main > .contact-hero"
  ];
  var hero=null;
  for(var i=0;i<heroSelectors.length&&!hero;i++) hero=document.querySelector(heroSelectors[i]);
  if(!hero || hero.querySelector(".hero-particle-canvas") || hero.querySelector(".na-hero-data-canvas")) return;
  hero.classList.add("na-hero-data-motion");
  hero.style.position="relative";
  hero.style.isolation="isolate";
  var canvas=document.createElement("canvas");
  canvas.className="na-hero-data-canvas";
  canvas.setAttribute("aria-hidden","true");
  Object.assign(canvas.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block",pointerEvents:"none",zIndex:"0"});
  hero.insertBefore(canvas,hero.firstChild);
  Array.from(hero.children).forEach(function(child){
    if(child!==canvas){child.style.position="relative";child.style.zIndex="1";}
  });
  var ctx=canvas.getContext("2d");
  if(!ctx)return;
  var w=1,h=1,dpr=1,raf=0,visible=false,particles=[],streams=[];
  var cyan="#25B9D8",line="rgba(48,133,190,";
  function rand(a,b){return a+Math.random()*(b-a);}
  function resize(){
    var r=hero.getBoundingClientRect();w=Math.max(1,r.width);h=Math.max(1,r.height);
    dpr=Math.min(window.devicePixelRatio||1,1.5);
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    var n=w<650?28:w<1000?40:58;
    particles=Array.from({length:n},function(_,i){return{x:rand(0,w),y:rand(0,h),r:rand(1,2),phase:rand(0,6.28),speed:rand(.10,.28),lane:i%4};});
    streams=Array.from({length:4},function(_,i){return{y:h*(.22+i*.19),phase:rand(0,6.28),speed:rand(.000025,.00006),amp:rand(.035,.075)};});
    draw(0,true);
  }
  function point(t,st,time){
    return{x:w*t,y:st.y+Math.sin(t*5.2+st.phase+time*.00038)*h*st.amp+Math.sin(t*9.4-st.phase)*h*.014};
  }
  function draw(time,still){
    ctx.clearRect(0,0,w,h);
    var tm=still?0:time;
    streams.forEach(function(st,i){
      ctx.beginPath();
      for(var k=0;k<=80;k++){var p=point(k/80,st,tm);if(k===0)ctx.moveTo(p.x,p.y);else ctx.lineTo(p.x,p.y);}
      ctx.strokeStyle=line+(i===1?".42":".30")+")";ctx.lineWidth=i===1?1.5:1;ctx.stroke();
      var t=still?.52:((tm*st.speed+i*.27)%1),q=point(t,st,tm);
      var glow=ctx.createRadialGradient(q.x,q.y,0,q.x,q.y,18);
      glow.addColorStop(0,"rgba(42,190,220,.88)");glow.addColorStop(1,"rgba(42,190,220,0)");
      ctx.fillStyle=glow;ctx.beginPath();ctx.arc(q.x,q.y,18,0,Math.PI*2);ctx.fill();
      ctx.fillStyle=cyan;ctx.beginPath();ctx.arc(q.x,q.y,2.1,0,Math.PI*2);ctx.fill();
    });
    particles.forEach(function(p,i){
      if(!still){p.x+=p.speed;if(p.x>w+3)p.x=-3;p.y+=Math.sin(tm*.00045+p.phase)*.08;}
      var pulse=.72+.28*Math.sin(tm*.001+p.phase);
      ctx.beginPath();ctx.arc(p.x,p.y,p.r*pulse,0,Math.PI*2);
      ctx.fillStyle="rgba(44,139,190,"+(.68*pulse)+")";ctx.fill();
      for(var j=i+1;j<Math.min(i+5,particles.length);j++){
        var b=particles[j],dx=p.x-b.x,dy=p.y-b.y,d=Math.sqrt(dx*dx+dy*dy);
        if(d<86){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle=line+((1-d/86)*.30)+")";ctx.lineWidth=.7;ctx.stroke();}
      }
    });
    var base=h*.91,bw=Math.max(1.5,Math.min(3.5,w*.003));
    for(var b=0;b<10;b++){
      var bh=h*(.02+.05*(.5+.5*Math.sin(tm*.00065+b*.9)));
      ctx.fillStyle="rgba(48,133,190,.30)";
      ctx.fillRect(w*(.82+b*.015),base-bh,bw,bh);
    }
    if(!still&&visible&&!reduce&&!document.hidden)raf=requestAnimationFrame(draw);
  }
  function stop(){if(raf)cancelAnimationFrame(raf);raf=0;}
  function start(){if(!reduce&&visible&&!raf&&!document.hidden)raf=requestAnimationFrame(draw);}
  var observer=new IntersectionObserver(function(entries){visible=entries[0].isIntersecting;if(visible)start();else stop();},{threshold:0});
  observer.observe(hero);
  if("ResizeObserver" in window)new ResizeObserver(resize).observe(hero);
  else window.addEventListener("resize",resize,{passive:true});
  document.addEventListener("visibilitychange",function(){if(document.hidden)stop();else start();});
  if(window.matchMedia){var mq=window.matchMedia("(prefers-reduced-motion: reduce)");mq.addEventListener&&mq.addEventListener("change",function(){reduce=mq.matches;stop();draw(0,true);start();});}
  resize();
})();