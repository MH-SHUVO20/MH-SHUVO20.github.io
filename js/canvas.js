/* Motion accessibility toggle and Hero specimen plate live telemetry controller */

(function initMotionAndPlate() {
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let prefersReduced = motionQuery.matches;
  let userPaused = localStorage.getItem('mhshuvo-canvas-paused') === 'true';

  function syncToggleUI() {
    const btn = document.getElementById('motionToggle');
    const paused = prefersReduced || userPaused;
    if (paused) {
      document.documentElement.setAttribute('data-reduce-motion', 'true');
    } else {
      document.documentElement.removeAttribute('data-reduce-motion');
    }
    if (!btn) return;
    btn.setAttribute('aria-pressed', String(paused));
    btn.setAttribute('aria-label', paused ? 'Enable subtle page motion' : 'Reduce page motion');
    btn.title = paused ? 'Enable subtle page motion' : 'Reduce page motion';
    btn.innerHTML = paused
      ? '<i class="fas fa-play" aria-hidden="true"></i>'
      : '<i class="fas fa-pause" aria-hidden="true"></i>';
  }

  function setupToggle() {
    const btn = document.getElementById('motionToggle');
    syncToggleUI();
    if (!btn) return;
    btn.addEventListener('click', () => {
      userPaused = !userPaused;
      localStorage.setItem('mhshuvo-canvas-paused', String(userPaused));
      syncToggleUI();
    });
  }

  function setupPlateTelemetry() {
    const coords = document.getElementById('heroPlateCoords');
    const hero = document.getElementById('hero');
    if (!coords || !hero || !window.matchMedia('(pointer: fine)').matches) return;
    hero.addEventListener('pointermove', e => {
      if (prefersReduced || userPaused) return;
      const r = hero.getBoundingClientRect();
      const x = Math.max(0, Math.round(e.clientX - r.left)).toString().padStart(3, '0');
      const y = Math.max(0, Math.round(e.clientY - r.top)).toString().padStart(3, '0');
      coords.textContent = `${x} · ${y}`;
    }, { passive: true });
    hero.addEventListener('pointerleave', () => {
      coords.textContent = '23.81N · 90.41E';
    });
  }

  motionQuery.addEventListener('change', e => {
    prefersReduced = e.matches;
    syncToggleUI();
  });

  syncToggleUI();
  document.addEventListener('DOMContentLoaded', () => {
    setupToggle();
    setupPlateTelemetry();
  });
})();
