/* Navbar scroll progress, staggered scroll reveals, tactile hover spotlight, and magnetic CTAs */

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

function animateCounter(el, target, duration = 900) {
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

function initScrollReveals() {
  const targets = Array.from(document.querySelectorAll(
    '.skill-card, .paper-card, .project-card, .blog-card, .exp-card, .cert-card, .ref-card, .edu-item, .about-now-card, .pipeline-explorer, .home-cta-band'
  ));
  if (!targets.length) return;

  targets.forEach((el, idx) => {
    el.style.setProperty('--reveal-delay', `${(idx % 3) * 45}ms`);
  });

  if (isMotionReduced() || !('IntersectionObserver' in window)) {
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

function initTactileMotion() {
  if (!window.matchMedia('(pointer: fine)').matches) return;

  const spotlightTargets = document.querySelectorAll(
    '.project-card, .blog-card, .paper-card, .skill-card, .acad-card, .pipeline-explorer'
  );
  spotlightTargets.forEach(card => {
    if (card.dataset.spotlightWired) return;
    card.dataset.spotlightWired = 'true';
    card.addEventListener('pointermove', e => {
      if (isMotionReduced()) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mx', `${x.toFixed(1)}px`);
      card.style.setProperty('--my', `${y.toFixed(1)}px`);
    }, { passive: true });
  });

  const tiltCards = document.querySelectorAll('.dossier-card, .project-card--featured, .blog-card--featured');
  tiltCards.forEach(card => {
    if (card.dataset.tiltWired) return;
    card.dataset.tiltWired = 'true';
    card.addEventListener('pointermove', e => {
      if (isMotionReduced()) return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / Math.max(r.width, 1) - 0.5;
      const py = (e.clientY - r.top) / Math.max(r.height, 1) - 0.5;
      card.style.transform = `perspective(960px) rotateX(${(-py * 2.2).toFixed(2)}deg) rotateY(${(px * 2.2).toFixed(2)}deg) translateY(-2px)`;
    }, { passive: true });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });

  const magnets = document.querySelectorAll('.cta-primary, .cta-secondary, .nav-cta-btn');
  magnets.forEach(btn => {
    if (btn.dataset.magnetWired) return;
    btn.dataset.magnetWired = 'true';
    btn.addEventListener('pointermove', e => {
      if (isMotionReduced()) return;
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width / 2) * 0.14;
      const dy = (e.clientY - r.top - r.height / 2) * 0.14;
      const clampedX = Math.max(-4, Math.min(4, dx));
      const clampedY = Math.max(-4, Math.min(4, dy));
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
