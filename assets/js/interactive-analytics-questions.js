(() => {
  const root = document.querySelector('.growth-dashboard');
  if (!root || root.dataset.questionStoryReady === 'true') return;
  const heading = root.querySelector('.gd-chart-heading');
  const eyebrow = heading && heading.querySelector('span');
  const title = heading && heading.querySelector('strong');
  const label = heading && heading.querySelector('em');
  const plot = root.querySelector('.gd-retention-plot');
  const legend = root.querySelector('.gd-legend');
  if (!heading || !eyebrow || !title || !label || !plot || !legend) return;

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
  const dots = (points,color,radius) => {
    let out = '<g fill="'+color+'" stroke="#090b12" stroke-width="1.5">';
    points.forEach(p => { out += '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(radius||3)+'"/>'; });
    return out + '</g>';
  };
  const scenes = [
    {
      kicker:'01 / CUSTOMER RETENTION',question:'Which customers keep coming back?',label:'RETENTION BY COHORT',
      legend:[['#ff9142','COHORT A'],['#65c9df','COHORT B'],['#e7d49c','COHORT C']],
      aria:'Three smooth customer cohort retention curves declining across six months.',
      svg:axis(['100%','75%','50%','25%','0%'],['M0','M1','M2','M3','M4','M5'])+
      '<path class="story-area" d="M58 22 C95 31 128 45 166 60 S238 83 274 91 S346 111 382 120 S454 139 490 146 S562 159 598 166 L598 198H58Z"/>'+
      '<path class="story-line line-a" d="M58 22 C96 38 130 54 166 65 S238 91 274 103 S346 119 382 130 S454 143 490 151 S562 160 598 165"/>'+
      '<path class="story-line line-b" d="M58 22 C96 42 130 58 166 69 S238 86 274 99 S346 124 382 127 S454 145 490 148 S562 158 598 162"/>'+
      '<path class="story-line line-c" d="M58 22 C96 35 130 51 166 62 S238 94 274 101 S346 116 382 133 S454 140 490 154 S562 164 598 169"/>'+
      dots([[58,22],[166,65],[274,103],[382,130],[490,151],[598,165]],'#ff9142',1.8)+
      dots([[58,22],[166,69],[274,99],[382,127],[490,148],[598,162]],'#65c9df',1.8)+
      dots([[58,22],[166,62],[274,101],[382,133],[490,154],[598,169]],'#e7d49c',1.8)
    },
    {
      kicker:'02 / CUSTOMER VALUE',question:'Which customers become more valuable over time?',label:'CUMULATIVE CUSTOMER VALUE',
      legend:[['#ff9142','HIGH VALUE'],['#65c9df','STEADY VALUE'],['#e7d49c','EMERGING VALUE']],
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
      kicker:'03 / REVENUE LEAKAGE',question:'Where are repeat purchases losing momentum?',label:'REPEAT PURCHASE REVENUE',
      legend:[['#ff9142','REPEAT REVENUE'],['#65c9df','FIRST-TIME REVENUE'],['#e7d49c','TOTAL TREND']],
      aria:'Repeat purchase revenue trend compared with first-time purchase revenue across six periods.',
      svg:axis(['$120k','$90k','$60k','$30k','$0'],['JAN','FEB','MAR','APR','MAY','JUN'])+
      '<path class="story-line line-a" d="M58 68 C94 73 130 82 166 89 S238 104 274 111 S346 132 382 139 S454 151 490 163 S562 171 598 183"/>'+
      '<path class="story-line line-b" d="M58 150 C94 145 130 138 166 141 S238 132 274 128 S346 119 382 122 S454 108 490 105 S562 96 598 90"/>'+
      '<path class="story-line line-c" d="M58 42 C94 43 130 51 166 56 S238 66 274 72 S346 83 382 91 S454 99 490 107 S562 119 598 128"/>'+
      dots([[58,68],[166,89],[274,111],[382,139],[490,163],[598,183]],'#ff9142')+
      dots([[58,150],[166,141],[274,128],[382,122],[490,105],[598,90]],'#65c9df')+
      dots([[58,42],[166,56],[274,72],[382,91],[490,107],[598,128]],'#e7d49c')
    },
    {
      kicker:'04 / GROWTH OPPORTUNITY',question:'Which customer segments deserve more attention?',label:'CUSTOMER SEGMENT LANDSCAPE',
      legend:[['#ff9142','HIGH VALUE · HIGH FREQUENCY'],['#65c9df','GROWING VALUE'],['#e7d49c','AT-RISK VALUE']],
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
  legend.insertAdjacentElement('afterend',controls);
  let current=0;
  let timer;
  const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const render=(index)=>{
    current=(index+scenes.length)%scenes.length;
    const scene=scenes[current];
    root.classList.add('is-transitioning');
    eyebrow.textContent=scene.kicker;
    title.textContent=scene.question;
    label.textContent=scene.label;
    plot.setAttribute('aria-label',scene.aria);
    plot.innerHTML='<defs><linearGradient id="retention-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9142" stop-opacity=".18"/><stop offset="1" stop-color="#ff9142" stop-opacity="0"/></linearGradient></defs>'+scene.svg;
    legend.innerHTML=scene.legend.map(item=>'<span><i style="--story-key:'+item[0]+'"></i>'+item[1]+'</span>').join('');
    controls.querySelectorAll('.gd-story-step').forEach((button,i)=>{
      button.classList.toggle('is-active',i===current);
      button.setAttribute('aria-current',i===current?'step':'false');
    });
    controls.querySelector('.gd-story-count').innerHTML=String(current+1).padStart(2,'0')+' <i>/</i> 04';
    window.requestAnimationFrame(()=>root.classList.remove('is-transitioning'));
  };
  const stop=()=>window.clearInterval(timer);
  const start=()=>{stop();if(!reduceMotion)timer=window.setInterval(()=>render(current+1),8500);};
  controls.addEventListener('click',(event)=>{
    const step=event.target.closest('[data-index]');
    const arrow=event.target.closest('[data-step]');
    if(step)render(Number(step.dataset.index));
    if(arrow)render(current+Number(arrow.dataset.step));
    start();
  });
  root.addEventListener('mouseenter',stop);
  root.addEventListener('mouseleave',start);
  root.addEventListener('focusin',stop);
  root.addEventListener('focusout',(event)=>{if(!root.contains(event.relatedTarget))start();});
  document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
  render(0);
  start();
})();