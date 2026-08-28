/* ============================================================
   components.js — Dynamic component rendering from data.js
   Interactive Project & Research Explorer, 3D Card Tilt,
   BibTeX Citation Generator, and Spotlight Command Palette (Cmd+K)
   ============================================================ */

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[char]));
}

function getYouTubeId(url) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtu.be')) return parsed.pathname.split('/').filter(Boolean)[0] || '';
    if (parsed.searchParams.get('v')) return parsed.searchParams.get('v');
    const parts = parsed.pathname.split('/').filter(Boolean);
    const marker = parts.findIndex(part => ['embed', 'shorts', 'live'].includes(part));
    return marker >= 0 ? parts[marker + 1] || '' : '';
  } catch {
    return '';
  }
}

// ── Skills Grid ──────────────────────────────────────────────
function renderSkills() {
  const grid = document.getElementById('skillsGrid');
  if (!grid || !window.PORTFOLIO_DATA) return;
  grid.innerHTML = '';

  PORTFOLIO_DATA.skills.forEach((s, i) => {
    const card = document.createElement('div');
    card.className = 'skill-card';
    card.dataset.cat = s.cat;
    card.setAttribute('data-aos', 'fade-up');
    card.setAttribute('data-aos-delay', String((i % 3) * 100));
    card.innerHTML = `
      <div class="sc-icon">${s.icon}</div>
      <div class="sc-cat">${s.category}</div>
      <div class="sc-title">${s.title}</div>
      <div class="sc-tags">
        ${s.tags.map(t => `<span class="sc-tag">${escapeHTML(t)}</span>`).join('')}
      </div>
    `;
    grid.appendChild(card);
  });

  // Filter tabs
  document.querySelectorAll('.skill-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      if (window.playUISound) window.playUISound('switch');
      document.querySelectorAll('.skill-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.dataset.filter;
      document.querySelectorAll('.skill-card').forEach(card => {
        const match = filter === 'all' || card.dataset.cat === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });
}

// ── Research List ─────────────────────────────────────────────
function renderResearch() {
  const list = document.getElementById('researchList');
  if (!list || !window.PORTFOLIO_DATA) return;
  list.innerHTML = '';

  PORTFOLIO_DATA.research.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'paper-card';
    card.dataset.num = p.num;
    card.dataset.title = (p.title || '').toLowerCase();
    card.dataset.venue = (p.venue || '').toLowerCase();
    card.setAttribute('data-aos', 'fade-up');
    card.setAttribute('data-aos-delay', String(i * 80));

    const badgesHTML = p.badges.map(b => {
      const cls = ['Published', 'CORE RANKED', 'First Author'].includes(b) ? 'paper-badge' : 'paper-badge review';
      return `<span class="${cls}">${escapeHTML(b)}</span>`;
    }).join('');

    const linkHTML = p.link
      ? `<a href="${p.link}" target="_blank" rel="noopener noreferrer" class="paper-link"><i class="fas fa-external-link-alt"></i> IEEE Xplore</a>`
      : `<span class="paper-link disabled"><i class="fas fa-clock"></i> Processing</span>`;

    const citeBtn = p.bibtex ? `
      <button type="button" class="paper-link cite-btn open-bibtex-modal" data-num="${p.num}" title="Cite this paper in BibTeX">
        <i class="fas fa-quote-left"></i> BibTeX
      </button>
    ` : '';

    card.innerHTML = `
      <div class="paper-idx">${p.num}</div>
      <div class="paper-body">
        <h3>${escapeHTML(p.title)}</h3>
        <div class="paper-meta">
          <span class="paper-venue">${escapeHTML(p.venue)}</span>
          ${badgesHTML}
          ${p.doi ? `<span class="paper-badge review">DOI: ${escapeHTML(p.doi)}</span>` : ''}
        </div>
      </div>
      <div class="paper-actions">
        ${linkHTML}
        ${citeBtn}
      </div>
    `;
    list.appendChild(card);
  });
}

// ── Upcoming Research ─────────────────────────────────────────
function renderUpcomingResearch() {
  const list = document.getElementById('upcomingResearchList');
  if (!list || !window.PORTFOLIO_DATA || !PORTFOLIO_DATA.upcomingResearch) return;
  list.innerHTML = '';

  PORTFOLIO_DATA.upcomingResearch.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'paper-card paper-card--upcoming';
    card.dataset.num = p.num;
    card.dataset.title = (p.title || '').toLowerCase();
    card.dataset.venue = (p.venue || '').toLowerCase();
    card.setAttribute('data-aos', 'fade-up');
    card.setAttribute('data-aos-delay', String(i * 80));

    const isUnderReview = p.status === 'under-review';
    const isAccepted = p.status === 'accepted';
    const badgeClass = isAccepted
      ? 'badge-upcoming badge-upcoming--inline'
      : isUnderReview
        ? 'badge-upcoming badge-upcoming--inline'
        : 'badge-upcoming badge-upcoming--inline badge-upcoming--amber';
    const badgeLabel = isAccepted ? 'Accepted' : isUnderReview ? 'Under Review' : 'Coming Soon';
    const extraBadgesHTML = (p.badges || []).map(b => `<span class="paper-badge">${escapeHTML(b)}</span>`).join('');
    const actionLabel = p.ctaLabel || (isAccepted ? 'Accepted Paper' : 'Coming Soon');

    const citeBtn = p.bibtex ? `
      <button type="button" class="paper-link cite-btn open-bibtex-modal" data-num="${p.num}" title="Cite this paper in BibTeX">
        <i class="fas fa-quote-left"></i> BibTeX
      </button>
    ` : '';

    card.innerHTML = `
      <div class="paper-idx">${p.num}</div>
      <div class="paper-body">
        <h3>${escapeHTML(p.title)}</h3>
        <div class="paper-meta">
          <span class="paper-venue">${escapeHTML(p.venue)}</span>
          <span class="${badgeClass}">${badgeLabel}</span>
          ${extraBadgesHTML}
        </div>
      </div>
      <div class="paper-actions">
        <span class="coming-soon-btn" aria-disabled="true">${actionLabel}</span>
        ${citeBtn}
      </div>
    `;
    list.appendChild(card);
  });
}

