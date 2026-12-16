(() => {
  const root = document.querySelector('.growth-dashboard');
  if (!root || root.dataset.questionStoryReady === 'true') return;
  const heading = root.querySelector('.gd-chart-heading');
  const eyebrow = heading && heading.querySelector('span');
  const title = heading && heading.querySelector('strong');
  const label = heading && heading.querySelector('em');
  const stages = Array.from(root.querySelectorAll('.gd-storyline span'));
  const plot = root.querySelector('.gd-retention-plot');
  if (!heading || !eyebrow || !title || !label || !plot || stages.length !== 4) return;

  const axis = (yLabels, xLabels) => {
    const ys = [22,66,110,154,198];
    let out = '<g class="story-grid">';
    ys.forEach(y => { out += '<path d="M58 '+y+'H600"/>'; });
    out += '</g><path class="story-axis" d="M58 22V198H600"/><g class="story-axis-labels">';
    yLabels.forEach((v,i) => { out += '<text x="48" y="'+(ys[i]+4)+'" text-anchor="end">'+v+'</text>'; });
    const xs = [58,166,274,382,490,598];
    xLabels.forEach((v,i) => { out += '<text x="'+xs[i]+'" y="222" text-anchor="middle">'+v+'</text>'; });
    return out + '</g>';
  };
  // Line charts stay clean and continuous: do not add circular point markers.
  const dots = () => '';
  const scenes = [
    {
      kicker:'01 / RETENTION',question:'Which customers come back?',label:'RETENTION BY COHORT',
      legend:[['#ff9142','COHORT A'],['#a88cff','COHORT B'],['#d9dce3','COHORT C']],
      aria:'Three smooth customer cohort retention curves declining across six months.',
      svg:axis(['100%','75%','50%','25%','0%'],['M0','M1','M2','M3','M4','M5'])+
      '<path class="story-area" d="M58 22 C95 31 128 45 166 60 S238 83 274 91 S346 111 382 120 S454 139 490 146 S562 159 598 166 L598 198H58Z"/>'+
      '<path class="story-line line-a" d="M58 22 C98 37 132 54 166 65 S238 84 274 94 S346 105 382 112 S454 128 490 135 S562 146 598 151"/>'+
      '<path class="story-line line-b" d="M58 22 C98 49 132 70 166 82 S238 86 274 88 S346 109 382 122 S454 124 490 127 S562 147 598 158"/>'+
      '<path class="story-line line-c" d="M58 22 C98 31 132 44 166 52 S238 87 274 105 S346 98 382 101 S454 132 490 149 S562 166 598 177"/>'+
      dots([[58,22],[166,65],[274,94],[382,112],[490,135],[598,151]],'#ff9142',1.8)+
      dots([[58,22],[166,82],[274,88],[382,122],[490,127],[598,158]],'#65c9df',1.8)+
      dots([[58,22],[166,52],[274,105],[382,101],[490,149],[598,177]],'#e7d49c',1.8)
    },
    {
      kicker:'02 / CUSTOMER VALUE',question:'Which customers become more valuable?',label:'CUSTOMER LIFETIME VALUE',
      legend:[['#ff9142','HIGH'],['#a88cff','STEADY'],['#d9dce3','EMERGING']],
      aria:'Three rising customer value trajectories over a twelve-month period.',
      svg:axis(['$600','$450','$300','$150','$0'],['M0','M2','M4','M6','M8','M12'])+
      '<path class="story-area" d="M58 192 C105 180 130 152 166 139 S235 110 274 91 S345 69 382 58 S455 43 490 35 S560 27 598 22 L598 198H58Z"/>'+
      '<path class="story-line line-a" d="M58 192 C105 180 130 152 166 139 S235 110 274 91 S345 69 382 58 S455 43 490 35 S560 27 598 22"/>'+
      '<path class="story-line line-b" d="M58 192 C100 186 132 175 166 164 S236 147 274 133 S344 119 382 108 S452 95 490 84 S560 73 598 62"/>'+
      '<path class="story-line line-c" d="M58 192 C102 188 132 184 166 176 S236 167 274 154 S344 147 382 136 S452 129 490 119 S560 111 598 101"/>'+
      dots([[58,192],[166,139],[274,91],[382,58],[490,35],[598,22]],'#ff9142')+
      dots([[58,192],[166,164],[274,133],[382,108],[490,84],[598,62]],'#65c9df')+
      dots([[58,192],[166,176],[274,154],[382,136],[490,119],[598,101]],'#e7d49c')
    },
    {
      kicker:'03 / REPEAT REVENUE',question:'Where does repeat revenue weaken?',label:'MONTHLY REVENUE MIX',
      legend:[['#ff9142','REPEAT REVENUE'],['#a88cff','FIRST-TIME REVENUE']],
      aria:'Grouped monthly bars comparing repeat-purchase revenue with first-time customer revenue across six months.',
      svg:axis(['$120k','$90k','$60k','$30k','$0'],['JAN','FEB','MAR','APR','MAY','JUN'])+
      '<g class="story-bars">'+
      '<rect class="story-bar story-bar-repeat" x="76" y="136" width="23" height="62" rx="3"/><rect class="story-bar story-bar-first" x="103" y="83" width="23" height="115" rx="3"/>'+
      '<rect class="story-bar story-bar-repeat" x="166" y="142" width="23" height="56" rx="3"/><rect class="story-bar story-bar-first" x="193" y="89" width="23" height="109" rx="3"/>'+
      '<rect class="story-bar story-bar-repeat" x="256" y="126" width="23" height="72" rx="3"/><rect class="story-bar story-bar-first" x="283" y="96" width="23" height="102" rx="3"/>'+
      '<rect class="story-bar story-bar-repeat" x="346" y="116" width="23" height="82" rx="3"/><rect class="story-bar story-bar-first" x="373" y="101" width="23" height="97" rx="3"/>'+
      '<rect class="story-bar story-bar-repeat" x="436" y="121" width="23" height="77" rx="3"/><rect class="story-bar story-bar-first" x="463" y="111" width="23" height="87" rx="3"/>'+
      '<rect class="story-bar story-bar-repeat" x="526" y="104" width="23" height="94" rx="3"/><rect class="story-bar story-bar-first" x="553" y="118" width="23" height="80" rx="3"/>'+
      '</g>'
    },
    {
      kicker:'04 / SEGMENTS',question:'Which customer groups need attention?',label:'CUSTOMER SEGMENTS',
      legend:[['#ff9142','HIGH VALUE'],['#a88cff','MID VALUE'],['#d9dce3','AT RISK']],
      aria:'Customer segment map comparing purchase frequency and customer value.',
      svg:'<g class="story-grid"><path d="M58 22H600M58 66H600M58 110H600M58 154H600M58 198H600"/><path d="M166 22V198M274 22V198M382 22V198M490 22V198"/></g>'+
      '<path class="story-axis" d="M58 22V198H600"/>'+
      '<g class="story-axis-labels"><text x="48" y="26" text-anchor="end">HIGH</text><text x="48" y="202" text-anchor="end">LOW</text><text x="58" y="222" text-anchor="middle">LOW</text><text x="598" y="222" text-anchor="middle">HIGH</text><text x="330" y="237" text-anchor="middle">PURCHASE FREQUENCY →</text><text x="12" y="112" transform="rotate(-90 12 112)" text-anchor="middle">CUSTOMER VALUE →</text></g>'+
      '<g class="story-bubbles"><circle cx="465" cy="48" r="19" class="bubble-a"/><circle cx="520" cy="72" r="13" class="bubble-a"/><circle cx="420" cy="84" r="10" class="bubble-a"/><circle cx="300" cy="92" r="15" class="bubble-b"/><circle cx="350" cy="122" r="11" class="bubble-b"/><circle cx="250" cy="110" r="9" class="bubble-b"/><circle cx="130" cy="156" r="15" class="bubble-c"/><circle cx="190" cy="174" r="10" class="bubble-c"/><circle cx="105" cy="122" r="8" class="bubble-c"/><circle cx="395" cy="155" r="7" class="bubble-b"/><circle cx="555" cy="115" r="8" class="bubble-a"/></g>'
    }
  ];
  root.dataset.questionStoryReady = 'true';
  root.classList.add('gd-question-story');
  const controls = document.createElement('div');
  controls.className = 'gd-story-controls';
  let controlsHTML = '<button class="gd-story-arrow" type="button" data-step="-1" aria-label="Previous question">←</button><div class="gd-story-progress" role="group" aria-label="Choose an analytics question">';
  scenes.forEach((scene,i)=>{ controlsHTML += '<button type="button" class="gd-story-step'+(i===0?' is-active':'')+'" data-index="'+i+'" aria-label="Show question '+(i+1)+'" aria-current="'+(i===0?'step':'false')+'"><span></span></button>'; });
  controls.innerHTML = controlsHTML+'</div><span class="gd-story-count" aria-live="polite">01 <i>/</i> 04</span><button class="gd-story-arrow" type="button" data-step="1" aria-label="Next question">→</button>';
  plot.insertAdjacentElement('afterend',controls);
  let current=0;
  let timer;
  const render=(index)=>{
    current=(index+scenes.length)%scenes.length;
    const scene=scenes[current];
    root.classList.add('is-transitioning');
    eyebrow.textContent=scene.kicker;
    title.textContent=scene.question;
    label.textContent=scene.label;
    plot.setAttribute('aria-label',scene.aria);
    plot.innerHTML='<defs><linearGradient id="retention-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9142" stop-opacity=".14"/><stop offset="1" stop-color="#ff9142" stop-opacity="0"/></linearGradient></defs>'+scene.svg;
    stages.forEach((stage,i)=>{stage.classList.toggle('is-active',i===current);stage.setAttribute('aria-current',i===current?'step':'false');});
    plot.querySelectorAll('.story-line').forEach(path=>{try{const length=path.getTotalLength();path.style.setProperty('--path-length',length);path.classList.add('is-drawing');}catch(e){}});
    plot.querySelectorAll('.story-bubbles circle').forEach((bubble,i)=>{bubble.style.animationDelay=(i*45)+'ms';});
    plot.querySelectorAll('.story-bar').forEach((bar,i)=>{bar.style.animationDelay=(i*55)+'ms';});
    controls.querySelectorAll('.gd-story-step').forEach((button,i)=>{
      button.classList.toggle('is-active',i===current);
      button.setAttribute('aria-current',i===current?'step':'false');
    });
    controls.querySelector('.gd-story-count').innerHTML=String(current+1).padStart(2,'0')+' <i>/</i> 04';
    window.requestAnimationFrame(()=>root.classList.remove('is-transitioning'));
  };
  const stop=()=>window.clearInterval(timer);
  // Keep the four chart scenes cycling in sequence; pause only while the page is hidden.
  const start=()=>{stop();if(!document.hidden)timer=window.setInterval(()=>render(current+1),8500);};
  controls.addEventListener('click',(event)=>{
    const step=event.target.closest('[data-index]');
    const arrow=event.target.closest('[data-step]');
    if(step)render(Number(step.dataset.index));
    if(arrow)render(current+Number(arrow.dataset.step));
    start();
  });
    document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
  render(0);
  start();
})();