(function(){
  "use strict";
  var reduce=window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var sections=document.querySelectorAll("main > section");
  sections.forEach(function(section){
    if(section.querySelector(".hero-particle-canvas") || section.querySelector(".na-data-motion-canvas")) return;
    section.classList.add("na-data-motion-section");
    section.style.position="relative";
    section.style.isolation="isolate";
    var canvas=document.createElement("canvas");
    canvas.className="na-data-motion-canvas";
    canvas.setAttribute("aria-hidden","true");
    Object.assign(canvas.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block",pointerEvents:"none",zIndex:"1"});
    section.insertBefore(canvas,section.firstChild);
    Array.from(section.children).forEach(function(child){
      if(child!==canvas){child.style.position="relative";child.style.zIndex="2";}
    });
    var ctx=canvas.getContext("2d");
    if(!ctx) return;
    var w=1,h=1,dpr=1,raf=0,visible=false,particles=[],streams=[];
    var cyan="#25B9D8",blue="#347CC4",line="rgba(48,133,190,";
    function rand(a,b){return a+Math.random()*(b-a);}
    function resize(){
      var r=section.getBoundingClientRect();w=Math.max(1,r.width);h=Math.max(1,r.height);
      dpr=Math.min(window.devicePixelRatio||1,1.5);
      canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
      var n=w<650?24:w<1000?34:48;
      particles=Array.from({length:n},function(_,i){return{x:rand(0,w),y:rand(0,h),r:rand(.7,1.65),phase:rand(0,6.28),speed:rand(.08,.24),lane:i%4};});
      streams=Array.from({length:3},function(_,i){return{y:h*(.27+i*.23),phase:rand(0,6.28),speed:rand(.000025,.000055),amp:rand(.035,.075)};});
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
        for(var k=0;k<=72;k++){var p=point(k/72,st,tm);if(k===0)ctx.moveTo(p.x,p.y);else ctx.lineTo(p.x,p.y);}
        ctx.strokeStyle=line+(i===1?".19":".12")+")";ctx.lineWidth=i===1?1.25:.8;ctx.stroke();
        var t=still?.54:((tm*st.speed+i*.31)%1),q=point(t,st,tm);
        var glow=ctx.createRadialGradient(q.x,q.y,0,q.x,q.y,12);
        glow.addColorStop(0,"rgba(42,190,220,.58)");glow.addColorStop(1,"rgba(42,190,220,0)");
        ctx.fillStyle=glow;ctx.beginPath();ctx.arc(q.x,q.y,12,0,Math.PI*2);ctx.fill();
        ctx.fillStyle=cyan;ctx.beginPath();ctx.arc(q.x,q.y,1.65,0,Math.PI*2);ctx.fill();
      });
      particles.forEach(function(p,i){
        if(!still){p.x+=p.speed;if(p.x>w+3)p.x=-3;p.y+=Math.sin(tm*.00045+p.phase)*.075;}
        var pulse=.7+.3*Math.sin(tm*.001+p.phase);
        ctx.beginPath();ctx.arc(p.x,p.y,p.r*pulse,0,Math.PI*2);
        ctx.fillStyle="rgba(44,139,190,"+(.38*pulse)+")";ctx.fill();
        for(var j=i+1;j<Math.min(i+5,particles.length);j++){
          var b=particles[j],dx=p.x-b.x,dy=p.y-b.y,d=Math.sqrt(dx*dx+dy*dy);
          if(d<74){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle=line+((1-d/74)*.13)+")";ctx.lineWidth=.55;ctx.stroke();}
        }
      });
      var base=h*.91,bw=Math.max(1.5,Math.min(3.5,w*.003));
      for(var b=0;b<9;b++){
        var bh=h*(.018+.045*(.5+.5*Math.sin(tm*.00065+b*.9)));
        ctx.fillStyle="rgba(48,133,190,.13)";
        ctx.fillRect(w*(.84+b*.014),base-bh,bw,bh);
      }
      if(!still&&visible&&!reduce&&!document.hidden)raf=requestAnimationFrame(draw);
    }
    function stop(){if(raf)cancelAnimationFrame(raf);raf=0;}
    function start(){if(!reduce&&visible&&!raf&&!document.hidden)raf=requestAnimationFrame(draw);}
    var observer=new IntersectionObserver(function(entries){visible=entries[0].isIntersecting;if(visible)start();else stop();},{threshold:0});
    observer.observe(section);
    if("ResizeObserver" in window)new ResizeObserver(resize).observe(section);
    else window.addEventListener("resize",resize,{passive:true});
    document.addEventListener("visibilitychange",function(){if(document.hidden)stop();else start();});
    if(window.matchMedia){var mq=window.matchMedia("(prefers-reduced-motion: reduce)");mq.addEventListener&&mq.addEventListener("change",function(){reduce=mq.matches;stop();draw(0,true);start();});}
    resize();
  });
})();