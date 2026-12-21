/* Nuralam Analytics | Animated data dashboard for every page
   Colorful rising/falling bars, cohort matrix and live analytical trend.
   Decorative canvas stays inside the page hero; all copy remains in front. */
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
  Object.assign(canvas.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block",pointerEvents:"none",zIndex:"0",opacity:".92"});
  hero.insertBefore(canvas,hero.firstChild);
  Array.prototype.forEach.call(hero.children,function(el){
    if(el!==canvas){if(!el.style.position)el.style.position="relative";el.style.zIndex="1";}
  });
  var ctx=canvas.getContext("2d");if(!ctx)return;
  var w=1,h=1,dpr=1,raf=0,visible=true,bars=[],cells=[],dots=[];
  var palette=[
    [77,132,204],[44,174,190],[119,111,213],[241,107,75],
    [70,166,135],[93,105,180],[239,166,76],[70,151,190]
  ];
  function rgba(rgb,a){return "rgba("+rgb[0]+","+rgb[1]+","+rgb[2]+","+a+")";}
  function rand(a,b){return a+Math.random()*(b-a);}
  function build(){
    bars=[];cells=[];dots=[];
    for(var n=0;n<28;n++)bars.push({base:rand(.2,.82),phase:rand(0,6.28),speed:rand(.65,1.5),color:palette[n%palette.length]});
    for(var y=0;y<6;y++)for(var x=0;x<13;x++)cells.push({x:x,y:y,v:rand(.1,1),phase:rand(0,6.28),color:palette[(x+y*2)%palette.length]});
    for(var k=0;k<42;k++)dots.push({x:rand(.03,.97),y:rand(.08,.92),phase:rand(0,6.28)});
  }
  function stroke(x1,y1,x2,y2,color,width){
    ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.strokeStyle=color;ctx.lineWidth=width||1;ctx.stroke();
  }
  function draw(ms,staticFrame){
    var t=staticFrame?0:ms*.001;
    ctx.clearRect(0,0,w,h);
    var grid= w<620?42:58;
    for(var gx=0;gx<w;gx+=grid)stroke(gx,0,gx,h,"rgba(105,139,177,.075)",.65);
    for(var gy=0;gy<h;gy+=grid)stroke(0,gy,w,gy,"rgba(105,139,177,.065)",.65);

    /* Soft cohort matrix in the upper-right. */
    var cell=Math.max(4,Math.min(9,w*.009)),mx=w*.70,my=h*.12;
    cells.forEach(function(c){
      var pulse=.38+.62*(.5+.5*Math.sin(t*1.25+c.phase));
      ctx.fillStyle=rgba(c.color,.12+c.v*pulse*.32);
      ctx.fillRect(mx+c.x*(cell+4),my+c.y*(cell+4),cell,cell);
    });

    /* Colorful animated bar chart. Every column rises and falls independently. */
    var bw=Math.max(5,Math.min(13,w*.014)),gap=Math.max(4,bw*.58);
    var chartWidth=28*(bw+gap),bx=Math.max(w*.43,w-chartWidth-w*.035),base=h*.84;
    var maxHeight=Math.min(h*.58,300);
    bars.forEach(function(b,i){
      var wave=.5+.5*Math.sin(t*b.speed+b.phase);
      var wave2=.5+.5*Math.sin(t*.62+b.phase*1.7);
      var height=maxHeight*(.20+b.base*.48+wave*.30+wave2*.14);
      var x=bx+i*(bw+gap),y=base-height;
      var alpha=.86+.10*wave;
      var grad=ctx.createLinearGradient(0,y,0,base);
      grad.addColorStop(0,rgba(b.color,alpha));
      grad.addColorStop(1,rgba(b.color,.24));
      ctx.fillStyle=grad;
      ctx.fillRect(x,y,bw,height);
      ctx.fillStyle=rgba(b.color,.75);
      ctx.fillRect(x,y,bw,2);
      if(i%4===0)stroke(x+bw/2,base+5,x+bw/2,base+10,rgba(b.color,.36),1);
    });
    stroke(bx-8,base,w*.985,base,"rgba(120,151,183,.34)",1);

    /* Second, smaller bar series to create a layered dashboard feel. */
    var sx=w*.055,sy=h*.76,smallW=Math.max(4,Math.min(8,w*.008)),smallGap=smallW*.8;
    for(var s=0;s<14;s++){
      var phase=s*.83,amp=.5+.5*Math.sin(t*1.1+phase);
      var sh=h*(.055+.15*amp),color=palette[(s+3)%palette.length];
      ctx.fillStyle=rgba(color,.28+.18*amp);
      ctx.fillRect(sx+s*(smallW+smallGap),sy-sh,smallW,sh);
    }

    /* Smooth live trend line and moving orange signal point. */
    var left=w*.055,right=w*.97,top=h*.20,bottom=h*.67;
    ctx.beginPath();
    for(var j=0;j<=110;j++){
      var q=j/110;
      var val=.53-.20*q-.085*Math.sin(q*5.4+t*.8)-.035*Math.sin(q*14-t*.55);
      var px=left+q*(right-left),py=top+val*(bottom-top);
      if(j===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);
    }
    ctx.strokeStyle="rgba(54,126,194,.92)";ctx.lineWidth=2.4;ctx.stroke();
    var q=.08+((t*.075)%1)*.84;
    var val=.53-.20*q-.085*Math.sin(q*5.4+t*.8)-.035*Math.sin(q*14-t*.55);
    var px=left+q*(right-left),py=top+val*(bottom-top);
    ctx.beginPath();ctx.arc(px,py,4,0,Math.PI*2);ctx.fillStyle="rgba(241,107,75,.98)";ctx.fill();
    ctx.beginPath();ctx.arc(px,py,11,0,Math.PI*2);ctx.strokeStyle="rgba(241,107,75,.34)";ctx.lineWidth=1.4;ctx.stroke();

    /* Floating observations with very fine connections. */
    dots.forEach(function(p,i){
      var x=p.x*w,y=p.y*h,alpha=.12+.13*(.5+.5*Math.sin(t+p.phase));
      ctx.beginPath();ctx.arc(x,y,1.35,0,Math.PI*2);ctx.fillStyle="rgba(65,132,190,"+(alpha*.95)+")";ctx.fill();
      if(i%6===0){var n=dots[(i+9)%dots.length];stroke(x,y,n.x*w,n.y*h,"rgba(108,151,194,.09)",.7);}
    });
    if(!staticFrame){
      var scan=((t*.10)%1)*w,grad=ctx.createLinearGradient(scan-34,0,scan+34,0);
      grad.addColorStop(0,"rgba(241,107,75,0)");grad.addColorStop(.5,"rgba(241,107,75,.07)");grad.addColorStop(1,"rgba(241,107,75,0)");
      ctx.fillStyle=grad;ctx.fillRect(scan-34,0,68,h);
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