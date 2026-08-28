/* ============================================================
   canvas.js — Interactive Neural Network Synaptic Canvas
   GPU-accelerated, responsive, interactive with mouse physics
   ============================================================ */

(function initNeuralCanvas() {
  const canvas = document.getElementById('neuralCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  // Particles config
  let particles = [];
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const particleCount = Math.min(Math.floor((width * height) / 14000), prefersReduced ? 25 : 65);
  const maxDistance = 145;
  let mouse = { x: null, y: null, radius: 160 };
  let isVisible = true;
  let animId = null;

  class SynapticNode {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.baseRadius = Math.random() * 1.8 + 1.2;
      this.radius = this.baseRadius;
      const speed = prefersReduced ? 0.1 : (Math.random() * 0.5 + 0.25);
      const angle = Math.random() * Math.PI * 2;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.pulse = Math.random() * Math.PI * 2;
      this.pulseSpeed = Math.random() * 0.03 + 0.015;
      this.colorType = Math.random() > 0.3 ? 'teal' : 'cyan';
    }

    update() {
      // Gentle floating physics
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0) this.x = width;
      else if (this.x > width) this.x = 0;
      if (this.y < 0) this.y = height;
      else if (this.y > height) this.y = 0;

      // Pulse radius slightly
      this.pulse += this.pulseSpeed;
      this.radius = this.baseRadius + Math.sin(this.pulse) * 0.6;

      // Mouse interaction
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.hypot(dx, dy);
        if (dist < mouse.radius && dist > 0) {
          const force = (mouse.radius - dist) / mouse.radius;
          // Soft repel/flow
          this.x -= (dx / dist) * force * 2.2;
          this.y -= (dy / dist) * force * 2.2;
          this.radius = this.baseRadius + force * 2.2;
        }
      }
    }

    draw(isDark) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      
      let fillStyle, glowColor;
      if (isDark) {
        if (this.colorType === 'teal') {
          fillStyle = 'rgba(45, 212, 191, 0.85)';
          glowColor = 'rgba(45, 212, 191, 0.4)';
        } else {
          fillStyle = 'rgba(56, 189, 248, 0.85)';
          glowColor = 'rgba(56, 189, 248, 0.35)';
        }
      } else {
        if (this.colorType === 'teal') {
          fillStyle = 'rgba(15, 118, 110, 0.75)';
          glowColor = 'rgba(15, 118, 110, 0.2)';
        } else {
          fillStyle = 'rgba(2, 132, 199, 0.75)';
          glowColor = 'rgba(2, 132, 199, 0.2)';
        }
      }

      ctx.fillStyle = fillStyle;
      ctx.shadowBlur = 8;
      ctx.shadowColor = glowColor;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.scale(dpr, dpr);

    particles = [];
    const count = Math.min(Math.floor((width * height) / 14000), prefersReduced ? 25 : 65);
    for (let i = 0; i < count; i++) {
      particles.push(new SynapticNode());
    }
  }

  resize();
  window.addEventListener('resize', debounce(resize, 150));

  // Mouse / Pointer tracker
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  window.addEventListener('touchmove', (e) => {
    if (e.touches.length > 0) {
      mouse.x = e.touches[0].clientX;
      mouse.y = e.touches[0].clientY;
    }
  }, { passive: true });

  window.addEventListener('touchend', () => {
    mouse.x = null;
    mouse.y = null;
  });

  function drawConnections(isDark) {
    const pLen = particles.length;
    for (let i = 0; i < pLen; i++) {
      for (let j = i + 1; j < pLen; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.hypot(dx, dy);

        if (dist < maxDistance) {
          const alpha = (1 - dist / maxDistance) * (isDark ? 0.22 : 0.14);
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = isDark
            ? `rgba(45, 212, 191, ${alpha})`
            : `rgba(15, 118, 110, ${alpha})`;
          ctx.lineWidth = Math.max(0.4, (1 - dist / maxDistance) * 1.2);
          ctx.stroke();
        }
      }

      // Mouse connection lines
      if (mouse.x !== null && mouse.y !== null) {
        const mdx = particles[i].x - mouse.x;
        const mdy = particles[i].y - mouse.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < mouse.radius) {
          const mAlpha = (1 - mdist / mouse.radius) * (isDark ? 0.45 : 0.28);
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = isDark
            ? `rgba(56, 189, 248, ${mAlpha})`
            : `rgba(2, 132, 199, ${mAlpha})`;
          ctx.lineWidth = 1.0;
          ctx.stroke();
        }
      }
    }
  }

  function renderLoop() {
    if (!isVisible) {
      animId = null;
      return;
    }

    ctx.clearRect(0, 0, width, height);
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';

    drawConnections(isDark);

    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw(isDark);
    }

    animId = requestAnimationFrame(renderLoop);
  }

  // Optimize performance: pause when tab inactive or scrolled out
  document.addEventListener('visibilitychange', () => {
    isVisible = !document.hidden;
    if (isVisible && !animId) renderLoop();
  });

  // Observe hero to throttle if deeply scrolled past
  const hero = document.getElementById('hero');
  if (hero && window.IntersectionObserver) {
    const obs = new IntersectionObserver((entries) => {
      const entry = entries[0];
      // Keep running while hero or near hero is visible
      isVisible = entry.isIntersecting || window.scrollY < window.innerHeight * 1.5;
      if (isVisible && !animId) renderLoop();
    }, { rootMargin: '200px' });
    obs.observe(hero);
  }

  renderLoop();

  function debounce(fn, ms) {
    let t;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...args), ms);
    };
  }
})();
