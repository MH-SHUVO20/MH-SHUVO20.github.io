/* Navbar scroll progress, staggered scroll reveals, and subtle button micro-interactions */

function isMotionReduced() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    document.documentElement.getAttribute('data-reduce-motion') === 'true';
}

(function initNavbarScroll() {
  const nav = document.getElementById('navbar');
  const progress = document.getElementById('navProgress');
  const sectionLinks = document.querySelectorAll('.nav-link[data-section]');
  if (!nav) return;

  function onScroll() {
    const scrolled = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;

    nav.classList.toggle('scrolled', scrolled > 40);
    if (progress) {
      progress.style.width = (total > 0 ? Math.min(100, (scrolled / total) * 100) : 0) + '%';
    }

    if (sectionLinks.length) {
      const sections = document.querySelectorAll('section[id]');
      let current = '';
      sections.forEach(sec => {
        if (scrolled >= sec.offsetTop - 140) current = sec.id;
      });
      sectionLinks.forEach(link => {
        link.classList.toggle('active', link.dataset.section === current);
      });
    }

    const backTop = document.querySelector('.back-top');
    if (backTop) backTop.classList.toggle('visible', scrolled > 360);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

function animateCounter(el, target, duration = 700) {
  if (isMotionReduced()) {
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
  if (!('IntersectionObserver' in window) || isMotionReduced()) {
    counters.forEach(c => {
      const val = parseInt(c.dataset.count, 10);
      if (!Number.isNaN(val)) c.textContent = String(val);
    });
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const val = parseInt(entry.target.dataset.count, 10);
        if (!Number.isNaN(val)) animateCounter(entry.target, val);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.45 });

  counters.forEach(c => observer.observe(c));
}

const REVEAL_SELECTOR = [
  '.skill-card',
  '.paper-card',
  '.project-card',
  '.blog-card',
  '.exp-card',
  '.cert-card',
  '.ref-card',
  '.edu-item',
  '.about-now-card',
  '.pipeline-explorer',
  '.home-cta-band',
  '.impact-stat',
  '.featured-research-item',
  '.home-project-row',
  '.exp-group',
  '.expertise-row',
].join(', ');

let revealObserver = null;
let revealSweepWired = false;

function sweepReveals() {
  const thresholdY = window.innerHeight + 140;
  document.querySelectorAll('.reveal:not(.is-visible)').forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.top <= thresholdY) el.classList.add('is-visible');
  });
}

function initScrollReveals() {
  const targets = Array.from(document.querySelectorAll(REVEAL_SELECTOR));
  if (!targets.length) return;

  targets.forEach((el, idx) => {
    el.style.setProperty('--reveal-delay', `${(idx % 4) * 35}ms`);
  });

  if (isMotionReduced() || !('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('is-visible'));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px 40px 0px' });
  }

  targets.forEach(el => {
    if (!el.classList.contains('is-visible')) {
      el.classList.add('reveal');
      revealObserver.observe(el);
    }
  });

  sweepReveals();
  if (!revealSweepWired) {
    revealSweepWired = true;
    window.addEventListener('scroll', sweepReveals, { passive: true });
    window.addEventListener('hashchange', sweepReveals);
  }
}

function initTactileMotion() {
  if (!window.matchMedia('(pointer: fine)').matches) return;

  const magnets = document.querySelectorAll('.cta-primary, .cta-secondary, .nav-cta-btn');
  magnets.forEach(btn => {
    if (btn.dataset.magnetWired) return;
    btn.dataset.magnetWired = 'true';
    btn.addEventListener('pointermove', e => {
      if (isMotionReduced()) return;
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width / 2) * 0.1;
      const dy = (e.clientY - r.top - r.height / 2) * 0.1;
      const clampedX = Math.max(-3, Math.min(3, dx));
      const clampedY = Math.max(-3, Math.min(3, dy));
      btn.style.transform = `translate(${clampedX.toFixed(1)}px, ${clampedY.toFixed(1)}px)`;
    }, { passive: true });
    btn.addEventListener('pointerleave', () => {
      btn.style.transform = '';
    });
    btn.addEventListener('blur', () => {
      btn.style.transform = '';
    });
  });
}

window.initScrollReveals = initScrollReveals;
window.initTactileMotion = initTactileMotion;

document.addEventListener('DOMContentLoaded', () => {
  initCounters();
  initScrollReveals();
  initTactileMotion();
});