// ── Research Live Search ──────────────────────────────────────
function initResearchSearch() {
  const searchInput = document.getElementById('researchSearchInput');
  if (!searchInput) return;

  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    const papers = document.querySelectorAll('#research .paper-card');
    papers.forEach(card => {
      const title = card.dataset.title || '';
      const venue = card.dataset.venue || '';
      const num = card.dataset.num || '';
      const matches = !q || title.includes(q) || venue.includes(q) || num.includes(q);
      card.classList.toggle('hidden', !matches);
    });
  });
}

// ── Projects Rendering & Interactive Filters ──────────────────
function getProjectBadge(project) {
  if (project.featured && project.featuredLabel) {
    return { label: project.featuredLabel, cls: 'proj-avail-badge--featured', icon: 'fas fa-star' };
  }
  if (project.video) return { label: 'Demo', cls: 'proj-avail-badge--demo', icon: 'fas fa-play' };
  if (project.demo) return { label: 'Live', cls: 'proj-avail-badge--live', icon: 'fas fa-rocket' };
  if (project.github) return { label: 'Code', cls: 'proj-avail-badge--github', icon: 'fab fa-github' };
  return { label: 'Case Study', cls: 'proj-avail-badge--case', icon: 'fas fa-file-lines' };
}

let activeProjectCategory = 'all';
let currentProjectSearch = '';

function applyProjectFilters() {
  const cards = document.querySelectorAll('.project-card');
  const emptyState = document.getElementById('projectsEmptyState');
  const countEl = document.getElementById('projectResultCount');
  let visibleCount = 0;

  cards.forEach(c => {
    const catMatch = activeProjectCategory === 'all' || c.dataset.cat === activeProjectCategory;
    const textData = (c.dataset.search || '').toLowerCase();
    const searchMatch = !currentProjectSearch || textData.includes(currentProjectSearch);

    const show = catMatch && searchMatch;
    c.classList.toggle('hidden', !show);
    if (show) visibleCount++;
  });

  if (countEl) {
    countEl.textContent = `${visibleCount} of ${cards.length} projects`;
  }
  if (emptyState) {
    emptyState.classList.toggle('hidden', visibleCount > 0);
  }
}

