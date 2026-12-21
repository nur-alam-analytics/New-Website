/* Nuralam Analytics | restrained hero data visual
   Minimal chart texture: calm, low-contrast bars with only subtle movement. */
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
  var canvas=document.createElement("canvas");canvas.className="na-hero-data-canvas";canvas.setAttribute("aria-hidden","true");
  Object.assign(canvas.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block",pointerEvents:"none",zIndex:"1"});
  hero.insertBefore(canvas,hero.firstChild);
  Array.prototype.forEach.call(hero.children,function(el){if(el!==canvas){if(!el.style.position)el.style.position="relative";el.style.zIndex="2";}});
  var ctx=canvas.getContext("2d");if(!ctx)return;
  var w=1,h=1,dpr=1,raf=0,visible=true,bars=[];
  function build(){bars=[];for(var i=0;i<12;i++)bars.push({height:.25+(.58*Math.abs(Math.sin(i*1.17))),phase:i*.72});}
  function draw(ms){
    var t=ms*.001;ctx.clearRect(0,0,w,h);
    var chartW=Math.min(w*.43,520),left=w-chartW-w*.055,base=h*.82,barW=Math.max(7,Math.min(19,chartW*.025));
    var gap=(chartW-bars.length*barW)/(bars.length-1);
    ctx.beginPath();ctx.moveTo(left,base);ctx.lineTo(left+chartW,base);ctx.strokeStyle="rgba(75,105,145,.16)";ctx.lineWidth=1;ctx.stroke();
    bars.forEach(function(b,i){
      var variation=reduce?0:Math.sin(t*.55+b.phase)*.045,height=h*(.19+b.height*.31+variation),x=left+i*(barW+gap),y=base-height;
      ctx.fillStyle=i===bars.length-1?"rgba(241,107,75,.48)":"rgba(55,105,166,.34)";ctx.fillRect(x,y,barW,height);
    });
    ctx.beginPath();
    for(var p=0;p<=40;p++){var q=p/40,px=left+q*chartW,py=h*(.39-.075*Math.sin(q*4.6)-.045*q);if(p===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);}
    ctx.strokeStyle="rgba(55,105,166,.38)";ctx.lineWidth=1.8;ctx.stroke();
    if(!reduce&&visible&&!document.hidden)raf=requestAnimationFrame(draw);
  }
  function resize(){var r=hero.getBoundingClientRect();w=Math.max(1,r.width);h=Math.max(1,r.height);dpr=Math.min(window.devicePixelRatio||1,1.5);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);build();draw(0);}
  function stop(){if(raf)cancelAnimationFrame(raf);raf=0;}
  function start(){if(!reduce&&visible&&!raf&&!document.hidden)raf=requestAnimationFrame(draw);}
  if("IntersectionObserver"in window){var io=new IntersectionObserver(function(entries){visible=entries[0].isIntersecting;if(visible)start();else stop();},{threshold:0});io.observe(hero);}
  if("ResizeObserver"in window)new ResizeObserver(resize).observe(hero);else window.addEventListener("resize",resize,{passive:true});
  document.addEventListener("visibilitychange",function(){if(document.hidden)stop();else start();});
  resize();start();
})();