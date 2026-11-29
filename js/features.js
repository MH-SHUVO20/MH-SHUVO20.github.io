/* GitHub repository statistics, clipboard copy buttons, and last-updated label */

function animNum(el, to, duration) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = Number(to).toLocaleString();
    return;
  }
  const ms = duration || 900;
  const start = performance.now();
  (function step(now) {
    const t = Math.min((now - start) / ms, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(to * eased).toLocaleString();
    if (t < 1) requestAnimationFrame(step);
  })(start);
}

const GH_SELECTORS = ['[data-gh-repos]', '[data-gh-stars]', '[data-gh-followers]'];

function initGitHubStats() {
  const GH_API = 'https://api.github.com';
  const GH_HEADERS = { Accept: 'application/vnd.github+json' };

  GH_SELECTORS.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      el.textContent = 'Loading...';
    });
  });

  function safeFetch(url) {
    return fetch(url, { headers: GH_HEADERS }).then(r => {
      if (!r.ok) throw new Error('GitHub API ' + r.status);
      return r.json();
    });
  }

  function showFallback() {
    GH_SELECTORS.forEach(sel => {
      document.querySelectorAll(sel).forEach(el => {
        el.textContent = 'Unavailable';
      });
    });
  }

  Promise.all([
    safeFetch(GH_API + '/users/MH-SHUVO20'),
    safeFetch(GH_API + '/users/MH-SHUVO20/repos?per_page=100&sort=updated'),
  ]).then(results => {
    const user = results[0];
    const repos = results[1];
    if (!user || !user.login) {
      showFallback();
      return;
    }

    const stars = Array.isArray(repos)
      ? repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0)
      : 0;

    const map = {
      '[data-gh-repos]': user.public_repos || 0,
      '[data-gh-stars]': stars,
      '[data-gh-followers]': user.followers || 0,
    };

    Object.keys(map).forEach(sel => {
      document.querySelectorAll(sel).forEach(el => {
        animNum(el, map[sel], 900);
      });
    });
  }).catch(showFallback);
}

function initCopyButtons() {
  document.addEventListener('click', e => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();

    const text = btn.getAttribute('data-copy');
    if (!text) return;
    const icon = btn.querySelector('i');

    const showSuccess = () => {
      if (icon) {
        const prev = icon.className;
        icon.className = 'fas fa-check';
        btn.classList.add('copy-success');
        setTimeout(() => {
          icon.className = prev;
          btn.classList.remove('copy-success');
        }, 2000);
      }
      if (window.showToast) {
        window.showToast('Copied to clipboard: ' + (text.length > 35 ? text.slice(0, 32) + '...' : text), 'success');
      }
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(showSuccess).catch(() => {});
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showSuccess();
    }
  });
}

function initLastUpdated() {
  const el = document.getElementById('lastUpdated');
  if (!el) return;
  const d = new Date(document.lastModified);
  const valid = d && !Number.isNaN(d.getTime()) && d.getFullYear() > 2020;
  const display = (valid ? d : new Date()).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
  el.textContent = display;
}

document.addEventListener('DOMContentLoaded', () => {
  initGitHubStats();
  initLastUpdated();
  initCopyButtons();
});