function getProjectSlug(p) {
  if (p.demo) {
    try {
      const url = new URL(p.demo);
      return url.hostname + (url.pathname !== '/' && url.pathname.length < 24 ? url.pathname : '');
    } catch {
      return p.demo.replace(/^https?:\/\//, '');
    }
  }
  if (p.github) {
    return p.github.replace('https://github.com/', 'github.com/');
  }
  if (p.cat === 'cv') return `${p.id}.py [yolov11-cv]`;
  if (p.cat === 'llm') return `${p.id}.py [rag-pipeline]`;
  if (p.cat === 'ml') return `${p.id}.ipynb [ml-model]`;
  return `${p.id}.app [system]`;
}

function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid || !window.PORTFOLIO_DATA) return;
  grid.innerHTML = '';

  const projects = [...PORTFOLIO_DATA.projects].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));

  projects.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = `project-card${p.featured ? ' project-card--featured' : ''}`;
    card.dataset.cat = p.cat;
    card.dataset.search = `${p.title} ${p.description} ${p.kicker || ''} ${(p.stack || []).join(' ')} ${p.catLabel || ''}`;
    card.setAttribute('data-aos', 'fade-up');
    card.setAttribute('data-aos-delay', String((i % 3) * 80));

    const title = escapeHTML(p.title);
    const catLabel = escapeHTML(p.catLabel);
    const emoji = escapeHTML(p.emoji || 'AI');
    const badge = getProjectBadge(p);
    const slug = getProjectSlug(p);
    const availBadge = `
      <div class="proj-avail-badge ${badge.cls}">
        <i class="${badge.icon}"></i>
        <span>${escapeHTML(badge.label)}</span>
      </div>`;

    const windowChrome = `
      <div class="project-window-chrome" aria-hidden="true">
        <div class="pwc-dots">
          <span class="pwc-dot pwc-dot--red"></span>
          <span class="pwc-dot pwc-dot--yellow"></span>
          <span class="pwc-dot pwc-dot--green"></span>
        </div>
        <div class="pwc-slug" title="${escapeHTML(slug)}">${escapeHTML(slug)}</div>
        <div class="pwc-badge">${badge.cls.includes('live') || p.featured ? '<span class="pwc-pulse"></span>' : ''}${escapeHTML(badge.label)}</div>
      </div>`;

    let mediaInner;
    if (p.video) {
      const youtubeId = getYouTubeId(p.video);
      if (youtubeId) {
        mediaInner = `
          <img src="https://img.youtube.com/vi/${escapeHTML(youtubeId)}/hqdefault.jpg" alt="${title}" class="project-thumb" loading="lazy" decoding="async">
          <div class="project-media-placeholder" hidden>${emoji}</div>
          <div class="project-play-btn">
            <div class="play-icon"><i class="fas fa-play"></i></div>
          </div>
          <div class="project-overlay"></div>
          <span class="project-cat-chip">${catLabel}</span>`;
      } else if (p.video.includes('drive.google.com')) {
        const thumbInner = p.image
          ? `<img src="${escapeHTML(p.image)}" alt="${title}" class="project-thumb" loading="lazy" decoding="async"><div class="project-media-placeholder" hidden>${emoji}</div>`
          : `<div class="project-media-placeholder">${emoji}</div>`;
        mediaInner = `
          ${thumbInner}
          <div class="project-play-btn">
            <div class="play-icon"><i class="fas fa-play"></i></div>
          </div>
          <div class="project-overlay"></div>
          <span class="project-cat-chip">${catLabel}</span>`;
      } else {
        mediaInner = `
          <video class="project-thumb" muted loop playsinline preload="none" data-src="${escapeHTML(p.video)}"></video>
          <div class="project-play-btn">
            <div class="play-icon"><i class="fas fa-play"></i></div>
          </div>
          <div class="project-overlay"></div>
          <span class="project-cat-chip">${catLabel}</span>`;
      }
    } else if (p.image) {
      mediaInner = `
        <img src="${escapeHTML(p.image)}" alt="${title}" class="project-thumb" loading="lazy" decoding="async">
        <div class="project-media-placeholder" hidden>${emoji}</div>
        <div class="project-overlay"></div>
        <span class="project-cat-chip">${catLabel}</span>`;
    } else {
      mediaInner = `
        <div class="project-media-placeholder">${emoji}</div>
        <div class="project-overlay"></div>
        <span class="project-cat-chip">${catLabel}</span>`;
    }

    const mediaHTML = `
      <div class="project-media" role="button" tabindex="0" aria-label="Open ${title} project details">
        ${windowChrome}
        <div class="project-media-content">
          ${mediaInner}
        </div>
      </div>`;

    const stackHTML = (p.stack || []).map(s => `<span class="stack-tag">${escapeHTML(s)}</span>`).join('');
    const kickerHTML = p.kicker ? `<div class="project-kicker">${escapeHTML(p.kicker)}</div>` : '';
    const impactHTML = p.impact ? `<div class="project-impact">${escapeHTML(p.impact)}</div>` : '';
    
    let metricsHTML = '';
    if (p.featured && p.id === 'nirovaai') {
      metricsHTML = `
        <div class="project-metric-strip">
          <div class="pm-metric"><i class="fas fa-stethoscope"></i> <span><strong>41+</strong> Conditions Triage</span></div>
          <div class="pm-metric"><i class="fas fa-brain"></i> <span><strong>RAG + Vision</strong> AI</span></div>
          <div class="pm-metric"><i class="fas fa-cloud"></i> <span><strong>Azure Container</strong> Live</span></div>
        </div>`;
    }

    const docsHTML = p.docs && p.docs !== p.github
      ? `<a href="${escapeHTML(p.docs)}" target="_blank" rel="noopener noreferrer" class="proj-btn"><i class="fas fa-book-open"></i> Docs</a>`
      : '';
    const demoHTML = p.demo
      ? `<a href="${escapeHTML(p.demo)}" target="_blank" rel="noopener noreferrer" class="proj-btn ${p.featured ? 'primary glow-btn' : ''}"><i class="fas fa-external-link-alt"></i> ${p.featured ? 'Launch Live App' : 'Live Demo'}</a>`
      : '';
    const detailsBtn = `
      <button type="button" class="proj-btn ${!p.demo && !p.featured ? 'primary' : ''} open-project-modal" data-id="${escapeHTML(p.id)}">
        <i class="fas fa-expand-alt"></i> Details
      </button>`;
    const githubHTML = p.github
      ? `<a href="${escapeHTML(p.github)}" target="_blank" rel="noopener noreferrer" class="proj-btn"><i class="fab fa-github"></i> Code</a>`
      : '';

    const footerHTML = `
      <div class="project-footer">
        ${demoHTML}
        ${detailsBtn}
        ${githubHTML}
        ${docsHTML}
      </div>`;

    card.innerHTML = `
      ${mediaHTML}
      <div class="project-body">
        ${kickerHTML}
        <h3>${title}</h3>
        <p>${escapeHTML(p.description)}</p>
        ${metricsHTML}
        ${impactHTML}
        <div class="project-stack">${stackHTML}</div>
        ${footerHTML}
      </div>
    `;
    grid.appendChild(card);

    card.querySelectorAll('img.project-thumb').forEach(img => {
      img.addEventListener('error', () => {
        img.hidden = true;
        const fallback = img.parentElement.querySelector('.project-media-placeholder');
        if (fallback) fallback.hidden = false;
      }, { once: true });
    });
  });

  // Project Category Filter buttons
  document.querySelectorAll('.proj-filter').forEach(btn => {
    btn.addEventListener('click', () => {
      if (window.playUISound) window.playUISound('switch');
      document.querySelectorAll('.proj-filter').forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      activeProjectCategory = btn.dataset.cat || 'all';
      applyProjectFilters();
    });
  });

  // Project Live Search Input
  const searchInput = document.getElementById('projectSearchInput');
  const clearSearchBtn = document.getElementById('clearProjectSearch');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      currentProjectSearch = searchInput.value.trim().toLowerCase();
      if (clearSearchBtn) clearSearchBtn.classList.toggle('visible', currentProjectSearch.length > 0);
      applyProjectFilters();
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      currentProjectSearch = '';
      clearSearchBtn.classList.remove('visible');
      applyProjectFilters();
    });
  }

  applyProjectFilters();
  init3DCardTilt();
}

