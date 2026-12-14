/* Synchronous pre-paint theme/motion hydration and legacy root anchor forwarding */
(function () {
  var html = document.documentElement;
  try {
    var savedTheme = localStorage.getItem('mhshuvo-theme');
    if (savedTheme === 'dark') html.setAttribute('data-theme', 'dark');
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
  } else if (/^#(about|skills|experience|education|coursework|certifications|references|resume|video-cv)$/.test(hash)) {
    window.location.replace('about.html' + hash);
  }
})();
