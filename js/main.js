(() => {
  const body = document.body;
  const root = document.documentElement;
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileMenu = document.querySelector('#mobile-menu');
  const mobileLinks = mobileMenu ? [...mobileMenu.querySelectorAll('a')] : [];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- mobile menu ---------- */
  let menuOpen = false;

  function setMenu(open, returnFocus = false) {
    if (!menuToggle || !mobileMenu) return;
    menuOpen = open;
    body.classList.toggle('menu-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileMenu.setAttribute('aria-hidden', String(!open));
    mobileMenu.toggleAttribute('inert', !open);

    if (open) {
      window.setTimeout(() => mobileLinks[0]?.focus(), 120);
    } else if (returnFocus) {
      menuToggle.focus();
    }
  }

  menuToggle?.addEventListener('click', () => setMenu(!menuOpen, menuOpen));

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuOpen) setMenu(false, true);
    if (event.key !== 'Tab' || !menuOpen) return;

    const focusable = [menuToggle, ...mobileLinks].filter((el) => el && !el.hasAttribute('disabled'));
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 920 && menuOpen) setMenu(false);
  });

  /* ---------- reveal on scroll ---------- */
  const revealItems = [...document.querySelectorAll('.reveal')];

  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -7% 0px' });

    revealItems.forEach((item) => revealObserver.observe(item));
  }

  /* ---------- active section in navigation ---------- */
  const navLinks = [...document.querySelectorAll('[data-nav]')];
  const sections = navLinks
    .map((link) => document.querySelector(`#${link.dataset.nav}`))
    .filter(Boolean);

  let ticking = false;

  function updateActiveNav() {
    ticking = false;
    const marker = window.innerHeight * 0.36;
    let activeId = '';

    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= marker && rect.bottom > marker) activeId = section.id;
    });

    navLinks.forEach((link) => {
      const active = link.dataset.nav === activeId;
      if (active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateActiveNav);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  updateActiveNav();

  /* ---------- local time ---------- */
  const clock = document.querySelector('#clock');
  const year = document.querySelector('#year');

  if (year) year.textContent = String(new Date().getFullYear());

  function updateClock() {
    if (!clock) return;
    const now = new Date();
    const time = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).format(now);
    clock.textContent = time;
    clock.setAttribute('title', `Current time in Delhi, India: ${time} IST`);
  }

  updateClock();
  window.setInterval(updateClock, 30000);

  /* ---------- smooth anchor focus ---------- */
  const anchorLinks = [...document.querySelectorAll('a[href^="#"]')];
  anchorLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      window.history.pushState(null, '', targetId);
      window.setTimeout(() => {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
      }, reducedMotion ? 0 : 500);
    });
  });
})();
