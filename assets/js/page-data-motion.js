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
  var heroes=document.querySelectorAll(selectors.join(","));
  heroes.forEach(function(hero){
    if(hero.querySelector(".na-page-data-canvas")) return;
    hero.style.position="relative";
    hero.style.isolation="isolate";
    hero.style.overflow="hidden";
    var canvas=document.createElement("canvas");
    canvas.className="na-page-data-canvas";
    canvas.setAttribute("aria-hidden","true");
    Object.assign(canvas.style,{
      position:"absolute",inset:"0",width:"100%",height:"100%",
      display:"block",pointerEvents:"none",zIndex:"0",opacity:"1"
    });
    hero.insertBefore(canvas,hero.firstChild);
    Array.from(hero.children).forEach(function(child){
      if(child!==canvas){child.style.position="relative";child.style.zIndex="1";}
    });
    var ctx=canvas.getContext("2d");
    if(!ctx) return;
    var w=0,h=0,dpr=1,particles=[],raf=0;
    var dark=hero.closest("body").classList.contains("case-studies-index") ||
             hero.closest("body").classList.contains("ds8-blog-index");
    var count=window.innerWidth<650?46:88;
    function rand(a,b){return a+Math.random()*(b-a);}
    function resize(){
      var rect=hero.getBoundingClientRect();
      w=Math.max(1,rect.width);h=Math.max(1,rect.height);
      dpr=Math.min(window.devicePixelRatio||1,1.5);
      canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
      particles=Array.from({length:count},function(){
        return {x:rand(w*.43,w*1.02),y:rand(0,h),r:rand(.7,1.8),vx:rand(-.12,.12),vy:rand(-.12,.12),a:rand(.32,.8),phase:rand(0,Math.PI*2)};
      });
      draw(0);
    }
    function draw(t){
      ctx.clearRect(0,0,w,h);
      var cyan=dark?"105,224,248":"32,130,195";
      var blue=dark?"75,157,244":"55,145,205";
      for(var k=0;k<3;k++){
        var y=h*(.28+k*.22);
        ctx.beginPath();
        ctx.moveTo(w*.43,y);
        ctx.bezierCurveTo(w*.58,y-h*.20,w*.70,y+h*.26,w*1.04,y-h*.02);
        ctx.strokeStyle="rgba("+blue+","+(dark?.25:.17)+")";
        ctx.lineWidth=dark?1.15:1;
        ctx.stroke();
        var px=w*(.43+.57*((t/9500+k*.29)%1));
        var py=y-h*.12*Math.sin((px/w)*Math.PI*2+k);
        ctx.beginPath();ctx.arc(px,py,dark?2:1.6,0,Math.PI*2);
        ctx.fillStyle="rgba("+cyan+","+(dark?.85:.68)+")";ctx.fill();
      }
      particles.forEach(function(p){
        p.x+=p.vx;p.y+=p.vy;
        if(p.x<w*.40||p.x>w*1.04)p.vx*=-1;
        if(p.y<0||p.y>h)p.vy*=-1;
        var pulse=.72+.28*Math.sin(t/1200+p.phase);
        ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
        ctx.fillStyle="rgba("+cyan+","+(p.a*pulse*(dark?1:.82))+")";ctx.fill();
      });
      for(var i=0;i<particles.length;i+=3){
        var a=particles[i];
        for(var j=i+1;j<Math.min(i+5,particles.length);j++){
          var b=particles[j],dx=a.x-b.x,dy=a.y-b.y,dist=Math.sqrt(dx*dx+dy*dy);
          if(dist<75){
            ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);
            ctx.strokeStyle="rgba("+blue+","+((1-dist/75)*(dark?.19:.11))+")";
            ctx.lineWidth=.7;ctx.stroke();
          }
        }
      }
    }
    function frame(now){draw(now);raf=requestAnimationFrame(frame);}
    resize();
    if(!reduce) raf=requestAnimationFrame(frame);
    if("ResizeObserver" in window){new ResizeObserver(function(){resize();}).observe(hero);}
    else window.addEventListener("resize",resize,{passive:true});
    document.addEventListener("visibilitychange",function(){
      if(document.hidden){cancelAnimationFrame(raf);raf=0;}
      else if(!reduce&&!raf)raf=requestAnimationFrame(frame);
    });
  });
})();