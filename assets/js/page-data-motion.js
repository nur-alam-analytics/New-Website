/* Nuralam Analytics | refined customer & revenue intelligence visual */
(function(){
  "use strict";
  if(window.__naDataVisualsLoaded)return;
  window.__naDataVisualsLoaded=true;

  var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var selectors=["main > .ds8-hero","main > .ds8-services-hero","main > .hero","main > .blog-hero","main > .article-hero","main > .rr-hero","main > .hero-card","main > .ds8-pricing-hero","main > .contact-hero","main > .article-intro","main > section:first-of-type","main > .wrap:first-child"];
  var hero=null;
  for(var i=0;i<selectors.length&&!hero;i++)hero=document.querySelector(selectors[i]);
  if(!hero)return;

  var isHome=document.body.classList.contains("ds8-home");
  var journey=hero.querySelector(".hero-journey");
  /* The four-stage journey is homepage-only. Do not inject the old repeat-purchase canvas on interior pages. */
  if(!isHome)return;
  if(isHome&&journey){
    var stages=Array.prototype.slice.call(journey.querySelectorAll(".journey-stage"));
    var progress=Array.prototype.slice.call(journey.querySelectorAll(".journey-progress i"));
    var active=0,timer=null,visible=true;
    function activate(next){
      active=next%stages.length;
      stages.forEach(function(stage,i){
        var on=i===active;
        stage.classList.toggle("is-active",on);
        stage.setAttribute("aria-hidden",on?"false":"true");
      });
      progress.forEach(function(dot,i){dot.classList.toggle("is-active",i===active);});
    }
    function stop(){if(timer){clearInterval(timer);timer=null;}}
    function start(){if(!reduce&&visible&&!document.hidden&&!timer)timer=setInterval(function(){activate(active+1);},3600);}
    if("IntersectionObserver"in window){
      var observer=new IntersectionObserver(function(entries){visible=entries[0].isIntersecting;if(visible)start();else stop();},{threshold:0});
      observer.observe(hero);
    }
    document.addEventListener("visibilitychange",function(){if(document.hidden)stop();else start();});
    activate(0);start();
    return;
  }

  var oldCanvas=hero.querySelector(".hero-particle-canvas,.na-hero-data-canvas");
  if(oldCanvas)oldCanvas.remove();
  hero.classList.add("na-hero-data-motion");
  if(!hero.style.position)hero.style.position="relative";
  hero.style.isolation="isolate";

  var canvas=document.createElement("canvas");
  canvas.className="na-hero-data-canvas";
  canvas.setAttribute("aria-hidden","true");
  Object.assign(canvas.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block",pointerEvents:"none",zIndex:"1"});
  hero.insertBefore(canvas,hero.firstChild);
  Array.prototype.forEach.call(hero.children,function(el){
    if(el!==canvas){if(!el.style.position)el.style.position="relative";el.style.zIndex="2";}
  });

  var ctx=canvas.getContext("2d");
  if(!ctx)return;
  var w=1,h=1,dpr=1,raf=0,visible=true,startTime=0;
  var values=[.34,.48,.41,.58,.52,.68,.57,.73,.65,.82,.72,.91];

  function rounded(x,y,width,height,r){
    r=Math.min(r,width/2,height/2);
    ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+width,y,x+width,y+height,r);
    ctx.arcTo(x+width,y+height,x,y+height,r);ctx.arcTo(x,y+height,x,y,r);
    ctx.arcTo(x,y,x+width,y,r);ctx.closePath();
  }
  function label(text,x,y,size,color,weight){
    ctx.font=(weight||600)+" "+size+"px Inter, Arial, sans-serif";
    ctx.fillStyle=color;ctx.fillText(text,x,y);
  }
  function draw(ms){
    var elapsed=reduce?1:Math.min(1,(ms-startTime)/1050);
    var reveal=1-Math.pow(1-elapsed,3);
    var t=ms*.001;
    ctx.clearRect(0,0,w,h);

    /* A single dashboard card gives the chart a deliberate visual home. */
    var compact=w<760;
    var cardW=Math.min(w*(compact?.84:.405),compact?420:470);
    var cardH=Math.min(h*(compact?.43:.75),compact?210:390);
    var left=compact?(w-cardW)/2:w-cardW-w*.055;
    var top=compact?h-cardH-h*.045:(h-cardH)/2;
    if(compact&&h<390){cardH=Math.min(h*.34,150);top=h-cardH-10;}
    var pad=compact?17:23;
    ctx.save();
    ctx.shadowColor="rgba(3,15,32,.20)";
    ctx.shadowBlur=compact?12:28;
    ctx.shadowOffsetY=compact?4:12;
    rounded(left,top,cardW,cardH,9);
    ctx.fillStyle="rgba(255,255,255,.965)";ctx.fill();
    ctx.restore();

    rounded(left,top,cardW,cardH,9);
    ctx.strokeStyle="rgba(210,220,232,.95)";ctx.lineWidth=1;ctx.stroke();

    label("CUSTOMER & REVENUE",left+pad,top+pad+2,compact?8:9,"#64748b",750);
    label("Repeat-purchase patterns",left+pad,top+pad+(compact?23:28),compact?12:16,"#142944",700);
    /* Compact insight tags */
    var tagY=top+pad+(compact?39:51);
    var tagGap=8,tagW=(cardW-pad*2-tagGap)/2,tagH=compact?23:29;
    [["COHORT VIEW","#eaf1f8"],["CUSTOMER VALUE","#fff0eb"]].forEach(function(item,j){
      var tx=left+pad+j*(tagW+tagGap);
      rounded(tx,tagY,tagW,tagH,4);ctx.fillStyle=item[1];ctx.fill();
      label(item[0],tx+8,tagY+(compact?15:19),compact?7:8,j===0?"#355779":"#a94e35",750);
    });

    var chartTop=tagY+tagH+(compact?15:22);
    var base=top+cardH-(compact?25:38);
    var chartLeft=left+pad,chartRight=left+cardW-pad,chartW=chartRight-chartLeft;
    var chartH=Math.max(35,base-chartTop);
    ctx.lineWidth=1;ctx.setLineDash([2,5]);ctx.strokeStyle="rgba(100,123,151,.17)";
    for(var g=0;g<4;g++){
      var gy=chartTop+chartH*(g/3);
      ctx.beginPath();ctx.moveTo(chartLeft,gy);ctx.lineTo(chartRight,gy);ctx.stroke();
    }
    ctx.setLineDash([]);

    var barGap=compact?5:7;
    var barW=Math.max(5,(chartW-barGap*(values.length-1))/values.length);
    var points=[];
    values.forEach(function(v,j){
      var pulse=reduce?0:Math.sin(t*.55+j*.34)*.009;
      var bh=chartH*(.28+v*.55+pulse)*reveal;
      var x=chartLeft+j*(barW+barGap),y=base-bh;
      var grad=ctx.createLinearGradient(0,y,0,base);
      if(j===values.length-1){
        grad.addColorStop(0,"#f16b4b");grad.addColorStop(1,"rgba(241,107,75,.40)");
      }else{
        grad.addColorStop(0,"#4c79a8");grad.addColorStop(1,"rgba(76,121,168,.25)");
      }
      rounded(x,y,barW,bh,Math.min(4,barW*.28));ctx.fillStyle=grad;ctx.fill();
      points.push({x:x+barW/2,y:chartTop+chartH*(.45-v*.22)});
    });

    /* Smooth trend line is drawn progressively on first view. */
    var lineProgress=reduce?1:Math.min(1,elapsed*1.2);
    var segments=Math.max(2,Math.floor((points.length-1)*lineProgress));
    ctx.beginPath();
    for(var p=0;p<=segments;p++){
      var q=p/(points.length-1),px=chartLeft+q*chartW;
      var py=chartTop+chartH*(.43-.09*Math.sin(q*4.3)-.06*q);
      if(p===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);
    }
    ctx.strokeStyle="#1e5b91";ctx.lineWidth=compact?1.5:2;ctx.lineCap="round";ctx.lineJoin="round";ctx.stroke();

    if(lineProgress>=1){
      var q=.79,dx=chartLeft+q*chartW,dy=chartTop+chartH*(.43-.09*Math.sin(q*4.3)-.06*q);
      ctx.beginPath();ctx.arc(dx,dy,compact?2.5:3.5,0,Math.PI*2);
      ctx.fillStyle="#fff";ctx.fill();ctx.lineWidth=2;ctx.strokeStyle="#1e5b91";ctx.stroke();
    }

    label("JAN",chartLeft,base+(compact?14:20),compact?7:8,"#8290a2",600);
    label("DEC",chartRight-(compact?18:22),base+(compact?14:20),compact?7:8,"#8290a2",600);
    if(!reduce&&visible&&!document.hidden)raf=requestAnimationFrame(draw);
  }

  function resize(){
    var rect=hero.getBoundingClientRect();
    w=Math.max(1,rect.width);h=Math.max(1,rect.height);
    dpr=Math.min(window.devicePixelRatio||1,1.5);
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    startTime=performance.now();
    draw(startTime);
  }
  function stop(){if(raf)cancelAnimationFrame(raf);raf=0;}
  function start(){if(!reduce&&visible&&!raf&&!document.hidden)raf=requestAnimationFrame(draw);}
  if("IntersectionObserver"in window){
    var observer=new IntersectionObserver(function(entries){
      visible=entries[0].isIntersecting;
      if(visible)start();else stop();
    },{threshold:0});
    observer.observe(hero);
  }
  if("ResizeObserver"in window)new ResizeObserver(resize).observe(hero);
  else window.addEventListener("resize",resize,{passive:true});
  document.addEventListener("visibilitychange",function(){if(document.hidden)stop();else start();});
  resize();start();
})();
