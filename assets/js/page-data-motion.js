/* Nuralam Analytics | Site-wide analytical hero visualisation
   Animated bars, cohort heatmaps, retention curves and forecast signals.
   Canvas is decorative only: page content remains readable and interactive. */
(function(){
  "use strict";
  if(window.__naDataVisualsLoaded)return;
  window.__naDataVisualsLoaded=true;
  var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var selectors=[
    "main > .ds8-hero","main > .ds8-services-hero","main > .hero",
    "main > .blog-hero","main > .article-hero","main > .rr-hero",
    "main > .hero-card","main > .ds8-pricing-hero","main > .contact-hero",
    "main > .article-intro","main > section:first-of-type",
    "main > .wrap:first-child"
  ];
  var hero=null;
  for(var i=0;i<selectors.length&&!hero;i++)hero=document.querySelector(selectors[i]);
  if(!hero)return;
  var old=hero.querySelector(".hero-particle-canvas,.na-hero-data-canvas");
  if(old)old.remove();
  hero.classList.add("na-hero-data-motion");
  if(!hero.style.position)hero.style.position="relative";
  hero.style.isolation="isolate";
  var canvas=document.createElement("canvas");
  canvas.className="na-hero-data-canvas";
  canvas.setAttribute("aria-hidden","true");
  Object.assign(canvas.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block",pointerEvents:"none",zIndex:"0",opacity:".32"});
  hero.insertBefore(canvas,hero.firstChild);
  Array.prototype.forEach.call(hero.children,function(el){
    if(el!==canvas){if(!el.style.position)el.style.position="relative";el.style.zIndex="1";}
  });
  var ctx=canvas.getContext("2d");if(!ctx)return;
  var w=1,h=1,dpr=1,raf=0,visible=true;
  var bars=[],cells=[],points=[];
  var blue="rgba(105,151,194,",orange="rgba(241,107,75,";
  function rand(a,b){return a+Math.random()*(b-a);}
  function build(){
    bars=[];cells=[];points=[];
    for(var n=0;n<18;n++)bars.push({v:rand(.18,.88),p:rand(0,6.28)});
    for(var y=0;y<6;y++)for(var x=0;x<12;x++)cells.push({x:x,y:y,v:rand(.08,.95),p:rand(0,6.28)});
    for(var k=0;k<34;k++)points.push({x:rand(.04,.96),y:rand(.12,.88),p:rand(0,6.28)});
  }
  function line(x1,y1,x2,y2,a,width,color){
    ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.strokeStyle=(color||blue)+a+")";ctx.lineWidth=width||1;ctx.stroke();
  }
  function draw(ms,staticFrame){
    var t=staticFrame?0:ms*.00035;
    ctx.clearRect(0,0,w,h);
    var step=w<600?38:52;
    for(var gx=0;gx<w;gx+=step)line(gx,0,gx,h,.035,.6);
    for(var gy=0;gy<h;gy+=step)line(0,gy,w,gy,.03,.6);
    /* Cohort heatmap, upper-right. */
    var cellSize=Math.max(3,Math.min(8,w*.009)),mx=w*.69,my=h*.13;
    cells.forEach(function(c){
      var pulse=.72+.28*Math.sin(t*1.7+c.p);
      ctx.fillStyle=blue+(c.v*pulse*.24)+")";
      ctx.fillRect(mx+c.x*(cellSize+4),my+c.y*(cellSize+4),cellSize,cellSize);
    });
    /* Animated bar chart, right side, with a highlighted current period. */
    var bx=w*.68,by=h*.83,bw=Math.max(3,Math.min(9,w*.012)),gap=Math.max(4,bw*.8);
    bars.forEach(function(b,i){
      var height=(h*.12+h*.22*b.v)*(.91+.09*Math.sin(t*1.25+b.p));
      var x=bx+i*(bw+gap);
      ctx.fillStyle=(i===12?orange:blue)+(i===12?".62)":".25)");
      ctx.fillRect(x,by-height,bw,height);
      if(i%3===0)line(x,by+5,x,by+9,.16,.7);
    });
    line(bx-5,by,w*.98,by,.18,.8);
    /* Retention / revenue trend curve. */
    var lx=w*.06,rx=w*.95,top=h*.24,bottom=h*.70;
    ctx.beginPath();
    for(var j=0;j<=100;j++){
      var q=j/100;
      var val=.56-.22*q-.075*Math.sin(q*5.8+t*1.3)-.025*Math.sin(q*15-t*.7);
      var px=lx+q*(rx-lx),py=top+val*(bottom-top);
      if(j===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);
    }
    ctx.strokeStyle=blue+".36)";ctx.lineWidth=1.5;ctx.stroke();
    var q=.12+((t*.065)%1)*.78;
    var val=.56-.22*q-.075*Math.sin(q*5.8+t*1.3)-.025*Math.sin(q*15-t*.7);
    var sx=lx+q*(rx-lx),sy=top+val*(bottom-top);
    ctx.beginPath();ctx.arc(sx,sy,3.2,0,Math.PI*2);ctx.fillStyle=orange+".95)";ctx.fill();
    ctx.beginPath();ctx.arc(sx,sy,9,0,Math.PI*2);ctx.strokeStyle=orange+".25)";ctx.lineWidth=1;ctx.stroke();
    /* Data observations and subtle connecting paths. */
    points.forEach(function(p,i){
      var x=p.x*w,y=p.y*h,alpha=.14+.12*(.5+.5*Math.sin(t*1.3+p.p));
      ctx.beginPath();ctx.arc(x,y,1.2,0,Math.PI*2);ctx.fillStyle=blue+alpha+")";ctx.fill();
      if(i%5===0){var n=points[(i+7)%points.length];line(x,y,n.x*w,n.y*h,.055,.65);}
    });
    /* Soft moving scan across the chart area. */
    if(!staticFrame){
      var scan=((t*.13)%1)*w,grad=ctx.createLinearGradient(scan-28,0,scan+28,0);
      grad.addColorStop(0,"rgba(241,107,75,0)");grad.addColorStop(.5,"rgba(241,107,75,.045)");grad.addColorStop(1,"rgba(241,107,75,0)");
      ctx.fillStyle=grad;ctx.fillRect(scan-28,0,56,h);
    }
    if(!staticFrame&&visible&&!reduce&&!document.hidden)raf=requestAnimationFrame(draw);
  }
  function resize(){
    var r=hero.getBoundingClientRect();w=Math.max(1,r.width);h=Math.max(1,r.height);
    dpr=Math.min(window.devicePixelRatio||1,1.5);
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);build();draw(0,true);
  }
  function stop(){if(raf)cancelAnimationFrame(raf);raf=0;}
  function start(){if(!reduce&&visible&&!raf&&!document.hidden)raf=requestAnimationFrame(draw);}
  if("IntersectionObserver"in window){
    var io=new IntersectionObserver(function(entries){visible=entries[0].isIntersecting;if(visible)start();else stop();},{threshold:0});
    io.observe(hero);
  }
  if("ResizeObserver"in window)new ResizeObserver(resize).observe(hero);
  else window.addEventListener("resize",resize,{passive:true});
  document.addEventListener("visibilitychange",function(){if(document.hidden)stop();else start();});
  resize();if(!reduce)start();
})();