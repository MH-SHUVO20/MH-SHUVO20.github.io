/* ============================================================
   features.js — Audio Engine · Visit counter · GitHub stats · 
                 Copy buttons · Typing WPM · Last updated · Live clock
   ============================================================ */

// ── Web Audio Synthesizer (Zero asset dependencies) ─────────
let audioCtx = null;
let soundEnabled = localStorage.getItem('mhshuvo-sound') === 'enabled';

function getAudioContext() {
  if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioCtx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

window.playUISound = function(type) {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'click') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(820, now);
      osc.frequency.exponentialRampToValueAtTime(440, now + 0.05);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.start(now);
      osc.stop(now + 0.05);
    } else if (type === 'open') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.08);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.08);
    } else if (type === 'close') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(660, now);
      osc.frequency.exponentialRampToValueAtTime(330, now + 0.06);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.start(now);
      osc.stop(now + 0.06);
    } else if (type === 'copy') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, now); // D5
      osc.frequency.setValueAtTime(880, now + 0.05); // A5
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc.start(now);
      osc.stop(now + 0.14);
    } else if (type === 'switch') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      osc.start(now);
      osc.stop(now + 0.04);
    }
  } catch (e) {
    // Graceful fallback if audio context is blocked
  }
};

function initSoundToggle() {
  const toggleBtn = document.getElementById('soundToggle');
  if (!toggleBtn) return;

  function updateBtn() {
    toggleBtn.setAttribute('aria-pressed', String(soundEnabled));
    toggleBtn.innerHTML = soundEnabled
      ? '<i class="fas fa-volume-high"></i>'
      : '<i class="fas fa-volume-xmark"></i>';
    toggleBtn.title = soundEnabled ? 'Sound FX: ON (Click to mute)' : 'Sound FX: OFF (Click to unmute)';
  }

  updateBtn();

  toggleBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    localStorage.setItem('mhshuvo-sound', soundEnabled ? 'enabled' : 'disabled');
    updateBtn();
    if (soundEnabled) {
      window.playUISound('open');
      if (window.showToast) window.showToast('Sound effects enabled 🔊', 'info');
    } else {
      if (window.showToast) window.showToast('Sound effects muted 🔇', 'info');
    }
  });
}

// ── Animated number counting utility ─────────────────────────
function animNum(el, to, duration) {
  duration = duration || 1200;
  const start = performance.now();
  (function step(now) {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(to * eased).toLocaleString();
    if (t < 1) requestAnimationFrame(step);
  })(start);
}

// ── 1. Visit Counter ─────────────────────────────────────────
function initVisitCounter() {
  if (!sessionStorage.getItem('_vs')) {
    var v = parseInt(localStorage.getItem('_vc') || '0') + 1;
    localStorage.setItem('_vc', v);
    sessionStorage.setItem('_vs', '1');
  }
  var count = parseInt(localStorage.getItem('_vc') || '1');
  document.querySelectorAll('[data-visit-count]').forEach(function(el) {
    el.textContent = '…';
    var obs = new IntersectionObserver(function(entries) {
      if (entries[0].isIntersecting) {
        animNum(el, count, 1200);
        obs.disconnect();
      }
    }, { threshold: 0.1 });
    obs.observe(el);
  });
}

// ── 2. GitHub Live Stats ──────────────────────────────────────
var GH_SELECTORS = ['[data-gh-repos]', '[data-gh-stars]', '[data-gh-followers]'];

