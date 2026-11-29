/* Dynamic header measurements, breakpoint state, and mobile menu controls */

(function () {
  const html = document.documentElement;

  const BREAKPOINTS = [
    { name: 'xs', max: 540 },
    { name: 'sm', max: 768 },
    { name: 'md', max: 1024 },
    { name: 'xl', max: Infinity },
  ];

  function applyBreakpoint() {
    const w = window.innerWidth;
    BREAKPOINTS.forEach(bp => html.classList.remove('vp-' + bp.name));
    const current = BREAKPOINTS.find(bp => w <= bp.max);
    if (current) html.classList.add('vp-' + current.name);

    html.setAttribute('data-vp', current ? current.name : 'xl');
    html.classList.toggle('is-mobile', w <= 1024);
    html.classList.toggle('is-touch', window.matchMedia('(pointer: coarse)').matches);
  }

  function closeMobileNav(returnFocus) {
    const nav = document.getElementById('navMenu');
    const ham = document.getElementById('hamburger');
    if (!nav || !ham || !nav.classList.contains('open')) return;
    nav.classList.remove('open');
    ham.classList.remove('open');
    ham.setAttribute('aria-expanded', 'false');
    if (returnFocus) ham.focus();
  }

  function setHeaderHeights() {
    const nav = document.getElementById('navbar');
    html.style.setProperty('--topbar-h', '0px');
    if (nav) html.style.setProperty('--navbar-h', nav.offsetHeight + 'px');
  }

  function debounce(fn, ms) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), ms);
    };
  }

  applyBreakpoint();
  setHeaderHeights();

  window.addEventListener('resize', debounce(() => {
    applyBreakpoint();
    setHeaderHeights();
    if (window.innerWidth > 1024) closeMobileNav(false);
  }, 80));

  document.addEventListener('click', e => {
    const nav = document.getElementById('navMenu');
    const ham = document.getElementById('hamburger');
    if (!nav || !ham) return;
    if (nav.classList.contains('open') && !nav.contains(e.target) && !ham.contains(e.target)) {
      closeMobileNav(false);
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeMobileNav(true);
    }
  });
})();
