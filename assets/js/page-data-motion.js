(function(){
  "use strict";
  var reduce=window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var selectors=[
    "body.ds8-services-page main .ds8-services-hero",
    "body.work-with-me-page main .hero",
    "body.case-studies-index main .hero",
    "body.ds8-blog-index main .blog-hero",
    "body.ds8-pricing-page main .ds8-pricing-hero",
    "body.contact-page main .contact-hero"
  ];
  document.querySelectorAll(selectors.join(",")).forEach(function(hero){
    if(hero.querySelector(".na-page-data-canvas")) return;
    hero.style.position="relative";
    hero.style.isolation="isolate";
    hero.style.overflow="hidden";
    var canvas=document.createElement("canvas");
    canvas.className="na-page-data-canvas";
    canvas.setAttribute("aria-hidden","true");
    Object.assign(canvas.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block",pointerEvents:"none",zIndex:"0"});
    hero.insertBefore(canvas,hero.firstChild);
    Array.from(hero.children).forEach(function(child){
      if(child!==canvas){child.style.position="relative";child.style.zIndex="2";}
    });
    var ctx=canvas.getContext("2d");
    if(!ctx) return;
    var dark=hero.closest("body").classList.contains("case-studies-index")||hero.closest("body").classList.contains("ds8-blog-index");
    var w=1,h=1,dpr=1,raf=0,visible=true,particles=[],streams=[];
    var cyan=dark?"#69E8FA":"#168BC2",blue=dark?"#579DFF":"#397DBB",soft=dark?"rgba(91,205,245,":"rgba(37,132,190,";
    function rand(a,b){return a+Math.random()*(b-a);}
    function resize(){
      var r=hero.getBoundingClientRect();w=Math.max(1,r.width);h=Math.max(1,r.height);
      dpr=Math.min(window.devicePixelRatio||1,1.5);
      canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
      var n=w<650?48: w<1000?72:104;
      particles=Array.from({length:n},function(_,i){return{x:rand(w*.46,w*1.01),y:rand(h*.05,h*.96),r:rand(.8,2.1),phase:rand(0,6.28),speed:rand(.12,.42),lane:i%4};});
      streams=Array.from({length:4},function(_,i){return{y:h*(.22+i*.18),phase:rand(0,6.28),speed:rand(.000035,.000075),amp:rand(.07,.15)};});
      draw(0,true);
    }
    function curvePoint(t,stream,time){
      var x=w*(.39+.68*t);
      var y=stream.y+Math.sin(t*5.4+stream.phase+time*.00045)*h*stream.amp+
        Math.sin(t*10.5-stream.phase)*h*.025;
      return{x:x,y:y};
    }
    function draw(time,still){
      ctx.clearRect(0,0,w,h);
      var tm=still?0:time;
      // Layered data streams: fine paths with moving signal pulses.
      streams.forEach(function(st,i){
        ctx.beginPath();
        for(var k=0;k<=64;k++){var p=curvePoint(k/64,st,tm);if(k===0)ctx.moveTo(p.x,p.y);else ctx.lineTo(p.x,p.y);}
        ctx.strokeStyle=soft+(dark?".31":".23")+")";ctx.lineWidth=i===1||i===2?1.45:1;ctx.stroke();
        ctx.beginPath();
        for(var k=0;k<=64;k++){var p=curvePoint(k/64,st,tm);if(k===0)ctx.moveTo(p.x,p.y+5);else ctx.lineTo(p.x,p.y+5);}
        ctx.strokeStyle=soft+(dark?".10":".09")+")";ctx.lineWidth=.7;ctx.stroke();
        var t=still?.58:((tm*st.speed+i*.23)%1);
        var q=curvePoint(t,st,tm);
        var glow=ctx.createRadialGradient(q.x,q.y,0,q.x,q.y,15);
        glow.addColorStop(0,dark?"rgba(136,244,255,.95)":"rgba(56,166,220,.8)");
        glow.addColorStop(1,"rgba(70,170,230,0)");
        ctx.fillStyle=glow;ctx.beginPath();ctx.arc(q.x,q.y,15,0,Math.PI*2);ctx.fill();
        ctx.fillStyle=cyan;ctx.beginPath();ctx.arc(q.x,q.y,2,0,Math.PI*2);ctx.fill();
      });
      // Connected customer/order nodes with a gently breathing signal.
      particles.forEach(function(p,i){
        if(!still){p.x-=p.speed*.12;if(p.x<w*.43)p.x=w*1.02;p.y+=Math.sin(tm*.00055+p.phase)*.11;}
        var pulse=.72+.28*Math.sin(tm*.0012+p.phase);
        ctx.beginPath();ctx.arc(p.x,p.y,p.r*pulse,0,Math.PI*2);
        ctx.fillStyle=dark?"rgba(104,231,250,"+(.78*pulse)+")":"rgba(34,139,194,"+(.58*pulse)+")";ctx.fill();
        for(var j=i+1;j<Math.min(i+5,particles.length);j++){
          var b=particles[j],dx=p.x-b.x,dy=p.y-b.y,d=Math.sqrt(dx*dx+dy*dy);
          if(d<82){
            ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(b.x,b.y);
            ctx.strokeStyle=soft+((1-d/82)*(dark?".22":".16"))+")";ctx.lineWidth=.65;ctx.stroke();
          }
        }
      });
      // Small analytical bars at the far edge, like a quiet live data readout.
      var base=h*.88,barW=Math.max(2,Math.min(5,w*.004));
      for(var b=0;b<13;b++){
        var bh=h*(.035+.09*(.5+.5*Math.sin(tm*.0007+b*.83)));
        ctx.fillStyle=dark?"rgba(103,207,245,.30)":"rgba(47,130,184,.20)";
        ctx.fillRect(w*(.78+b*.018),base-bh,barW,bh);
      }
      if(!still&&visible&&!reduce)raf=requestAnimationFrame(draw);
    }
    function stop(){if(raf)cancelAnimationFrame(raf);raf=0;}
    function start(){if(!reduce&&visible&&!raf)raf=requestAnimationFrame(draw);}
    var observer=new IntersectionObserver(function(entries){visible=entries[0].isIntersecting;if(visible)start();else stop();},{threshold:0});
    observer.observe(hero);
    if("ResizeObserver" in window)new ResizeObserver(resize).observe(hero);else window.addEventListener("resize",resize,{passive:true});
    document.addEventListener("visibilitychange",function(){if(document.hidden)stop();else start();});
    if(window.matchMedia){var mq=window.matchMedia("(prefers-reduced-motion: reduce)");mq.addEventListener&&mq.addEventListener("change",function(){reduce=mq.matches;stop();draw(0,true);start();});}
    resize();start();
  });
})();