// ── 3D Card Tilt & Interactive Sheen Physics ───────────────────
function init3DCardTilt() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const cards = document.querySelectorAll('.project-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -5.5;
      const rotateY = ((x - centerX) / centerX) * 5.5;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      card.style.setProperty('--mouse-x', `${(x / rect.width) * 100}%`);
      card.style.setProperty('--mouse-y', `${(y / rect.height) * 100}%`);
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.setProperty('--mouse-x', '50%');
      card.style.setProperty('--mouse-y', '50%');
    });
  });
}

// ── Education Timeline ────────────────────────────────────────
function renderEducation() {
  const timeline = document.getElementById('eduTimeline');
  if (!timeline || !window.PORTFOLIO_DATA) return;
  timeline.innerHTML = '';

  PORTFOLIO_DATA.education.forEach((e, i) => {
    const item = document.createElement('div');
    item.className = 'edu-item';
    item.setAttribute('data-aos', 'fade-right');
    item.setAttribute('data-aos-delay', String(i * 100));
    const coursesHTML = (e.courses && e.courses.length) ? `
      <div class="edu-courses">
        ${e.courses.map(c => `<span class="course-tag">${escapeHTML(c)}</span>`).join('')}
      </div>` : '';
    const descHTML = e.desc ? `<p class="edu-desc">${escapeHTML(e.desc)}</p>` : '';
    const majorHTML = (e.major && e.major.trim()) ? `<div class="edu-institution" style="color:var(--accent);font-size:12px;margin-bottom:4px">${escapeHTML(e.major)}</div>` : '';

    item.innerHTML = `
      <div class="edu-dot"></div>
      <div class="edu-year">${escapeHTML(e.year)}</div>
      <h3>${escapeHTML(e.degree)}</h3>
      ${majorHTML}
      <div class="edu-institution">${escapeHTML(e.institution)}</div>
      ${e.gpa ? `<div class="edu-gpa">${escapeHTML(e.gpa)}</div>` : ''}
      ${descHTML}
      ${coursesHTML}
    `;
    timeline.appendChild(item);
  });
}

// ── Experience Grid ───────────────────────────────────────────
function renderExperience() {
  const grid = document.getElementById('expGrid');
  if (!grid || !window.PORTFOLIO_DATA || !PORTFOLIO_DATA.experience) return;
  grid.innerHTML = '';

  PORTFOLIO_DATA.experience.forEach((exp, i) => {
    const card = document.createElement('div');
    card.className = 'exp-card';
    card.setAttribute('data-aos', 'fade-up');
    card.setAttribute('data-aos-delay', String(i * 100));

    const hlHTML = exp.highlights.map(h => `<li>${escapeHTML(h)}</li>`).join('');
    card.innerHTML = `
      <div class="exp-icon ${exp.colorClass}">
        <i class="${exp.icon}"></i>
      </div>
      <div class="exp-header">
        <h3 class="exp-role">${escapeHTML(exp.role)}</h3>
        <span class="exp-type">${escapeHTML(exp.type)}</span>
      </div>
      <div class="exp-org">${escapeHTML(exp.org)}</div>
      <div class="exp-period"><i class="fas fa-calendar-alt"></i> ${escapeHTML(exp.period)}</div>
      <p class="exp-desc">${escapeHTML(exp.desc)}</p>
      <ul class="exp-highlights">${hlHTML}</ul>
    `;
    grid.appendChild(card);
  });
}

// ── Certifications Grid ───────────────────────────────────────
function renderCerts() {
  const grid = document.getElementById('certsGrid');
  if (!grid || !window.PORTFOLIO_DATA || !PORTFOLIO_DATA.certs) return;
  grid.innerHTML = '';

  PORTFOLIO_DATA.certs.forEach((c, i) => {
    const card = document.createElement('div');
    card.className = 'cert-card';
    card.setAttribute('data-aos', 'fade-up');
    card.setAttribute('data-aos-delay', String((i % 3) * 100));
    card.innerHTML = `
      <div class="cert-icon-wrap ${c.color}">
        <i class="${c.icon}"></i>
      </div>
      <div class="cert-body">
        <span class="cert-category">${escapeHTML(c.category)}</span>
        <h3 class="cert-title">${escapeHTML(c.title)}</h3>
        <p class="cert-issuer"><i class="fas fa-building"></i> ${escapeHTML(c.issuer)}</p>
        <p class="cert-year"><i class="fas fa-calendar-alt"></i> ${escapeHTML(c.year)}</p>
      </div>
      <button class="cert-view-btn open-cert-modal" data-file="${escapeHTML(c.file)}" data-title="${escapeHTML(c.title)}" data-issuer="${escapeHTML(c.issuer)}" data-year="${escapeHTML(c.year)}">
        <i class="fas fa-expand-alt"></i> View
      </button>
    `;
    grid.appendChild(card);
  });
}

