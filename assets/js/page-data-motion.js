/* Nuralam Analytics: restrained, data-science-led hero motion.
   Visual language: cohort matrix, model signal, trend curve and forecast bars.
   This script animates hero backgrounds only. It never hides or animates page copy. */
(function(){
  "use strict";
  var motionQuery=window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var reduce=!!(motionQuery&&motionQuery.matches);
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
  if(!hero||hero.querySelector(".hero-particle-canvas")||hero.querySelector(".na-hero-data-canvas")) return;

  hero.classList.add("na-hero-data-motion");
  if(!hero.style.position) hero.style.position="relative";
  hero.style.isolation="isolate";

  var canvas=document.createElement("canvas");
  canvas.className="na-hero-data-canvas";
  canvas.setAttribute("aria-hidden","true");
  Object.assign(canvas.style,{
    position:"absolute",inset:"0",width:"100%",height:"100%",
    display:"block",pointerEvents:"none",zIndex:"0"
  });
  hero.insertBefore(canvas,hero.firstChild);
  Array.prototype.forEach.call(hero.children,function(child){
    if(child!==canvas){child.style.position="relative";child.style.zIndex="1";}
  });

  var ctx=canvas.getContext("2d");
  if(!ctx) return;
  var w=1,h=1,dpr=1,raf=0,visible=false,phase=0;
  var nodes=[],bars=[],matrix=[];
  var navy="rgba(112,164,205,";
  var orange="rgba(241,107,75,";

  function rand(a,b){return a+Math.random()*(b-a);}
  function build(){
    nodes=[];bars=[];matrix=[];
    var count=w<620?22:38;
    for(var n=0;n<count;n++){
      nodes.push({x:rand(.04,.96),y:rand(.12,.88),r:rand(1,1.8),p:rand(0,6.28)});
    }
    for(var b=0;b<16;b++){
      bars.push({x:.62+b*.021,height:rand(.08,.36),p:rand(0,6.28)});
    }
    for(var row=0;row<5;row++){
      for(var col=0;col<10;col++){
        matrix.push({x:.045+col*.018,y:.22+row*.075,v:rand(.12,.82),p:rand(0,6.28)});
      }
    }
  }
  function resize(){
    var rect=hero.getBoundingClientRect();
    w=Math.max(1,rect.width);h=Math.max(1,rect.height);
    dpr=Math.min(window.devicePixelRatio||1,1.5);
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    build();
    draw(0,true);
  }
  function line(x1,y1,x2,y2,alpha,width){
    ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);
    ctx.strokeStyle=navy+alpha+")";ctx.lineWidth=width||1;ctx.stroke();
  }
  function draw(time,still){
    if(!ctx)return;
    var t=still?0:time*.00022;
    ctx.clearRect(0,0,w,h);

    /* Quiet analytical grid, fading before the copy area. */
    var gridStep=w<620?34:46;
    for(var gx=0;gx<w;gx+=gridStep) line(gx,0,gx,h,.055,.65);
    for(var gy=0;gy<h;gy+=gridStep) line(0,gy,w,gy,.045,.65);

    /* Cohort-style matrix: small, varied cells rather than decorative stars. */
    matrix.forEach(function(cell){
      var pulse=.72+.28*Math.sin(t*2.2+cell.p);
      var alpha=cell.v*pulse*.20;
      ctx.fillStyle=navy+alpha+")";
      ctx.fillRect(cell.x*w,cell.y*h,Math.max(2,w*.0032),Math.max(2,w*.0032));
    });

    /* Smooth trend line with one moving signal point. */
    var left=w*.04,right=w*.96,top=h*.20,bottom=h*.76;
    ctx.beginPath();
    for(var k=0;k<=100;k++){
      var x=k/100;
      var y=.53-.19*x-.055*Math.sin(x*8.4+t*1.8)-.025*Math.sin(x*18-t);
      var px=left+x*(right-left),py=top+y*(bottom-top);
      if(k===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);
    }
    ctx.strokeStyle=navy+".32)";ctx.lineWidth=1.35;ctx.stroke();

    var signalX=.18+((t*.055)%1)*.72;
    var signalY=top+(.53-.19*signalX-.055*Math.sin(signalX*8.4+t*1.8)-.025*Math.sin(signalX*18-t))*(bottom-top);
    ctx.beginPath();ctx.arc(left+signalX*(right-left),signalY,3.2,0,Math.PI*2);
    ctx.fillStyle=orange+".92)";ctx.fill();
    ctx.beginPath();ctx.arc(left+signalX*(right-left),signalY,10,0,Math.PI*2);
    ctx.strokeStyle=orange+".20)";ctx.lineWidth=1;ctx.stroke();

    /* Forecast / demand bars: restrained movement, aligned to a shared baseline. */
    var base=h*.86,barW=Math.max(2,w*.004);
    bars.forEach(function(bar,index){
      var pulse=.82+.18*Math.sin(t*1.7+bar.p);
      var bh=h*bar.height*pulse;
      var x=bar.x*w;
      ctx.fillStyle=index===10?orange+".46)":navy+".19)";
      ctx.fillRect(x,base-bh,barW,bh);
      if(index%4===0)line(x,base+5,x,base+9,.16,.7);
    });
    line(w*.60,base,w*.97,base,.16,.8);

    /* Connected observations, kept subtle and away from text. */
    nodes.forEach(function(node,index){
      var x=node.x*w,y=node.y*h;
      var pulse=.78+.22*Math.sin(t*2+node.p);
      ctx.beginPath();ctx.arc(x,y,node.r*pulse,0,Math.PI*2);
      ctx.fillStyle=navy+(.43*pulse)+")";ctx.fill();
      if(index%3===0){
        var next=nodes[(index+5)%nodes.length];
        var dx=x-next.x*w,dy=y-next.y*h;
        if(Math.sqrt(dx*dx+dy*dy)<w*.17)line(x,y,next.x*w,next.y*h,.085,.65);
      }
    });

    /* A slow scan gives the visualization life without competing with the headline. */
    if(!still){
      var scan=((t*.16)%1)*w;
      var gradient=ctx.createLinearGradient(scan-34,0,scan+34,0);
      gradient.addColorStop(0,"rgba(241,107,75,0)");
      gradient.addColorStop(.5,"rgba(241,107,75,.055)");
      gradient.addColorStop(1,"rgba(241,107,75,0)");
      ctx.fillStyle=gradient;ctx.fillRect(scan-34,0,68,h);
    }
    if(!still&&visible&&!reduce&&!document.hidden) raf=requestAnimationFrame(draw);
  }
  function stop(){if(raf)cancelAnimationFrame(raf);raf=0;}
  function start(){if(!reduce&&visible&&!raf&&!document.hidden)raf=requestAnimationFrame(draw);}
  if("IntersectionObserver" in window){
    var observer=new IntersectionObserver(function(entries){
      visible=!!entries[0].isIntersecting;
      if(visible)start();else stop();
    },{threshold:0});
    observer.observe(hero);
  }else{visible=true;}
  if("ResizeObserver" in window)new ResizeObserver(resize).observe(hero);
  else window.addEventListener("resize",resize,{passive:true});
  document.addEventListener("visibilitychange",function(){if(document.hidden)stop();else start();});
  if(motionQuery&&motionQuery.addEventListener){
    motionQuery.addEventListener("change",function(event){
      reduce=event.matches;stop();draw(0,true);start();
    });
  }
  resize();
  if(reduce)draw(0,true);else start();
})();