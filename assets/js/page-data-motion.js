/* Nuralam Analytics | premium revenue analytics hero visual */
(function(){
  "use strict";
  if(window.__naDataVisualsLoaded)return;
  window.__naDataVisualsLoaded=true;
  var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var selectors=["main > .ds8-hero","main > .ds8-services-hero","main > .hero","main > .blog-hero","main > .article-hero","main > .rr-hero","main > .hero-card","main > .ds8-pricing-hero","main > .contact-hero","main > .article-intro","main > section:first-of-type","main > .wrap:first-child"];
  var hero=null;
  for(var i=0;i<selectors.length&&!hero;i++)hero=document.querySelector(selectors[i]);
  if(!hero)return;
  var old=hero.querySelector(".hero-particle-canvas,.na-hero-data-canvas");if(old)old.remove();
  hero.classList.add("na-hero-data-motion");
  if(!hero.style.position)hero.style.position="relative";
  hero.style.isolation="isolate";
  var canvas=document.createElement("canvas");
  canvas.className="na-hero-data-canvas";canvas.setAttribute("aria-hidden","true");
  Object.assign(canvas.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block",pointerEvents:"none",zIndex:"1"});
  hero.insertBefore(canvas,hero.firstChild);
  Array.prototype.forEach.call(hero.children,function(el){if(el!==canvas){if(!el.style.position)el.style.position="relative";el.style.zIndex="2";}});
  var ctx=canvas.getContext("2d");if(!ctx)return;
  var w=1,h=1,dpr=1,raf=0,visible=true;
  var values=[.38,.52,.45,.64,.56,.73,.61,.78,.69,.86,.76,.96];
  function roundRect(x,y,width,height,r){
    r=Math.min(r,width/2,height/2);
    ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+width,y,x+width,y+height,r);
    ctx.arcTo(x+width,y+height,x,y+height,r);ctx.arcTo(x,y+height,x,y,r);
    ctx.arcTo(x,y,x+width,y,r);ctx.closePath();
  }
  function draw(ms){
    var t=ms*.001;ctx.clearRect(0,0,w,h);
    var chartW=Math.min(w*.43,520),left=w-chartW-w*.055,base=h*.84;
    var barW=Math.max(8,Math.min(21,chartW*.027)),gap=(chartW-values.length*barW)/(values.length-1);
    /* restrained horizontal guide lines */
    ctx.lineWidth=1;ctx.setLineDash([3,7]);ctx.strokeStyle="rgba(67,91,124,.13)";
    for(var g=0;g<4;g++){var gy=h*(.34+g*.15);ctx.beginPath();ctx.moveTo(left,gy);ctx.lineTo(left+chartW,gy);ctx.stroke();}
    ctx.setLineDash([]);
    ctx.beginPath();ctx.moveTo(left,base);ctx.lineTo(left+chartW,base);
    ctx.strokeStyle="rgba(40,63,94,.25)";ctx.lineWidth=1.15;ctx.stroke();
    values.forEach(function(v,i){
      var pulse=reduce?0:Math.sin(t*.48+i*.42)*.012;
      var bh=h*(.18+v*.34+pulse),x=left+i*(barW+gap),y=base-bh;
      var grad=ctx.createLinearGradient(0,y,0,base);
      if(i===values.length-1){grad.addColorStop(0,"rgba(241,107,75,.88)");grad.addColorStop(1,"rgba(241,107,75,.30)");}
      else{grad.addColorStop(0,"rgba(57,105,163,.76)");grad.addColorStop(1,"rgba(57,105,163,.20)");}
      ctx.fillStyle=grad;roundRect(x,y,barW,bh,Math.min(4,barW*.22));ctx.fill();
    });
    /* smooth analytical trend line */
    ctx.beginPath();
    for(var p=0;p<=48;p++){
      var q=p/48,px=left+q*chartW,py=h*(.43-.085*Math.sin(q*4.2)-.045*q);
      if(p===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);
    }
    ctx.strokeStyle="rgba(30,91,155,.58)";ctx.lineWidth=2;ctx.lineCap="round";ctx.lineJoin="round";ctx.stroke();
    if(!reduce&&visible&&!document.hidden)raf=requestAnimationFrame(draw);
  }
  function resize(){
    var r=hero.getBoundingClientRect();w=Math.max(1,r.width);h=Math.max(1,r.height);
    dpr=Math.min(window.devicePixelRatio||1,1.5);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);draw(0);
  }
  function stop(){if(raf)cancelAnimationFrame(raf);raf=0;}
  function start(){if(!reduce&&visible&&!raf&&!document.hidden)raf=requestAnimationFrame(draw);}
  if("IntersectionObserver"in window){var io=new IntersectionObserver(function(entries){visible=entries[0].isIntersecting;if(visible)start();else stop();},{threshold:0});io.observe(hero);}
  if("ResizeObserver"in window)new ResizeObserver(resize).observe(hero);else window.addEventListener("resize",resize,{passive:true});
  document.addEventListener("visibilitychange",function(){if(document.hidden)stop();else start();});
  resize();start();
})();