// ── Contact Links ─────────────────────────────────────────────
function renderContact() {
  const linksContainer = document.getElementById('contactLinks');
  if (linksContainer && window.PORTFOLIO_DATA) {
    linksContainer.innerHTML = '';
    PORTFOLIO_DATA.contactLinks.forEach(c => {
      const item = document.createElement('div');
      item.className = 'contact-link-item';
      item.setAttribute('data-aos', 'fade-right');
      const externalAttrs = c.href.startsWith('http')
        ? ' target="_blank" rel="noopener noreferrer"'
        : '';
      const copyValue = String(c.value).replace(/"/g, '&quot;');
      item.innerHTML = `
        <a href="${c.href}" class="contact-link-main"${externalAttrs}>
          <div class="cli-icon"><i class="${c.icon}"></i></div>
          <div class="cli-body">
            <strong>${escapeHTML(c.label)}</strong>
            <span>${escapeHTML(c.value)}</span>
          </div>
        </a>
        <button type="button" class="copy-btn" data-copy="${copyValue}" title="Copy ${escapeHTML(c.label)}" aria-label="Copy ${escapeHTML(c.label)}">
          <i class="fas fa-copy"></i>
        </button>
      `;
      linksContainer.appendChild(item);
    });
  }

  const refsContainer = document.getElementById('refCards');
  if (refsContainer && window.PORTFOLIO_DATA) {
    refsContainer.innerHTML = '';
    PORTFOLIO_DATA.references.forEach(r => {
      const card = document.createElement('div');
      card.className = 'ref-card';
      card.innerHTML = `
        <div class="ref-name">${escapeHTML(r.name)}</div>
        <div class="ref-title">${escapeHTML(r.title)}</div>
        <div class="ref-org">${escapeHTML(r.org)}</div>
        <a href="mailto:${escapeHTML(r.email)}" class="ref-email">${escapeHTML(r.email)}</a>
        ${r.website ? `<br><a href="${escapeHTML(r.website)}" target="_blank" rel="noopener noreferrer" class="ref-email" style="margin-top:4px;display:inline-block">${escapeHTML(r.website)}</a>` : ''}
      `;
      refsContainer.appendChild(card);
    });
  }
}

// ── Video Facade Helper ───────────────────────────────────────
function renderVideoFacade(videoUrl) {
  if (!videoUrl) return '';
  return `
    <div class="video-facade" data-src="${escapeHTML(videoUrl)}">
      <div class="video-facade-inner">
        <div class="video-play-btn">
          <i class="fas fa-play"></i>
        </div>
        <p class="video-facade-label">Click to load demo video</p>
      </div>
    </div>
  `;
}

// ── Project Modal ─────────────────────────────────────────────
function initProjectModal() {
  const modal = document.getElementById('projectModal');
  const content = document.getElementById('projectModalContent');
  const closeBtn = document.getElementById('closeProjectModal');
  if (!modal) return;

  document.addEventListener('click', e => {
    const trigger = e.target.closest('.open-project-modal');
    if (!trigger) return;
    e.preventDefault();
    if (window.playUISound) window.playUISound('open');

    const id = trigger.dataset.id;
    const project = PORTFOLIO_DATA.projects.find(p => p.id === id);
    if (!project) return;

    let mediaHTML = '';
    if (project.video) {
      mediaHTML = `<div class="pm-media">${renderVideoFacade(project.video)}</div>`;
    } else if (project.image) {
      mediaHTML = `
        <div class="pm-media">
          <img src="${escapeHTML(project.image)}" alt="${escapeHTML(project.title)}" class="pm-media-img">
          <div class="pm-media-placeholder" hidden>${escapeHTML(project.emoji || 'AI')}</div>
        </div>`;
    } else {
      mediaHTML = `<div class="pm-media"><div class="pm-media-placeholder">${escapeHTML(project.emoji || 'AI')}</div></div>`;
    }

    const stackHTML = (project.stack || []).map(s => `<span class="stack-tag">${escapeHTML(s)}</span>`).join('');
    const hlHTML = (project.highlights || []).map(h => `<li>${escapeHTML(h)}</li>`).join('');

    const modalLinks = [];
    if (project.demo) {
      modalLinks.push(`<a href="${escapeHTML(project.demo)}" target="_blank" rel="noopener noreferrer" class="pm-link primary"><i class="fas fa-external-link-alt"></i> Live Demo →</a>`);
    } else if (project.github) {
      modalLinks.push(`<a href="${escapeHTML(project.github)}" target="_blank" rel="noopener noreferrer" class="pm-link primary"><i class="fab fa-github"></i> View on GitHub →</a>`);
    }
    if (project.github && project.demo) {
      modalLinks.push(`<a href="${escapeHTML(project.github)}" target="_blank" rel="noopener noreferrer" class="pm-link ghost"><i class="fab fa-github"></i> View Code</a>`);
    }
    if (project.docs && project.docs !== project.github) {
      modalLinks.push(`<a href="${escapeHTML(project.docs)}" target="_blank" rel="noopener noreferrer" class="pm-link ghost"><i class="fas fa-book-open"></i> Documentation</a>`);
    }

    content.innerHTML = `
      ${mediaHTML}
      <div class="pm-title">${escapeHTML(project.title)}</div>
      <div class="pm-stack">${stackHTML}</div>
      <p class="pm-description">${escapeHTML(project.fullDesc || project.description)}</p>
      <div class="pm-highlights">
        <h4>Key Highlights</h4>
        <ul>${hlHTML}</ul>
      </div>
      <div class="pm-links">
        ${modalLinks.join('')}
      </div>
    `;

    content.querySelectorAll('img.pm-media-img').forEach(img => {
      img.addEventListener('error', () => {
        img.hidden = true;
        const fallback = img.parentElement.querySelector('.pm-media-placeholder');
        if (fallback) fallback.hidden = false;
      }, { once: true });
    });

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  // Video facade iframe loading
  document.addEventListener('click', e => {
    const facade = e.target.closest('.video-facade');
    if (!facade) return;
    const src = facade.dataset.src;
    const youtubeId = getYouTubeId(src);
    const isDriveVideo = src.includes('drive.google.com');
    const iframeSrc = youtubeId
      ? `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1`
      : src;
    const fallbackUrl = isDriveVideo ? src.replace('/preview', '/view') : src;

    if (!youtubeId && !isDriveVideo) {
      facade.outerHTML = `
        <video class="video-local-player" src="${escapeHTML(src)}" controls autoplay playsinline></video>
      `;
      return;
    }

    const fallbackLink = isDriveVideo
      ? `<a href="${escapeHTML(fallbackUrl)}" target="_blank" rel="noopener noreferrer" class="video-drive-fallback">
          <i class="fas fa-external-link-alt"></i> Open in Google Drive
        </a>`
      : `<a href="${escapeHTML(fallbackUrl)}" target="_blank" rel="noopener noreferrer" class="video-drive-fallback">
          <i class="fas fa-external-link-alt"></i> Open video
        </a>`;

    facade.outerHTML = `
      <div class="video-frame-wrap">
        <iframe src="${escapeHTML(iframeSrc)}"
          title="Project demo video"
          allow="autoplay; encrypted-media; fullscreen"
          allowfullscreen>
        </iframe>
        ${fallbackLink}
      </div>
    `;
  });

  closeBtn?.addEventListener('click', closeProjectModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeProjectModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closeProjectModal(); });

  function closeProjectModal() {
    if (window.playUISound) window.playUISound('close');
    modal.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => {
      if (!modal.classList.contains('open') && content) content.innerHTML = '';
    }, 250);
  }
}

// ── BibTeX Citation Modal ─────────────────────────────────────
function initBibtexModal() {
  const modal = document.getElementById('bibtexModal');
  const codeEl = document.getElementById('bibtexCode');
  const titleEl = document.getElementById('bibtexTitle');
  const copyBtn = document.getElementById('copyBibtexBtn');
  const closeBtn = document.getElementById('closeBibtexModal');
  if (!modal || !codeEl) return;

  let currentBibtex = '';

  document.addEventListener('click', e => {
    const trigger = e.target.closest('.open-bibtex-modal');
    if (!trigger) return;
    e.preventDefault();
    if (window.playUISound) window.playUISound('open');

    const num = trigger.dataset.num;
    const allPapers = [...(PORTFOLIO_DATA.research || []), ...(PORTFOLIO_DATA.upcomingResearch || [])];
    const paper = allPapers.find(p => p.num === num);
    if (!paper || !paper.bibtex) return;

    currentBibtex = paper.bibtex;
    if (titleEl) titleEl.textContent = paper.title;
    codeEl.textContent = paper.bibtex;

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      if (!currentBibtex) return;
      if (window.playUISound) window.playUISound('copy');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(currentBibtex).then(() => {
          if (window.showToast) window.showToast('BibTeX citation copied to clipboard! 📋', 'success');
        });
      }
    });
  }

  closeBtn?.addEventListener('click', closeBibtexModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeBibtexModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closeBibtexModal(); });

  function closeBibtexModal() {
    if (window.playUISound) window.playUISound('close');
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
}

