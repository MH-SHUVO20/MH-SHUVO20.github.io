/* ============================================================
   cursor.js — Interactive Magnetic Custom Cursor
   Graceful degradation on touch/coarse devices
   ============================================================ */

(function initCustomCursor() {
  // Gracefully disable on mobile / touch devices
  if (window.matchMedia('(pointer: coarse)').matches) {
    return;
  }

  const dot = document.getElementById('cursorDot');
  const outline = document.getElementById('cursorOutline');
  if (!dot || !outline) return;

  let mouseX = -100, mouseY = -100;
  let outlineX = -100, outlineY = -100;
  let cursorVisible = false;
  let isHovering = false;
  let isClicking = false;

  // Track mouse
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (!cursorVisible) {
      dot.style.opacity = '1';
      outline.style.opacity = '1';
      cursorVisible = true;
    }
  }, { passive: true });

  // Spring lerp loop
  function renderCursor() {
    // Lerp factor
    const ease = isHovering ? 0.22 : 0.16;
    outlineX += (mouseX - outlineX) * ease;
    outlineY += (mouseY - outlineY) * ease;

    dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) ${isClicking ? 'scale(0.7)' : 'scale(1)'}`;
    outline.style.transform = `translate3d(${outlineX}px, ${outlineY}px, 0) translate(-50%, -50%) ${isClicking ? 'scale(0.85)' : isHovering ? 'scale(1.5)' : 'scale(1)'}`;

    requestAnimationFrame(renderCursor);
  }
  requestAnimationFrame(renderCursor);

  // Mouse down / up
  window.addEventListener('mousedown', () => {
    isClicking = true;
    dot.classList.add('clicking');
    outline.classList.add('clicking');
  });

  window.addEventListener('mouseup', () => {
    isClicking = false;
    dot.classList.remove('clicking');
    outline.classList.remove('clicking');
  });

  // Interactive element hover selectors
  const interactiveSelector = `
    a, button, input, textarea, select, 
    .skill-card, .project-card, .paper-card, 
    .info-card, .edu-item, .contact-link-item, 
    .proj-filter, .skill-tab, .chip, .open-project-modal, 
    .open-cert-modal, .copy-btn, .command-item, .cite-btn
  `;

  document.addEventListener('mouseover', (e) => {
    const target = e.target.closest(interactiveSelector);
    if (target) {
      isHovering = true;
      outline.classList.add('hovering');
      dot.classList.add('hovering');
    }
  });

  document.addEventListener('mouseout', (e) => {
    const target = e.target.closest(interactiveSelector);
    if (target) {
      isHovering = false;
      outline.classList.remove('hovering');
      dot.classList.remove('hovering');
    }
  });

  // Hide cursor on window leave
  document.addEventListener('mouseleave', () => {
    dot.style.opacity = '0';
    outline.style.opacity = '0';
    cursorVisible = false;
  });

  document.addEventListener('mouseenter', () => {
    if (mouseX > 0 && mouseY > 0) {
      dot.style.opacity = '1';
      outline.style.opacity = '1';
      cursorVisible = true;
    }
  });
})();
