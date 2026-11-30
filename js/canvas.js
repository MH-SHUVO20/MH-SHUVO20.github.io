/* Parallax synaptic network canvas with click-ripple physics and opt-out motion control */

(function initNeuralCanvas() {
  const canvas = document.getElementById('neuralCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let prefersReduced = motionQuery.matches;
  let userPaused = localStorage.getItem('mhshuvo-canvas-paused') === 'true';

  let width = window.innerWidth;
  let height = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let particles = [];
  let ripples = [];
  let lastScrollY = window.scrollY;
  let scrollBoost = 0;

  const maxDistance = 152;
  const mouse = { x: null, y: null, radius: 165, normX: 0, normY: 0, lerpX: 0, lerpY: 0 };
  let isVisible = true;
  let animId = null;

  class SynapticNode {
    constructor() {
      this.depth = 0.45 + Math.random() * 0.55;
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.radius = (Math.random() * 1.3 + 1.0) * (0.65 + this.depth * 0.55);
      const speed = (Math.random() * 0.32 + 0.14) * this.depth;
      const angle = Math.random() * Math.PI * 2;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.colorType = Math.random() > 0.32 ? 'teal' : 'sky';
    }

    renderX() {
      return this.x + mouse.lerpX * 22 * this.depth;
    }

    renderY() {
      return this.y + mouse.lerpY * 14 * this.depth;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy - scrollBoost * 0.14 * this.depth;

      if (this.x < 0) this.x = width;
      else if (this.x > width) this.x = 0;
      if (this.y < 0) this.y = height;
      else if (this.y > height) this.y = 0;

      if (mouse.x !== null && mouse.y !== null) {
        const rx = this.renderX();
        const ry = this.renderY();
        const dx = mouse.x - rx;
        const dy = mouse.y - ry;
        const dist = Math.hypot(dx, dy);
        if (dist < mouse.radius && dist > 0) {
          const force = ((mouse.radius - dist) / mouse.radius) * this.depth;
          this.x -= (dx / dist) * force * 1.4;
          this.y -= (dy / dist) * force * 1.4;
        }
      }
    }

    draw(isDark) {
      const rx = this.renderX();
      const ry = this.renderY();
      const alpha = (0.35 + this.depth * 0.48) * (isDark ? 1 : 0.78);

      if (this.depth > 0.85) {
        ctx.beginPath();
        ctx.arc(rx, ry, this.radius * 3.2, 0, Math.PI * 2);
        if (isDark) {
          ctx.fillStyle = this.colorType === 'teal'
            ? 'rgba(45, 212, 191, 0.11)'
            : 'rgba(56, 189, 248, 0.10)';
        } else {
          ctx.fillStyle = this.colorType === 'teal'
            ? 'rgba(15, 118, 110, 0.08)'
            : 'rgba(3, 105, 161, 0.08)';
        }
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(rx, ry, this.radius, 0, Math.PI * 2);
      if (isDark) {
        ctx.fillStyle = this.colorType === 'teal'
          ? `rgba(45, 212, 191, ${alpha})`
          : `rgba(56, 189, 248, ${alpha})`;
      } else {
        ctx.fillStyle = this.colorType === 'teal'
          ? `rgba(15, 118, 110, ${alpha})`
          : `rgba(3, 105, 161, ${alpha})`;
      }
      ctx.fill();
    }
  }

  function drawConnections(isDark) {
    for (let i = 0; i < particles.length; i++) {
      const a = particles[i];
      const ax = a.renderX();
      const ay = a.renderY();
      for (let j = i + 1; j < particles.length; j++) {
        const b = particles[j];
        const bx = b.renderX();
        const by = b.renderY();
        const dist = Math.hypot(ax - bx, ay - by);
        if (dist < maxDistance) {
          const avgDepth = (a.depth + b.depth) * 0.5;
          const alpha = (1 - dist / maxDistance) * (isDark ? 0.24 : 0.15) * avgDepth;
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(bx, by);
          ctx.strokeStyle = isDark
            ? `rgba(45, 212, 191, ${alpha})`
            : `rgba(15, 118, 110, ${alpha})`;
          ctx.lineWidth = Math.max(0.45, (1 - dist / maxDistance) * 1.15);
          ctx.stroke();
        }
      }
    }
  }

  function drawRipples(isDark) {
    if (!ripples.length) return;
    ripples = ripples.filter(r => r.alpha > 0.015);
    ripples.forEach(r => {
      r.radius += 3.6;
      r.alpha *= 0.94;
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.strokeStyle = isDark
        ? `rgba(45, 212, 191, ${r.alpha})`
        : `rgba(15, 118, 110, ${r.alpha * 0.85})`;
      ctx.lineWidth = 1.25;
      ctx.stroke();
    });
  }

  function drawStaticFrame() {
    ctx.clearRect(0, 0, width, height);
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    drawConnections(isDark);
    for (let i = 0; i < particles.length; i++) {
      particles[i].draw(isDark);
    }
  }

  function stopLoop() {
    if (animId) {
      cancelAnimationFrame(animId);
      animId = null;
    }
  }

  function renderLoop() {
    if (!isVisible || prefersReduced || userPaused) {
      stopLoop();
      return;
    }
    mouse.lerpX += (mouse.normX - mouse.lerpX) * 0.06;
    mouse.lerpY += (mouse.normY - mouse.lerpY) * 0.06;
    scrollBoost *= 0.9;

    ctx.clearRect(0, 0, width, height);
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
    drawConnections(isDark);
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw(isDark);
    }
    drawRipples(isDark);
    animId = requestAnimationFrame(renderLoop);
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    particles = [];
    const count = Math.min(Math.floor((width * height) / 16000), prefersReduced ? 24 : 54);
    for (let i = 0; i < count; i++) {
      particles.push(new SynapticNode());
    }
    drawStaticFrame();
  }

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
    btn.setAttribute('aria-label', paused ? 'Resume background network animation' : 'Pause background network animation');
    btn.title = paused ? 'Resume background network' : 'Pause background network';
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
      if (userPaused || prefersReduced) {
        ripples = [];
        stopLoop();
        drawStaticFrame();
      } else if (isVisible && !animId) {
        renderLoop();
      }
    });
  }

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 150);
  });

  window.addEventListener('scroll', () => {
    const nextY = window.scrollY;
    scrollBoost = Math.max(-18, Math.min(18, nextY - lastScrollY));
    lastScrollY = nextY;
  }, { passive: true });

  window.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.normX = (e.clientX / Math.max(width, 1) - 0.5) * 2;
    mouse.normY = (e.clientY / Math.max(height, 1) - 0.5) * 2;
  }, { passive: true });

  window.addEventListener('pointerdown', e => {
    if (prefersReduced || userPaused) return;
    if (ripples.length >= 4) ripples.shift();
    ripples.push({ x: e.clientX, y: e.clientY, radius: 10, alpha: 0.42 });
  }, { passive: true });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
    mouse.normX = 0;
    mouse.normY = 0;
  });

  document.addEventListener('visibilitychange', () => {
    isVisible = !document.hidden;
    if (isVisible && !prefersReduced && !userPaused && !animId) {
      renderLoop();
    } else if (!isVisible) {
      stopLoop();
    }
  });

  motionQuery.addEventListener('change', e => {
    prefersReduced = e.matches;
    syncToggleUI();
    if (prefersReduced) {
      stopLoop();
      drawStaticFrame();
    } else if (isVisible && !userPaused && !animId) {
      renderLoop();
    }
  });

  resize();
  document.addEventListener('DOMContentLoaded', setupToggle);
  if (!prefersReduced && !userPaused) renderLoop();
})();