// ── Spotlight Command Palette (Cmd+K / Ctrl+K) ────────────────
function initCommandPalette() {
  const modal = document.getElementById('commandPaletteModal');
  const input = document.getElementById('cmdInput');
  const resultsContainer = document.getElementById('cmdResults');
  const triggerBtn = document.getElementById('cmdPaletteTrigger');
  const closeBtn = document.getElementById('closeCmdPalette');
  if (!modal || !input || !resultsContainer) return;

  let selectedIndex = 0;
  let currentResults = [];

  // Build command index
  const index = [];

  // Section Jump targets
  const navSections = [
    { title: 'Home / Hero', section: 'hero', icon: 'fas fa-house', cat: 'Navigation' },
    { title: 'About & Bio', section: 'about', icon: 'fas fa-user', cat: 'Navigation' },
    { title: 'Video CV', section: 'video-cv', icon: 'fas fa-video', cat: 'Navigation' },
    { title: 'Skills & Tech Stack', section: 'skills', icon: 'fas fa-brain', cat: 'Navigation' },
    { title: 'Academic Research & Papers', section: 'research', icon: 'fas fa-book-open', cat: 'Navigation' },
    { title: 'Projects & Demos', section: 'projects', icon: 'fas fa-code-branch', cat: 'Navigation' },
    { title: 'Education & Honors', section: 'education', icon: 'fas fa-graduation-cap', cat: 'Navigation' },
    { title: 'Work Experience', section: 'experience', icon: 'fas fa-briefcase', cat: 'Navigation' },
    { title: 'Certifications', section: 'certifications', icon: 'fas fa-certificate', cat: 'Navigation' },
    { title: 'Resume Viewer & PDF', section: 'resume', icon: 'fas fa-file-pdf', cat: 'Navigation' },
    { title: 'Contact & Hire Me', section: 'contact', icon: 'fas fa-paper-plane', cat: 'Navigation' },
  ];
  navSections.forEach(s => {
    index.push({
      type: 'nav',
      title: s.title,
      cat: s.cat,
      icon: s.icon,
      action: () => {
        const el = document.getElementById(s.section);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Actions
  index.push({
    type: 'action',
    title: 'Download Resume (PDF)',
    cat: 'Actions',
    icon: 'fas fa-download',
    action: () => {
      const pdf = PORTFOLIO_DATA.personal.resumePDF;
      const a = document.createElement('a');
      a.href = pdf;
      a.download = 'Md_Mehedi_Hasan_Shuvo_AI_Engineer_Resume.pdf';
      a.click();
      if (window.showToast) window.showToast('Downloading Resume PDF...', 'info');
    }
  });

  index.push({
    type: 'action',
    title: 'Toggle Theme (Dark / Light)',
    cat: 'Actions',
    icon: 'fas fa-moon',
    action: () => {
      const toggle = document.getElementById('themeToggle');
      if (toggle) toggle.click();
    }
  });

  index.push({
    type: 'action',
    title: 'Toggle Sound Effects (FX)',
    cat: 'Actions',
    icon: 'fas fa-volume-high',
    action: () => {
      const toggle = document.getElementById('soundToggle');
      if (toggle) toggle.click();
    }
  });

  index.push({
    type: 'action',
    title: 'Copy Email Address',
    cat: 'Actions',
    icon: 'fas fa-envelope',
    action: () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email).then(() => {
          if (window.showToast) window.showToast('Email copied to clipboard: ' + PORTFOLIO_DATA.personal.email, 'success');
        });
      }
    }
  });

  // Projects
  (PORTFOLIO_DATA.projects || []).forEach(p => {
    index.push({
      type: 'project',
      title: `Project: ${p.title}`,
      subtitle: `${p.catLabel} · ${p.kicker || p.description.slice(0, 60)}...`,
      cat: 'Projects',
      icon: 'fas fa-rocket',
      action: () => {
        const projSection = document.getElementById('projects');
        if (projSection) projSection.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
          const btn = document.querySelector(`.open-project-modal[data-id="${p.id}"]`);
          if (btn) btn.click();
        }, 400);
      }
    });
  });

  // Research Papers
  (PORTFOLIO_DATA.research || []).concat(PORTFOLIO_DATA.upcomingResearch || []).forEach(r => {
    index.push({
      type: 'paper',
      title: `Paper [${r.num}]: ${r.title}`,
      subtitle: r.venue,
      cat: 'Research',
      icon: 'fas fa-scroll',
      action: () => {
        if (r.link) {
          window.open(r.link, '_blank', 'noopener,noreferrer');
        } else {
          const res = document.getElementById('research');
          if (res) res.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  function renderCommandResults(query) {
    const q = (query || '').trim().toLowerCase();
    if (!q) {
      currentResults = index.slice(0, 12);
    } else {
      currentResults = index.filter(item => {
        const t = (item.title || '').toLowerCase();
        const s = (item.subtitle || '').toLowerCase();
        const c = (item.cat || '').toLowerCase();
        return t.includes(q) || s.includes(q) || c.includes(q);
      }).slice(0, 15);
    }

    selectedIndex = 0;
    if (currentResults.length === 0) {
      resultsContainer.innerHTML = `
        <div class="cmd-no-results">
          <i class="fas fa-terminal"></i>
          <p>No matches found for "<strong>${escapeHTML(q)}</strong>"</p>
          <span>Try searching for "YOLO", "Research", "Resume", "Theme", or "Contact"</span>
        </div>`;
      return;
    }

    resultsContainer.innerHTML = currentResults.map((item, idx) => `
      <div class="cmd-item ${idx === selectedIndex ? 'selected' : ''}" data-idx="${idx}">
        <div class="cmd-item-icon"><i class="${item.icon}"></i></div>
        <div class="cmd-item-body">
          <div class="cmd-item-title">${escapeHTML(item.title)}</div>
          ${item.subtitle ? `<div class="cmd-item-sub">${escapeHTML(item.subtitle)}</div>` : ''}
        </div>
        <span class="cmd-item-cat">${escapeHTML(item.cat)}</span>
      </div>
    `).join('');

    resultsContainer.querySelectorAll('.cmd-item').forEach(itemEl => {
      itemEl.addEventListener('click', () => {
        const idx = parseInt(itemEl.dataset.idx, 10);
        executeCommand(idx);
      });
      itemEl.addEventListener('mouseenter', () => {
        selectedIndex = parseInt(itemEl.dataset.idx, 10);
        updateCommandSelection();
      });
    });
  }

  function updateCommandSelection() {
    resultsContainer.querySelectorAll('.cmd-item').forEach((el, idx) => {
      el.classList.toggle('selected', idx === selectedIndex);
    });
    const selectedEl = resultsContainer.querySelector('.cmd-item.selected');
    if (selectedEl) {
      selectedEl.scrollIntoView({ block: 'nearest' });
    }
  }

  function executeCommand(idx) {
    const item = currentResults[idx];
    if (!item) return;
    if (window.playUISound) window.playUISound('click');
    closePalette();
    if (typeof item.action === 'function') {
      item.action();
    }
  }

  function openPalette() {
    if (window.playUISound) window.playUISound('open');
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    input.value = '';
    renderCommandResults('');
    setTimeout(() => input.focus(), 50);
  }

  function closePalette() {
    if (window.playUISound) window.playUISound('close');
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  // Keyboard shortcut listener: Cmd+K / Ctrl+K
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (modal.classList.contains('open')) closePalette();
      else openPalette();
    } else if (modal.classList.contains('open')) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closePalette();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedIndex = (selectedIndex + 1) % Math.max(1, currentResults.length);
        updateCommandSelection();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedIndex = (selectedIndex - 1 + currentResults.length) % Math.max(1, currentResults.length);
        updateCommandSelection();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        executeCommand(selectedIndex);
      }
    }
  });

  input.addEventListener('input', () => {
    renderCommandResults(input.value);
  });

  triggerBtn?.addEventListener('click', openPalette);
  closeBtn?.addEventListener('click', closePalette);
  modal.addEventListener('click', e => { if (e.target === modal) closePalette(); });
}

// ── Certificate Modal ────────────────────────────────────────
function initCertModal() {
  const modal = document.getElementById('certModal');
  const frame = document.getElementById('certModalFrame');
  const header = document.getElementById('certModalHeader');
  const closeBtn = document.getElementById('closeCertModal');
  if (!modal) return;

  document.addEventListener('click', e => {
    const trigger = e.target.closest('.open-cert-modal');
    if (!trigger) return;
    if (window.playUISound) window.playUISound('open');

    const file = trigger.dataset.file;
    const title = trigger.dataset.title;
    const issuer = trigger.dataset.issuer;
    const year = trigger.dataset.year;
    const isImage = /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(file);

    header.innerHTML = `
      <div class="cert-modal-title">${escapeHTML(title)}</div>
      <div class="cert-modal-meta"><i class="fas fa-building"></i> ${escapeHTML(issuer)} &nbsp;·&nbsp; <i class="fas fa-calendar-alt"></i> ${escapeHTML(year)}</div>
    `;

    if (isImage) {
      frame.style.display = 'none';
      let img = modal.querySelector('#certModalImg');
      if (!img) {
        img = document.createElement('img');
        img.id = 'certModalImg';
        img.className = 'cert-modal-img';
        frame.parentNode.insertBefore(img, frame);
      }
      img.src = file;
      img.style.display = 'block';
    } else {
      frame.style.display = 'block';
      const img = modal.querySelector('#certModalImg');
      if (img) img.style.display = 'none';
      frame.src = file;
    }
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  closeBtn?.addEventListener('click', closeCertModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeCertModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) closeCertModal(); });

  function closeCertModal() {
    if (window.playUISound) window.playUISound('close');
    modal.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => {
      frame.src = '';
      const img = modal.querySelector('#certModalImg');
      if (img) { img.src = ''; img.style.display = 'none'; }
      frame.style.display = 'block';
    }, 300);
  }
}

// ── Toast Utility ─────────────────────────────────────────────
window.showToast = function(msg, type = 'info') {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  const icons = { success: 'fas fa-check-circle', error: 'fas fa-times-circle', info: 'fas fa-info-circle' };
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="toast-icon ${icons[type] || icons.info}"></i><span class="toast-msg">${msg}</span>`;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 3200);
};

// ── Project card media click → open modal ────────────────────
function initProjectMediaClick() {
  function openProject(media) {
    const card = media.closest('.project-card');
    if (!card) return;
    const btn = card.querySelector('.open-project-modal');
    if (btn) btn.click();
  }

  document.addEventListener('click', e => {
    const media = e.target.closest('.project-media');
    if (!media) return;
    if (e.target.closest('.open-project-modal')) return;
    openProject(media);
  });

  document.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const media = e.target.closest('.project-media');
    if (!media) return;
    e.preventDefault();
    openProject(media);
  });
}

// ── Init All Components ───────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderSkills();
  renderResearch();
  renderUpcomingResearch();
  initResearchSearch();
  renderProjects();
  renderEducation();
  renderExperience();
  renderCerts();
  renderContact();
  initProjectModal();
  initCertModal();
  initBibtexModal();
  initCommandPalette();
  initProjectMediaClick();
});
