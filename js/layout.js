/* Shared navigation chrome, footer shell, command palette container, and route active state */

(function initSharedLayout() {
  const PAGE_ID = document.body.dataset.page || 'home';

  function syncNavActive() {
    document.querySelectorAll('#navMenu .nav-link[data-page]').forEach(link => {
      const match = link.dataset.page === PAGE_ID;
      link.classList.toggle('active', match);
      if (match) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  function renderSharedFooter() {
    const footer = document.getElementById('footer');
    if (!footer || footer.dataset.hydrated === 'true') return;
    footer.dataset.hydrated = 'true';
    footer.innerHTML = `
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="footer-logo">MH <span>Shuvo</span></div>
          <p>AI Engineer &amp; Researcher. B.Sc. CSE (AIUB, 2026), Dhaka, Bangladesh.</p>
          <div class="footer-socials">
            <a href="https://github.com/MH-SHUVO20" target="_blank" rel="noopener noreferrer" title="GitHub" aria-label="GitHub profile"><i class="fab fa-github" aria-hidden="true"></i></a>
            <a href="https://linkedin.com/in/mh-shuvo-aiub/" target="_blank" rel="noopener noreferrer" title="LinkedIn" aria-label="LinkedIn profile"><i class="fab fa-linkedin" aria-hidden="true"></i></a>
            <a href="mailto:mdmehedihasanshuvo994@gmail.com" title="Email" aria-label="Email Md. Mehedi Hasan Shuvo"><i class="fas fa-envelope" aria-hidden="true"></i></a>
            <a href="https://scholar.google.com/citations?user=yZ4wglYAAAAJ&amp;hl=en" target="_blank" rel="noopener noreferrer" title="Google Scholar" aria-label="Google Scholar profile"><i class="fas fa-graduation-cap" aria-hidden="true"></i></a>
            <a href="rss.xml" target="_blank" rel="noopener noreferrer" title="RSS Feed" aria-label="Engineering Blog RSS Feed"><i class="fas fa-rss" aria-hidden="true"></i></a>
          </div>
        </div>

        <div class="footer-links-col">
          <h3>Pages</h3>
          <ul>
            <li><a href="index.html">Home</a></li>
            <li><a href="projects.html">Projects Lab</a></li>
            <li><a href="research.html">Research Archive</a></li>
            <li><a href="blog.html">Engineering Blog</a></li>
            <li><a href="about.html">About &amp; Resume</a></li>
            <li><a href="contact.html">Contact &amp; Links</a></li>
            <li><a href="about.html#experience">Experience</a></li>
            <li><a href="about.html#certifications">Certifications</a></li>
          </ul>
        </div>

        <div class="footer-newsletter">
          <h3>Direct Contact</h3>
          <p>Available for AI/ML engineering roles, research collaborations, and technical writing discussions.</p>
          <a href="contact.html" class="footer-cta">Open Inquiry Form</a>
        </div>
      </div>

      <div class="footer-meta" id="footerGithubStats">
        <span class="fm-item"><i class="fab fa-github" aria-hidden="true"></i> <span data-gh-repos>Loading...</span>&nbsp;public repos</span>
        <span class="fm-sep" aria-hidden="true">&middot;</span>
        <span class="fm-item"><i class="fas fa-star" aria-hidden="true"></i> <span data-gh-stars>Loading...</span>&nbsp;GitHub stars</span>
        <span class="fm-sep" aria-hidden="true">&middot;</span>
        <span class="fm-item"><i class="fas fa-users" aria-hidden="true"></i> <span data-gh-followers>Loading...</span>&nbsp;followers</span>
        <span class="fm-sep" aria-hidden="true">&middot;</span>
        <span class="fm-item"><i class="fas fa-sync-alt" aria-hidden="true"></i> Synced <span id="lastUpdated">Loading...</span></span>
      </div>

      <div class="footer-bottom">
        <span>&copy; 2026 Md. Mehedi Hasan Shuvo &middot; IEEE Member &middot; AIUB</span>
        <span>Dhaka, Bangladesh</span>
      </div>
    `;
  }

  function ensureCommandPaletteDOM() {
    if (document.getElementById('commandPaletteModal')) return;
    const wrapper = document.createElement('div');
    wrapper.innerHTML = `
      <div class="modal-overlay cmd-modal-overlay" id="commandPaletteModal" role="dialog" aria-modal="true" aria-labelledby="cmdInput">
        <div class="cmd-modal-box" id="cmdPaletteBox">
          <div class="cmd-header">
            <i class="fas fa-search cmd-search-icon" aria-hidden="true"></i>
            <input type="text" id="cmdInput" class="cmd-input" placeholder="Search pages, articles, papers, or projects..." aria-label="Command search input" autocomplete="off" spellcheck="false">
            <button type="button" class="cmd-close-btn" id="closeCmdPalette" aria-label="Close command palette"><kbd>ESC</kbd></button>
          </div>
          <div class="cmd-results" id="cmdResults"></div>
          <div class="cmd-footer">
            <div class="cmd-footer-keys">
              <span><kbd>Up</kbd><kbd>Down</kbd> Navigate</span>
              <span><kbd>Enter</kbd> Select</span>
              <span><kbd>ESC</kbd> Close</span>
            </div>
            <div class="cmd-footer-brand">
              <span>MH Shuvo &middot; mhshuvo.me</span>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(wrapper.firstElementChild);
  }

  function ensureBibtexModalDOM() {
    if (document.getElementById('bibtexModal')) return;
    if (PAGE_ID !== 'home' && PAGE_ID !== 'research') return;
    const wrapper = document.createElement('div');
    wrapper.innerHTML = `
      <div class="modal-overlay" id="bibtexModal" role="dialog" aria-modal="true" aria-labelledby="bibtexTitle">
        <div class="modal-box modal-bibtex" id="bibtexModalBox">
          <button type="button" class="modal-close" id="closeBibtexModal" aria-label="Close BibTeX modal"><i class="fas fa-times" aria-hidden="true"></i></button>
          <div class="bibtex-modal-header">
            <div class="bibtex-icon" aria-hidden="true"><i class="fas fa-quote-left"></i></div>
            <div class="bibtex-header-text">
              <span class="bibtex-modal-badge">BibTeX Citation</span>
              <h3 class="bibtex-modal-title" id="bibtexTitle">Paper Citation</h3>
            </div>
          </div>
          <div class="bibtex-modal-body">
            <pre class="bibtex-code-wrap"><code id="bibtexCode"></code></pre>
          </div>
          <div class="bibtex-modal-footer">
            <button type="button" class="cta-secondary btn-download-bibtex" id="downloadBibtexBtn">
              <i class="fas fa-download" aria-hidden="true"></i>
              <span>Download .bib</span>
            </button>
            <button type="button" class="cta-primary btn-copy-bibtex" id="copyBibtexBtn">
              <i class="fas fa-copy" aria-hidden="true"></i>
              <span>Copy BibTeX</span>
            </button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(wrapper.firstElementChild);
  }

  syncNavActive();
  renderSharedFooter();
  ensureCommandPaletteDOM();
  ensureBibtexModalDOM();
})();
