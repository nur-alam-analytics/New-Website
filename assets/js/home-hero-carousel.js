(() => {
  const carousel = document.querySelector('[data-na-hero-carousel]');
  if (!carousel) return;
  const slides = [...carousel.querySelectorAll('.na-hero-slide')];
  const dots = [...carousel.querySelectorAll('.na-hero-dot')];
  if (slides.length !== 3 || dots.length !== 3) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let active = 0;
  let timer = null;
  let paused = false;
  const show = index => {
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
    const count = carousel.querySelector('[data-na-hero-count]');
    if (count) count.textContent = String(active + 1).padStart(2, '0') + ' / 03';
  };
  const stop = () => { if (timer) window.clearInterval(timer); timer = null; };
  const start = () => {
    stop();
    if (reduceMotion || paused) return;
    timer = window.setInterval(() => show(active + 1), 6000);
  };
  dots.forEach((dot, i) => dot.addEventListener('click', () => { show(i); start(); }));
  carousel.addEventListener('mouseenter', () => { paused = true; stop(); });
  carousel.addEventListener('mouseleave', () => { paused = false; start(); });
  carousel.addEventListener('focusin', () => { paused = true; stop(); });
  carousel.addEventListener('focusout', event => {
    if (!carousel.contains(event.relatedTarget)) { paused = false; start(); }
  });
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  show(0);
  start();
})();