(() => {
  const carousel = document.querySelector('[data-na-hero-carousel]');
  if (!carousel || carousel.dataset.initialized === 'true') return;
  const slides = [...carousel.querySelectorAll('.na-hero-slide')];
  const dots = [...carousel.querySelectorAll('.na-hero-dot')];
  const toggle = carousel.querySelector('[data-na-hero-toggle]');
  const count = carousel.querySelector('[data-na-hero-count]');
  if (slides.length !== 3 || dots.length !== 3) return;
  carousel.dataset.initialized = 'true';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const intervalMs = 7200;
  let active = 0;
  let timer = null;
  let pausedByUser = false;
  let pausedByHover = false;
  let pausedByFocus = false;

  const render = index => {
    active = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const current = i === active;
      slide.classList.toggle('is-active', current);
      slide.setAttribute('aria-hidden', String(!current));
    });
    dots.forEach((dot, i) => {
      if (i === active) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    carousel.dataset.activeSlide = String(active + 1);
    if (count) count.textContent = String(active + 1).padStart(2, '0') + ' / 03';
    carousel.classList.remove('na-progress-running');
    void carousel.offsetWidth;
    if (!shouldPause() && !reduceMotion) carousel.classList.add('na-progress-running');
  };

  const stop = () => {
    if (timer !== null) window.clearTimeout(timer);
    timer = null;
    carousel.classList.remove('na-progress-running');
  };
  const shouldPause = () => pausedByUser || pausedByHover || pausedByFocus || document.hidden;
  const start = () => {
    stop();
    if (shouldPause() || reduceMotion) return;
    carousel.classList.add('na-progress-running');
    timer = window.setTimeout(() => {
      render(active + 1);
      start();
    }, intervalMs);
  };
  const updateToggle = () => {
    if (!toggle) return;
    const paused = pausedByUser;
    toggle.setAttribute('aria-label', paused ? 'Resume automatic slide rotation' : 'Pause automatic slide rotation');
    toggle.setAttribute('title', paused ? 'Resume slide rotation' : 'Pause slide rotation');
    toggle.innerHTML = paused ? '<span aria-hidden="true">▶</span>' : '<span aria-hidden="true">Ⅱ</span>';
    toggle.setAttribute('aria-pressed', String(paused));
  };

  dots.forEach((dot, i) => dot.addEventListener('click', () => {
    render(i);
    start();
  }));
  if (toggle) toggle.addEventListener('click', () => {
    pausedByUser = !pausedByUser;
    updateToggle();
    start();
  });

  carousel.addEventListener('mouseenter', () => { pausedByHover = true; stop(); });
  carousel.addEventListener('mouseleave', () => { pausedByHover = false; start(); });
  carousel.addEventListener('focusin', () => { pausedByFocus = true; stop(); });
  carousel.addEventListener('focusout', event => {
    if (!carousel.contains(event.relatedTarget)) {
      pausedByFocus = false;
      start();
    }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else start();
  });

  if (reduceMotion) carousel.classList.add('na-reduced-motion');
  render(0);
  updateToggle();
  start();
})();