/* App initialization: mobile menu, OS-aware theme toggle, contact presets/form, back-to-top */

(function initMobileNav() {
  const ham = document.getElementById('hamburger');
  const menu = document.getElementById('navMenu');
  if (!ham || !menu) return;

  ham.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    ham.classList.toggle('open', isOpen);
    ham.setAttribute('aria-expanded', String(isOpen));
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      ham.classList.remove('open');
      menu.classList.remove('open');
      ham.setAttribute('aria-expanded', 'false');
    });
  });
})();

(function initTheme() {
  const btn = document.getElementById('themeToggle');
  if (!btn) return;

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    btn.innerHTML = isDark
      ? '<i class="fas fa-sun" aria-hidden="true"></i>'
      : '<i class="fas fa-moon" aria-hidden="true"></i>';
    btn.setAttribute('aria-pressed', String(isDark));
    btn.setAttribute('aria-label', isDark ? 'Switch to light color theme' : 'Switch to dark color theme');
    btn.title = isDark ? 'Switch to light mode' : 'Switch to dark mode';
  }

  const saved = localStorage.getItem('mhshuvo-theme');
  const initial = saved === 'dark' ? 'dark' : 'light';
  applyTheme(initial);

  btn.addEventListener('click', () => {
    const isCurrentlyDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const next = isCurrentlyDark ? 'light' : 'dark';
    applyTheme(next);
    try {
      localStorage.setItem('mhshuvo-theme', next);
    } catch (e) {}
  });
})();

(function initHeroPortraitFallback() {
  document.addEventListener('DOMContentLoaded', () => {
    const img = document.querySelector('.dossier-img');
    if (!img) return;
    img.addEventListener('error', () => {
      img.style.display = 'none';
      const placeholder = img.nextElementSibling;
      if (placeholder) placeholder.style.display = 'flex';
    }, { once: true });
  });
})();

(function initExternalLinks() {
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('a[target="_blank"]').forEach(link => {
      const rel = new Set((link.getAttribute('rel') || '').split(/\s+/).filter(Boolean));
      rel.add('noopener');
      rel.add('noreferrer');
      link.setAttribute('rel', Array.from(rel).join(' '));
    });
  });
})();