function initGitHubStats() {
  var GH_API = 'https://api.github.com';
  var GH_HEADERS = { 'Accept': 'application/vnd.github+json' };

  GH_SELECTORS.forEach(function(sel) {
    document.querySelectorAll(sel).forEach(function(el) {
      el.textContent = '…';
    });
  });

  function safeFetch(url) {
    return fetch(url, { headers: GH_HEADERS }).then(function(r) {
      if (!r.ok) throw new Error('GitHub API ' + r.status);
      return r.json();
    });
  }

  function showFallback() {
    GH_SELECTORS.forEach(function(sel) {
      document.querySelectorAll(sel).forEach(function(el) {
        el.textContent = '—';
      });
    });
  }

  Promise.all([
    safeFetch(GH_API + '/users/MH-SHUVO20'),
    safeFetch(GH_API + '/users/MH-SHUVO20/repos?per_page=100&sort=updated')
  ]).then(function(results) {
    var user  = results[0];
    var repos = results[1];

    if (!user || !user.login) { showFallback(); return; }

    var stars = Array.isArray(repos)
      ? repos.reduce(function(s, r) { return s + (r.stargazers_count || 0); }, 0)
      : 0;

    var map = {
      '[data-gh-repos]':     user.public_repos || 0,
      '[data-gh-stars]':     stars,
      '[data-gh-followers]': user.followers    || 0
    };

    Object.keys(map).forEach(function(sel) {
      document.querySelectorAll(sel).forEach(function(el) {
        animNum(el, map[sel], 1000);
      });
    });
  }).catch(showFallback);
}

// ── 3. Copy to Clipboard ──────────────────────────────────────
function initCopyButtons() {
  document.querySelectorAll('[data-copy]').forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      var text = btn.getAttribute('data-copy');
      var icon = btn.querySelector('i');

      var showSuccess = function() {
        window.playUISound('copy');
        if (icon) {
          var prev = icon.className;
          icon.className = 'fas fa-check';
          btn.classList.add('copy-success');
          setTimeout(function() {
            icon.className = prev;
            btn.classList.remove('copy-success');
          }, 2000);
        }
        if (window.showToast) {
          window.showToast('Copied to clipboard: ' + (text.length > 35 ? text.slice(0, 32) + '...' : text), 'success');
        }
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(showSuccess);
      } else {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
        document.body.appendChild(ta);
        ta.focus(); ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showSuccess();
      }
    });
  });
}

// ── 4. Last Updated Badge ─────────────────────────────────────
function initLastUpdated() {
  var el = document.getElementById('lastUpdated');
  if (!el) return;
  var d = new Date(document.lastModified);
  var valid = d && d.getFullYear() > 2020;
  var display = (valid ? d : new Date()).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric'
  });
  el.textContent = display;
}

// ── 5. Live Clock & Topbar Greeting ───────────────────────────
function initLiveClock() {
  var timeEl  = document.getElementById('topbarTime');
  var dateEl  = document.getElementById('topbarDate');
  var greetEl = document.getElementById('topbarGreeting');

  function tick() {
    var now  = new Date();
    var h    = now.getHours();
    var m    = now.getMinutes();
    var s    = now.getSeconds();
    var pad  = function(n) { return String(n).padStart(2, '0'); };
    var ampm = h >= 12 ? 'PM' : 'AM';
    var h12  = h % 12 || 12;

    if (timeEl) {
      timeEl.textContent = (window.innerWidth <= 480)
        ? pad(h12) + ':' + pad(m) + ' ' + ampm
        : pad(h12) + ':' + pad(m) + ':' + pad(s) + ' ' + ampm;
    }

    var heroTimeEl = document.getElementById('heroLocalTime');
    if (heroTimeEl) {
      heroTimeEl.textContent = pad(h12) + ':' + pad(m) + ' ' + ampm;
    }

    if (dateEl) {
      dateEl.textContent = now.toLocaleDateString('en-US', {
        weekday: 'short', year: 'numeric', month: 'short', day: 'numeric'
      });
    }

    if (greetEl) {
      var greeting =
        (h >= 5  && h < 12) ? '☀️ Good Morning'    :
        (h >= 12 && h < 17) ? '🌤️ Good Afternoon' :
        (h >= 17 && h < 21) ? '🌆 Good Evening'    :
                              '🌙 Good Night';
      greetEl.textContent = greeting;
    }
  }

  tick();
  setInterval(tick, 1000);
}

// ── Boot ──────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function() {
  initLiveClock();
  initSoundToggle();
  initVisitCounter();
  initGitHubStats();
  initLastUpdated();
  setTimeout(initCopyButtons, 800);
});
