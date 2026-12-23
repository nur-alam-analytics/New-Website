/* One accessible navigation controller for both legacy header variants.
   Capture-phase delegation prevents older page-specific menu handlers from
   toggling the same menu a second time. */
(() => {
  if (window.__naSharedNavigationReady) return;
  window.__naSharedNavigationReady = true;

  const getParts = (button) => {
    const header = button.closest('header.site-header, header.ds8-header');
    if (!header) return null;
    const id = button.getAttribute('aria-controls');
    const nav = id ? header.querySelector('#' + CSS.escape(id)) : header.querySelector('nav');
    return nav ? { header, nav, button } : null;
  };

  const close = (parts, restoreFocus = false) => {
    const { nav, button } = parts;
    nav.classList.remove('open', 'is-open');
    button.classList.remove('is-open');
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', 'Open navigation');
    if (restoreFocus) button.focus();
  };

  const open = (parts) => {
    const { nav, button } = parts;
    nav.classList.add('open', 'is-open');
    button.classList.add('is-open');
    button.setAttribute('aria-expanded', 'true');
    button.setAttribute('aria-label', 'Close navigation');
  };

  document.addEventListener('click', (event) => {
    const button = event.target.closest('header.site-header button.menu-toggle, header.ds8-header button.ds8-menu-toggle');
    if (button) {
      const parts = getParts(button);
      if (!parts) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      if (button.getAttribute('aria-expanded') === 'true') close(parts);
      else open(parts);
      return;
    }

    const link = event.target.closest('header.site-header nav a, header.ds8-header nav a');
    if (link) {
      const header = link.closest('header.site-header, header.ds8-header');
      const button = header?.querySelector('button.menu-toggle, button.ds8-menu-toggle');
      if (button) {
        const parts = getParts(button);
        if (parts) close(parts);
      }
    }
  }, true);

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const button = document.querySelector('header.site-header button[aria-expanded="true"], header.ds8-header button[aria-expanded="true"]');
    if (!button) return;
    const parts = getParts(button);
    if (parts) close(parts, true);
  });

  document.addEventListener('pointerdown', (event) => {
    const button = document.querySelector('header.site-header button[aria-expanded="true"], header.ds8-header button[aria-expanded="true"]');
    if (!button) return;
    const parts = getParts(button);
    if (parts && !parts.header.contains(event.target)) close(parts);
  }, true);

  window.addEventListener('resize', () => {
    if (!window.matchMedia('(min-width: 1051px)').matches) return;
    document.querySelectorAll('header.site-header button[aria-expanded="true"], header.ds8-header button[aria-expanded="true"]').forEach((button) => {
      const parts = getParts(button);
      if (parts) close(parts);
    });
  });
})();