(function initContactPresets() {
  document.addEventListener('DOMContentLoaded', () => {
    const wrap = document.getElementById('contactPresets');
    const presets = window.PORTFOLIO_DATA?.contactPresets;
    const subjEl = document.getElementById('cSubject');
    const msgEl = document.getElementById('cMsg');
    const charCount = document.getElementById('charCount');
    if (!wrap || !Array.isArray(presets) || !subjEl || !msgEl) return;

    wrap.innerHTML = presets.map(p => `
      <button type="button" class="contact-preset-btn" data-preset="${p.id}">
        <i class="fas fa-bolt" aria-hidden="true"></i>
        <span>${p.label}</span>
      </button>
    `).join('');

    wrap.addEventListener('click', e => {
      const btn = e.target.closest('.contact-preset-btn');
      if (!btn) return;
      const preset = presets.find(item => item.id === btn.dataset.preset);
      if (!preset) return;
      wrap.querySelectorAll('.contact-preset-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      subjEl.value = preset.subject;
      msgEl.value = preset.template;
      msgEl.classList.remove('error');
      msgEl.removeAttribute('aria-invalid');
      const errMsg = document.getElementById('errMsg');
      if (errMsg) errMsg.textContent = '';
      if (charCount) charCount.textContent = `${msgEl.value.length} / 500`;
      msgEl.focus();
    });
  });
})();

(function initContactForm() {
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('formSubmit');
  const successEl = document.getElementById('formSuccess');
  const errorEl = document.getElementById('formError');
  const errorTextEl = document.getElementById('formErrorText');
  const msgEl = document.getElementById('cMsg');
  const charCount = document.getElementById('charCount');
  if (!form) return;

  const formInitTime = Date.now();

  msgEl?.addEventListener('input', () => {
    const len = msgEl.value.length;
    if (charCount) charCount.textContent = `${len} / 500`;
    const overLimit = len > 500;
    msgEl.classList.toggle('error', overLimit);
    if (!overLimit && msgEl.value.trim() !== '') {
      msgEl.removeAttribute('aria-invalid');
      setErrorText('errMsg', '');
    }
  });

  function setErrorText(id, text) {
    const errEl = document.getElementById(id);
    if (errEl) errEl.textContent = text;
  }

  function validate() {
    let valid = true;
    let firstInvalid = null;
    const name = document.getElementById('cName');
    const email = document.getElementById('cEmail');
    const msg = document.getElementById('cMsg');

    if (!name || name.value.trim() === '') {
      name?.classList.add('error');
      name?.setAttribute('aria-invalid', 'true');
      setErrorText('errName', 'Name is required.');
      valid = false;
      if (!firstInvalid) firstInvalid = name;
    } else {
      name.classList.remove('error');
      name.removeAttribute('aria-invalid');
      setErrorText('errName', '');
    }

    if (!email || email.value.trim() === '') {
      email?.classList.add('error');
      email?.setAttribute('aria-invalid', 'true');
      setErrorText('errEmail', 'Email is required.');
      valid = false;
      if (!firstInvalid) firstInvalid = email;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      email.classList.add('error');
      email.setAttribute('aria-invalid', 'true');
      setErrorText('errEmail', 'Enter a valid email address.');
      valid = false;
      if (!firstInvalid) firstInvalid = email;
    } else {
      email.classList.remove('error');
      email.removeAttribute('aria-invalid');
      setErrorText('errEmail', '');
    }

    if (!msg || msg.value.trim() === '') {
      msg?.classList.add('error');
      msg?.setAttribute('aria-invalid', 'true');
      setErrorText('errMsg', 'Message is required.');
      valid = false;
      if (!firstInvalid) firstInvalid = msg;
    } else if (msg.value.trim().length > 500) {
      msg.classList.add('error');
      msg.setAttribute('aria-invalid', 'true');
      setErrorText('errMsg', 'Please keep the message within 500 characters.');
      valid = false;
      if (!firstInvalid) firstInvalid = msg;
    } else {
      msg.classList.remove('error');
      msg.removeAttribute('aria-invalid');
      setErrorText('errMsg', '');
    }

    if (firstInvalid && typeof firstInvalid.focus === 'function') {
      firstInvalid.focus();
    }
    return valid;
  }

  function showInlineError(html) {
    if (errorTextEl) errorTextEl.innerHTML = html;
    if (errorEl) errorEl.classList.add('show');
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (successEl) successEl.classList.remove('show');
    if (errorEl) errorEl.classList.remove('show');

    const botcheckEl = document.getElementById('cBotcheck') || form.querySelector('input[name="botcheck"]');
    if (botcheckEl && botcheckEl.checked) {
      showInlineError('Submission blocked by spam verification. Please email <a href="mailto:mdmehedihasanshuvo994@gmail.com">mdmehedihasanshuvo994@gmail.com</a> directly.');
      return;
    }

    if (Date.now() - formInitTime < 1500) {
      showInlineError('Please wait a moment before submitting the form, or email <a href="mailto:mdmehedihasanshuvo994@gmail.com">mdmehedihasanshuvo994@gmail.com</a> directly.');
      return;
    }

    if (!validate()) return;

    const name = document.getElementById('cName').value.trim();
    const email = document.getElementById('cEmail').value.trim();
    const subject = (document.getElementById('cSubject')?.value || '').trim();
    const msg = document.getElementById('cMsg').value.trim();

    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    submitBtn.setAttribute('aria-busy', 'true');

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          access_key: '015002c0-b6bc-4eb0-92c9-4a1baf53e418',
          name,
          email,
          subject: subject || 'Portfolio Contact from ' + name,
          message: msg,
          from_name: 'MH Shuvo Portfolio',
          botcheck: false,
        }),
      });

      const data = await res.json();
      if (data.success) {
        if (successEl) successEl.classList.add('show');
        form.reset();
        if (charCount) charCount.textContent = '0 / 500';
        if (window.showToast) window.showToast('Message sent. I will reply soon.', 'success');
      } else {
        throw new Error(data.message || 'Submission failed');
      }
    } catch (err) {
      showInlineError('Could not send via the web form right now. Please email <a href="mailto:mdmehedihasanshuvo994@gmail.com">mdmehedihasanshuvo994@gmail.com</a> directly.');
      if (window.showToast) window.showToast('Message could not be sent. Please email directly.', 'error');
      console.error('Web3Forms error:', err);
    } finally {
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
      submitBtn.removeAttribute('aria-busy');
    }
  });
})();

(function initBackTop() {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'back-top';
  btn.innerHTML = '<i class="fas fa-arrow-up" aria-hidden="true"></i>';
  btn.title = 'Back to top';
  btn.setAttribute('aria-label', 'Back to top');
  btn.addEventListener('click', () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      document.documentElement.getAttribute('data-reduce-motion') === 'true';
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  });
  document.body.appendChild(btn);
})();

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const href = anchor.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        document.documentElement.getAttribute('data-reduce-motion') === 'true';
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  });
});
