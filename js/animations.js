/* Navbar scroll progress, active section tracking, counters, and scroll reveals */

(function initNavbarScroll() {
  const nav = document.getElementById('navbar');
  const progress = document.getElementById('navProgress');
  const links = document.querySelectorAll('.nav-link[data-section]');
  if (!nav) return;

  function onScroll() {
    const scrolled = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;

    nav.classList.toggle('scrolled', scrolled > 40);
    if (progress) {
      progress.style.width = (total > 0 ? (scrolled / total) * 100 : 0) + '%';
    }

    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(sec => {
      if (scrolled >= sec.offsetTop - 140) current = sec.id;
    });
    links.forEach(link => {
      link.classList.toggle('active', link.dataset.section === current);
    });

    const backTop = document.querySelector('.back-top');
    if (backTop) backTop.classList.toggle('visible', scrolled > 400);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

function animateCounter(el, target, duration = 900) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = String(target);
    return;
  }
  const start = performance.now();
  function step(now) {
    const p = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    el.textContent = String(Math.round(ease * target));
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const val = parseInt(entry.target.dataset.count, 10);
        if (!Number.isNaN(val)) animateCounter(entry.target, val);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

function initScrollReveals() {
  const targets = Array.from(document.querySelectorAll('.skill-card, .paper-card, .project-card, .blog-card, .exp-card, .cert-card, .edu-item, .about-now-card'));
  if (!targets.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('is-visible'));
    return;
  }

  function sweepVisible() {
    const thresholdY = window.innerHeight + 160;
    targets.forEach(el => {
      if (el.classList.contains('is-visible')) return;
      const r = el.getBoundingClientRect();
      if (r.top <= thresholdY) el.classList.add('is-visible');
    });
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px 40px 0px' });

  targets.forEach(el => {
    if (!el.classList.contains('is-visible')) {
      el.classList.add('reveal');
      observer.observe(el);
    }
  });

  sweepVisible();
  window.addEventListener('scroll', sweepVisible, { passive: true });
  window.addEventListener('hashchange', sweepVisible);
}

window.initScrollReveals = initScrollReveals;

document.addEventListener('DOMContentLoaded', () => {
  initCounters();
  initScrollReveals();
});
