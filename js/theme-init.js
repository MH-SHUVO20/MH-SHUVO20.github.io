/* Synchronous pre-paint theme/motion hydration and legacy root anchor forwarding */
(function () {
  var html = document.documentElement;
  try {
    var savedTheme = localStorage.getItem('mhshuvo-theme');
    var useLight = savedTheme === 'light' ||
      (savedTheme !== 'dark' && window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches);
    if (useLight) html.setAttribute('data-theme', 'light');
    else html.removeAttribute('data-theme');

    var paused = localStorage.getItem('mhshuvo-canvas-paused') === 'true' ||
      (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (paused) html.setAttribute('data-reduce-motion', 'true');
  } catch (e) {}

  var path = window.location.pathname || '/';
  var isHome = path === '/' || /\/index\.html?$/.test(path);
  var hash = window.location.hash || '';
  if (!isHome || !hash) return;

  if (hash.indexOf('#blog/') === 0 || hash === '#blog') {
    window.location.replace('blog.html' + hash);
  } else if (hash.indexOf('#project/') === 0 || hash === '#projects') {
    window.location.replace('projects.html' + hash);
  } else if (hash === '#research') {
    window.location.replace('research.html');
  } else if (hash === '#contact') {
    window.location.replace('contact.html');
  } else if (/^#(about|skills|experience|education|coursework|certifications|resume|video-cv)$/.test(hash)) {
    window.location.replace('about.html' + hash);
  }
})();
