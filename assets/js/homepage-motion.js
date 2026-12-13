/* Accessible, lightweight reveal motion for the editorial homepage. */
(() => {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) return;

  const groups = [
    ['.brand-hero-copy', 'hero'],
    ['.brand-orbit', 'hero'],
    ['.brand-contrast .brand-section-intro', 'section'],
    ['.brand-contrast .brand-story-copy', 'section'],
    ['.brand-section-heading', 'section'],
    ['.journey-step', 'card'],
    ['.signal-card', 'card'],
    ['.signal-center', 'card'],
    ['.question-list article', 'card'],
    ['.brand-principle h2', 'section'],
    ['.principle-bottom p', 'card'],
    ['.explore-links a', 'card'],
    ['.brand-closing-inner > *', 'section']
  ];

  groups.forEach(([selector, kind]) => {
    document.querySelectorAll(selector).forEach((element, index) => {
      element.dataset.reveal = kind;
      if (kind === 'card') element.style.setProperty('--reveal-delay', Math.min(index % 5, 4) * 75 + 'ms');
    });
  });

  root.classList.add('motion-ready');
  const observer = new IntersectionObserver((entries, instance) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      instance.unobserve(entry.target);
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -42px 0px' });

  document.querySelectorAll('body.brand-home [data-reveal]').forEach(element => observer.observe(element));
})();
