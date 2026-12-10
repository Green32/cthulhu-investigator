(() => {
  const siteHeader = document.querySelector('.site-header');
  const brand = siteHeader.querySelector('.brand');

  for (const group of document.querySelectorAll('.nav-group')) {
    const nav = group.querySelector('nav');
    const toggle = document.createElement('button');
    nav.id = nav.className;
    toggle.type = 'button';
    toggle.className = 'menu-toggle';
    toggle.textContent = group.dataset.menuLabel;
    toggle.setAttribute('aria-controls', nav.id);
    toggle.setAttribute('aria-expanded', 'false');
    group.prepend(toggle);

    function closeMenu(returnFocus = false) {
      if (toggle.getAttribute('aria-expanded') !== 'true') return;
      toggle.setAttribute('aria-expanded', 'false');
      if (returnFocus && toggle.getClientRects().length) toggle.focus();
    }

    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
    });
    group.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeMenu(true);
    });

    if (nav.classList.contains('site-nav')) {
      const closeOutside = event => {
        if (!group.contains(event.target)) closeMenu();
      };
      document.addEventListener('click', closeOutside);
      document.addEventListener('focusin', closeOutside);
    }

    if (nav.classList.contains('section-nav')) {
      for (const link of nav.querySelectorAll('a')) {
        const target = document.getElementById(link.hash.slice(1));
        target?.setAttribute('tabindex', '-1');
        link.addEventListener('click', () => closeMenu());
      }
    }
  }

  const backToTop = document.createElement('button');
  backToTop.type = 'button';
  backToTop.className = 'back-to-top';
  backToTop.textContent = '↑';
  backToTop.setAttribute('aria-label', 'Вернуться наверх');
  backToTop.title = 'Наверх';
  backToTop.hidden = true;
  document.body.append(backToTop);

  function updateBackToTop() {
    backToTop.hidden = window.scrollY < window.innerHeight * .8;
  }

  backToTop.addEventListener('click', () => {
    brand.focus({ preventScroll: true });
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
  });
  window.addEventListener('scroll', updateBackToTop, { passive: true });
  window.addEventListener('resize', updateBackToTop);
  document.documentElement.classList.add('navigation-ready');
  updateBackToTop();
})();
