/* Dynamic component rendering, interactive filtering, modals, and command palette */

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

/* Shared accessible modal controller with focus trapping and focus restore */
const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'textarea:not([disabled])',
  'select:not([disabled])',
  'iframe',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

function setupModalDialog(modal, onCloseCleanup) {
  let lastTrigger = null;

  function getFocusable() {
    return Array.from(modal.querySelectorAll(FOCUSABLE_SELECTOR)).filter(el => {
      return el.offsetParent !== null || el === document.activeElement;
    });
  }

  function open(triggerEl) {
    const candidate = triggerEl || document.activeElement;
    const isHidden = !candidate || !candidate.isConnected || candidate.offsetParent === null || Boolean(candidate.closest('.hidden'));
    lastTrigger = isHidden ? (document.getElementById('cmdPaletteTrigger') || document.querySelector('main')) : candidate;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    const focusables = getFocusable();
    const target = modal.querySelector('[autofocus], #cmdInput, .modal-close') || focusables[0];
    if (target) {
      requestAnimationFrame(() => target.focus());
    }
  }

  function close() {
    if (!modal.classList.contains('open')) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
    if (onCloseCleanup) onCloseCleanup();
    if (lastTrigger && lastTrigger.isConnected && lastTrigger.offsetParent !== null && !lastTrigger.closest('.hidden') && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    } else {
      const fallback = document.getElementById('cmdPaletteTrigger') || document.querySelector('main, a, button');
      if (fallback && typeof fallback.focus === 'function') fallback.focus();
    }
    lastTrigger = null;
  }

  modal.addEventListener('click', e => {
    if (e.target === modal) close();
  });

  document.addEventListener('keydown', e => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
      return;
    }
    if (e.key === 'Tab') {
      const focusables = getFocusable();
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  return { open, close };
}

function renderDataError(container, message) {
  if (!container) return;
  container.innerHTML = `
    <div class="projects-empty-state" role="alert">
      <i class="fas fa-triangle-exclamation" aria-hidden="true"></i>
      <h3>Content failed to load</h3>
      <p>${escapeHTML(message)}</p>
    </div>
  `;
}

function renderSkills() {
  const grid = document.getElementById('skillsGrid');
  if (!grid) return;
  if (!window.PORTFOLIO_DATA?.skills) {
    renderDataError(grid, 'Expertise data is currently unavailable.');
    return;
  }

  grid.className = 'expertise-grid';
  grid.innerHTML = '';
  PORTFOLIO_DATA.skills.forEach(s => {
    const row = document.createElement('article');
    row.className = 'expertise-row';
    row.dataset.cat = s.cat || '';
    row.innerHTML = `
      <div class="expertise-head">
        ${s.index ? `<span class="expertise-index">${escapeHTML(s.index)} &mdash;</span>` : ''}
        <h3 class="expertise-title">${escapeHTML(s.title)}</h3>
      </div>
      <div class="expertise-tags">
        ${(s.tags || []).map(t => `<span class="stack-tag">${escapeHTML(t)}</span>`).join('')}
      </div>
    `;
    grid.appendChild(row);
  });
}

function createPaperCard(p, options = {}) {
  const { isUpcoming = false } = options;
  const statusVal = (p.status || (isUpcoming ? 'accepted' : 'published')).toLowerCase();
  const card = document.createElement('article');
  card.className = `paper-card${statusVal !== 'published' ? ' paper-card--upcoming' : ''}`;
  card.dataset.num = p.num || '';
  card.dataset.title = (p.title || '').toLowerCase();
  card.dataset.authors = (p.authors || '').toLowerCase();
  card.dataset.venue = (p.venue || '').toLowerCase();
  card.dataset.venueShort = (p.venueShort || '').toLowerCase();
  card.dataset.year = String(p.year || '');
  card.dataset.domain = (p.domain || '').toLowerCase();
  card.dataset.status = statusVal;
  card.dataset.search = [
    p.num,
    p.title,
    p.authors,
    p.venue,
    p.venueShort,
    p.year,
    p.publisher,
    p.domain,
    p.doi,
    p.abstract,
    p.methodology,
    ...(p.models || []),
  ].filter(Boolean).join(' ').toLowerCase();

  let statusBadgeHTML = '';
  if (statusVal === 'accepted') {
    statusBadgeHTML = '<span class="paper-badge paper-badge--accepted">Accepted (In Press)</span>';
  } else if (statusVal === 'upcoming') {
    statusBadgeHTML = '<span class="paper-badge paper-badge--upcoming">Upcoming</span>';
  }

  const badgesHTML = (p.badges || []).map(b => {
    if (statusVal === 'accepted' && b.toLowerCase().includes('accepted')) return '';
    const isPrimary = ['Published', 'CORE-B Ranked', 'First Author', 'IEEE'].includes(b);
    const cls = isPrimary ? 'paper-badge' : 'paper-badge review';
    return `<span class="${cls}">${escapeHTML(b)}</span>`;
  }).join('');

  const linkHTML = p.link
    ? `<a href="${escapeHTML(p.link)}" target="_blank" rel="noopener noreferrer" class="paper-link"><i class="fas fa-external-link-alt" aria-hidden="true"></i> IEEE Xplore</a>`
    : `<span class="paper-status-note">${escapeHTML(p.ctaLabel || (statusVal === 'accepted' ? 'Accepted (In Press)' : 'Indexing pending'))}</span>`;

  const citeBtn = p.bibtex ? `
    <button type="button" class="cite-btn open-bibtex-modal" data-num="${escapeHTML(p.num)}" title="View and download BibTeX citation">
      <i class="fas fa-quote-left" aria-hidden="true"></i> BibTeX
    </button>
  ` : '';

  card.innerHTML = `
    <div class="paper-idx">${escapeHTML(p.num)}</div>
    <div class="paper-body">
      <h3>${escapeHTML(p.title)}</h3>
      ${p.authors ? `<p class="paper-authors">${escapeHTML(p.authors)}</p>` : ''}
      ${p.abstract ? `<p class="paper-abstract">${escapeHTML(p.abstract)}</p>` : ''}
      <div class="paper-meta">
        <span class="paper-venue">${escapeHTML(p.venue)}</span>
        ${p.year ? `<span class="paper-badge review">${escapeHTML(String(p.year))}</span>` : ''}
        ${p.publisher ? `<span class="paper-badge review">${escapeHTML(p.publisher)}</span>` : ''}
        ${p.domain ? `<span class="paper-badge review">${escapeHTML(p.domain)}</span>` : ''}
        ${statusBadgeHTML}
        ${badgesHTML}
        ${p.doi ? `<span class="paper-badge paper-badge--doi">DOI: ${escapeHTML(p.doi)}</span>` : ''}
      </div>
    </div>
    <div class="paper-actions">
      ${linkHTML}
      ${citeBtn}
    </div>
  `;
  return card;
}

function renderResearch() {
  const list = document.getElementById('researchList');
  if (!list) return;
  if (!window.PORTFOLIO_DATA?.research) {
    renderDataError(list, 'Publications data is currently unavailable.');
    return;
  }

  list.innerHTML = '';
  PORTFOLIO_DATA.research.forEach(p => {
    list.appendChild(createPaperCard(p, { isUpcoming: false }));
  });
}

function renderUpcomingResearch() {
  const list = document.getElementById('upcomingResearchList');
  if (!list || !window.PORTFOLIO_DATA?.upcomingResearch) return;
  list.innerHTML = '';

  PORTFOLIO_DATA.upcomingResearch.forEach(p => {
    list.appendChild(createPaperCard(p, { isUpcoming: true }));
  });
}

function initResearchSearch() {
  const searchInput = document.getElementById('researchSearchInput');
  const statusFilter = document.getElementById('researchStatusFilter');
  const yearFilter = document.getElementById('researchYearFilter');
  const venueFilter = document.getElementById('researchVenueFilter');
  const domainFilter = document.getElementById('researchDomainFilter');
  const emptyState = document.getElementById('researchEmptyState');
  const resultCount = document.getElementById('researchResultCount');
  const publishedSection = document.getElementById('publishedResearchSection');
  const publishedList = document.getElementById('researchList');
  const upcomingSection = document.getElementById('upcomingResearchSection');
  const resetButtons = document.querySelectorAll('#resetResearchSearchBtn, #clearResearchEmptyBtn');
  if (!searchInput && !statusFilter && !yearFilter && !venueFilter && !domainFilter) return;

  const defaultEmptyTitle = emptyState?.querySelector('h3')?.textContent || 'No matching papers found';
  const defaultEmptyDesc = emptyState?.querySelector('p')?.textContent || '';

  function filterResearch() {
    const q = (searchInput?.value || '').trim().toLowerCase();
    const statusVal = (statusFilter?.value || 'all').toLowerCase();
    const yearVal = (yearFilter?.value || 'all').toLowerCase();
    const venueVal = (venueFilter?.value || 'all').toLowerCase();
    const domainVal = (domainFilter?.value || 'all').toLowerCase();

    const papers = document.querySelectorAll('#research .paper-card');
    let visibleTotal = 0;
    let visiblePublished = 0;
    let visibleUpcoming = 0;

    papers.forEach(card => {
      const searchStr = card.dataset.search || '';
      const cardStatus = (card.dataset.status || '').toLowerCase();
      const cardYear = (card.dataset.year || '').toLowerCase();
      const cardVenueShort = (card.dataset.venueShort || '').toLowerCase();
      const cardVenue = (card.dataset.venue || '').toLowerCase();
      const cardDomain = (card.dataset.domain || '').toLowerCase();

      const textMatch = !q || searchStr.includes(q);
      const statusMatch = statusVal === 'all' || cardStatus === statusVal;
      const yearMatch = yearVal === 'all' || cardYear === yearVal;
      const venueMatch = venueVal === 'all' || cardVenueShort === venueVal || cardVenue.includes(venueVal);
      const domainMatch = domainVal === 'all' || cardDomain === domainVal;

      const matches = textMatch && statusMatch && yearMatch && venueMatch && domainMatch;
      card.classList.toggle('hidden', !matches);
      if (matches) {
        visibleTotal++;
        if (card.closest('#upcomingResearchList')) visibleUpcoming++;
        else visiblePublished++;
      }
    });

    if (publishedSection) publishedSection.classList.toggle('hidden', visiblePublished === 0);
    else if (publishedList) publishedList.classList.toggle('hidden', visiblePublished === 0);

    if (upcomingSection) upcomingSection.classList.toggle('hidden', visibleUpcoming === 0);

    if (resultCount) {
      resultCount.textContent = `${visibleTotal} of ${papers.length} works (${visiblePublished} published, ${visibleUpcoming} accepted)`;
    }

    if (emptyState) {
      emptyState.classList.toggle('hidden', visibleTotal > 0);
      const emptyTitle = emptyState.querySelector('h3');
      const emptyDesc = emptyState.querySelector('p');
      if (visibleTotal === 0 && statusVal === 'upcoming') {
        if (emptyTitle) emptyTitle.textContent = 'No upcoming manuscripts listed';
        if (emptyDesc) emptyDesc.textContent = 'Currently 0 additional under-consideration manuscripts are listed beyond the 2 accepted ECCT 2026 Taylor & Francis book chapters.';
      } else if (visibleTotal === 0) {
        if (emptyTitle) emptyTitle.textContent = defaultEmptyTitle;
        if (emptyDesc && defaultEmptyDesc) emptyDesc.textContent = defaultEmptyDesc;
      }
    }
  }

  function resetResearchFilters() {
    if (searchInput) searchInput.value = '';
    if (statusFilter) statusFilter.value = 'all';
    if (yearFilter) yearFilter.value = 'all';
    if (venueFilter) venueFilter.value = 'all';
    if (domainFilter) domainFilter.value = 'all';
    filterResearch();
    searchInput?.focus();
  }

  searchInput?.addEventListener('input', filterResearch);
  statusFilter?.addEventListener('change', filterResearch);
  yearFilter?.addEventListener('change', filterResearch);
  venueFilter?.addEventListener('change', filterResearch);
  domainFilter?.addEventListener('change', filterResearch);

  resetButtons.forEach(btn => {
    btn.addEventListener('click', resetResearchFilters);
  });

  filterResearch();
}

function getProjectBadge(project) {
  if (project.featured && project.featuredLabel) {
    return { label: project.featuredLabel, cls: 'proj-avail-badge--featured', icon: 'fas fa-globe' };
  }
  if (project.video) return { label: 'Video Demo', cls: 'proj-avail-badge--demo', icon: 'fas fa-play' };
  if (project.demo) return { label: 'Live API', cls: 'proj-avail-badge--live', icon: 'fas fa-link' };
  if (project.github) return { label: 'Source Code', cls: 'proj-avail-badge--github', icon: 'fab fa-github' };
  return { label: 'Case Study', cls: 'proj-avail-badge--case', icon: 'fas fa-file-lines' };
}

let activeProjectCategory = 'all';
let currentProjectSearch = '';
let showAllProjects = false;

function applyProjectFilters() {
  const cards = document.querySelectorAll('.project-card');
  const emptyState = document.getElementById('projectsEmptyState');
  const countEl = document.getElementById('projectResultCount');
  const toggleWrap = document.getElementById('projectsToggleWrap');
  const toggleBtn = document.getElementById('toggleAllProjectsBtn');
  const isUnfiltered = activeProjectCategory === 'all' && !currentProjectSearch;
  const limit = isUnfiltered && !showAllProjects ? 7 : cards.length;
  let visibleCount = 0;
  let matchingCount = 0;

  cards.forEach(card => {
    const catMatch = activeProjectCategory === 'all' || card.dataset.cat === activeProjectCategory;
    const textData = (card.dataset.search || '').toLowerCase();
    const searchMatch = !currentProjectSearch || textData.includes(currentProjectSearch);
    const match = catMatch && searchMatch;
    if (match) matchingCount++;
    const show = match && (!isUnfiltered || visibleCount < limit);
    card.classList.toggle('hidden', !show);
    if (show) visibleCount++;
  });

  if (countEl) {
    countEl.textContent = isUnfiltered && !showAllProjects && cards.length > limit
      ? `Showing ${visibleCount} of ${cards.length} projects`
      : `${visibleCount} of ${cards.length} projects`;
  }
  if (emptyState) emptyState.classList.toggle('hidden', matchingCount > 0);
  if (toggleWrap && toggleBtn) {
    const canToggle = isUnfiltered && cards.length > 7;
    toggleWrap.classList.toggle('hidden', !canToggle);
    toggleBtn.textContent = showAllProjects ? 'Show fewer projects' : `Show all ${cards.length} projects`;
    toggleBtn.setAttribute('aria-expanded', String(showAllProjects));
  }
}

function createProjectCard(p, options = {}) {
  const { crossPage = false } = options;
  const card = document.createElement('article');
  card.className = `project-card${p.featured ? ' project-card--featured' : ''}`;
  card.dataset.cat = p.cat;
  card.dataset.search = `${p.title} ${p.description} ${p.kicker || ''} ${(p.stack || []).join(' ')} ${p.catLabel || ''}`;

  const title = escapeHTML(p.title);
  const catLabel = escapeHTML(p.catLabel);
  const badge = getProjectBadge(p);
  const idEnc = encodeURIComponent(p.id);

  let mediaHTML = '';
  if (p.image) {
    if (crossPage) {
      mediaHTML = `
        <a href="projects.html#project/${idEnc}" class="project-media-btn" aria-label="Open ${title} details">
          <img src="${escapeHTML(p.image)}" alt="${title} interface screenshot" width="800" height="349" class="project-thumb" loading="lazy" decoding="async">
          <div class="project-overlay" aria-hidden="true"></div>
          ${p.video ? '<span class="project-play-badge"><i class="fas fa-play" aria-hidden="true"></i> Demo Video</span>' : ''}
        </a>`;
    } else {
      mediaHTML = `
        <button type="button" class="project-media-btn open-project-modal" data-id="${escapeHTML(p.id)}" aria-label="Open ${title} details">
          <img src="${escapeHTML(p.image)}" alt="${title} interface screenshot" width="800" height="349" class="project-thumb" loading="lazy" decoding="async">
          <div class="project-overlay" aria-hidden="true"></div>
          ${p.video ? '<span class="project-play-badge"><i class="fas fa-play" aria-hidden="true"></i> Demo Video</span>' : ''}
        </button>`;
    }
  }

  const headHTML = `
    <div class="project-card-head">
      <span class="project-cat-chip">${catLabel}</span>
      <span class="proj-avail-badge ${badge.cls}">
        <i class="${badge.icon}" aria-hidden="true"></i>
        <span>${escapeHTML(badge.label)}</span>
      </span>
    </div>`;

  const stackHTML = (p.stack || []).map(s => `<span class="stack-tag">${escapeHTML(s)}</span>`).join('');
  const kickerHTML = p.kicker ? `<div class="project-kicker">${escapeHTML(p.kicker)}</div>` : '';
  const impactHTML = p.impact ? `<div class="project-impact">${escapeHTML(p.impact)}</div>` : '';

  let metricsHTML = '';
  if (p.featured && p.id === 'nirovaai') {
    metricsHTML = `
      <div class="project-metric-strip">
        <div class="pm-metric"><i class="fas fa-notes-medical" aria-hidden="true"></i> <span><strong>41+</strong> Workflows</span></div>
        <div class="pm-metric"><i class="fas fa-layer-group" aria-hidden="true"></i> <span><strong>RAG + Vision</strong> AI</span></div>
        <div class="pm-metric"><i class="fas fa-cloud" aria-hidden="true"></i> <span><strong>Azure</strong> Container Apps</span></div>
      </div>`;
  }

  const docsHTML = p.docs && p.docs !== p.github
    ? `<a href="${escapeHTML(p.docs)}" target="_blank" rel="noopener noreferrer" class="proj-btn"><i class="fas fa-book-open" aria-hidden="true"></i> Docs</a>`
    : '';
  const demoHTML = p.demo
    ? `<a href="${escapeHTML(p.demo)}" target="_blank" rel="noopener noreferrer" class="proj-btn ${p.featured ? 'primary' : ''}"><i class="fas fa-external-link-alt" aria-hidden="true"></i> ${p.featured ? 'Open Live App' : 'Open API Docs'}</a>`
    : '';
  const detailsBtn = crossPage
    ? `<a href="projects.html#project/${idEnc}" class="proj-btn ${!p.demo && !p.featured ? 'primary' : ''}"><i class="fas fa-expand-alt" aria-hidden="true"></i> ${p.video ? 'Details & Video' : 'Project Details'}</a>`
    : `<button type="button" class="proj-btn ${!p.demo && !p.featured ? 'primary' : ''} open-project-modal" data-id="${escapeHTML(p.id)}"><i class="fas fa-expand-alt" aria-hidden="true"></i> ${p.video ? 'Details & Video' : 'Project Details'}</button>`;
  const githubHTML = p.github
    ? `<a href="${escapeHTML(p.github)}" target="_blank" rel="noopener noreferrer" class="proj-btn"><i class="fab fa-github" aria-hidden="true"></i> Source</a>`
    : '';

  const contentBlock = `
    ${headHTML}
    <div class="project-body">
      ${kickerHTML}
      <h3>${title}</h3>
      <p>${escapeHTML(p.description)}</p>
      ${metricsHTML}
      ${impactHTML}
      <div class="project-stack">${stackHTML}</div>
      <div class="project-footer">
        ${demoHTML}
        ${detailsBtn}
        ${githubHTML}
        ${docsHTML}
      </div>
    </div>
  `;

  card.innerHTML = p.featured
    ? `${mediaHTML}<div class="project-featured-main">${contentBlock}</div>`
    : `${mediaHTML}${contentBlock}`;

  card.querySelectorAll('img.project-thumb').forEach(img => {
    img.addEventListener('error', () => {
      const btn = img.closest('.project-media-btn');
      if (btn) btn.remove();
    }, { once: true });
  });

  return card;
}

function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;
  if (!window.PORTFOLIO_DATA?.projects) {
    renderDataError(grid, 'Project data is currently unavailable.');
    return;
  }

  grid.innerHTML = '';
  const projects = [...PORTFOLIO_DATA.projects].sort(
    (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))
  );

  projects.forEach(p => {
    grid.appendChild(createProjectCard(p, { crossPage: false }));
  });

  document.getElementById('toggleAllProjectsBtn')?.addEventListener('click', () => {
    showAllProjects = !showAllProjects;
    applyProjectFilters();
    if (typeof window.initScrollReveals === 'function') window.initScrollReveals();
  });

  document.querySelectorAll('.proj-filter').forEach(btn => {
    btn.addEventListener('click', () => {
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

  const searchInput = document.getElementById('projectSearchInput');
  const clearSearchBtn = document.getElementById('clearProjectSearch');
  const resetProjectsBtn = document.getElementById('resetProjectsFilterBtn');

  function clearProjectFilters() {
    if (searchInput) searchInput.value = '';
    currentProjectSearch = '';
    activeProjectCategory = 'all';
    showAllProjects = false;
    if (clearSearchBtn) clearSearchBtn.classList.remove('visible');
    document.querySelectorAll('.proj-filter').forEach(b => {
      const isAll = b.dataset.cat === 'all';
      b.classList.toggle('active', isAll);
      b.setAttribute('aria-pressed', String(isAll));
    });
    applyProjectFilters();
  }

  searchInput?.addEventListener('input', () => {
    currentProjectSearch = searchInput.value.trim().toLowerCase();
    clearSearchBtn?.classList.toggle('visible', currentProjectSearch.length > 0);
    applyProjectFilters();
  });

  clearSearchBtn?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    currentProjectSearch = '';
    clearSearchBtn.classList.remove('visible');
    applyProjectFilters();
    searchInput?.focus();
  });

  resetProjectsBtn?.addEventListener('click', () => {
    clearProjectFilters();
    searchInput?.focus();
  });

  applyProjectFilters();
}

function renderEducation() {
  const timeline = document.getElementById('eduTimeline');
  if (!timeline || !window.PORTFOLIO_DATA?.education) return;
  timeline.innerHTML = '';

  const list = PORTFOLIO_DATA.education;
  const primaryItems = list.filter((e, idx) => e.tier === 'primary' || (idx === 0 && !e.tier));
  const secondaryItems = list.filter(e => !primaryItems.includes(e));

  primaryItems.forEach(e => {
    const item = document.createElement('div');
    item.className = 'edu-item';
    const coursesHTML = (e.courses && e.courses.length)
      ? `<div class="edu-courses">${e.courses.map(c => `<span class="course-tag">${escapeHTML(c)}</span>`).join('')}</div>`
      : '';
    const descHTML = e.desc ? `<p class="edu-desc">${escapeHTML(e.desc)}</p>` : '';
    const majorHTML = (e.major && e.major.trim()) ? `<div class="edu-major">${escapeHTML(e.major)}</div>` : '';
    const statusHTML = e.status
      ? `<span class="edu-status-badge">Status: ${escapeHTML(e.status)}</span>`
      : '';

    item.innerHTML = `
      <div class="edu-dot" aria-hidden="true"></div>
      <div class="edu-year-row">
        <div class="edu-year">${escapeHTML(e.year)}</div>
        ${statusHTML}
      </div>
      <h3>${escapeHTML(e.degree)}</h3>
      ${majorHTML}
      <div class="edu-institution">${escapeHTML(e.institution)}</div>
      ${e.gpa ? `<div class="edu-gpa">${escapeHTML(e.gpa)}</div>` : ''}
      ${descHTML}
      ${coursesHTML}
    `;
    timeline.appendChild(item);
  });

  if (secondaryItems.length) {
    const existingSecondary = document.getElementById('previousEducation');
    if (existingSecondary) existingSecondary.remove();

    const details = document.createElement('details');
    details.className = 'edu-secondary-disclosure';
    details.id = 'previousEducation';
    details.innerHTML = `
      <summary class="edu-secondary-summary">
        <span class="cw-disclosure-text">
          <strong>Previous Academic Education</strong>
          <span>${secondaryItems.length} completed credentials (HSC &amp; SSC)</span>
        </span>
        <span class="cw-disclosure-action">
          <span>Inspect Records</span>
          <i class="fas fa-chevron-down" aria-hidden="true"></i>
        </span>
      </summary>
      <div class="edu-secondary-panel">
        ${secondaryItems.map(e => `
          <div class="edu-secondary-item">
            <div class="edu-year-row">
              <div class="edu-year">${escapeHTML(e.year)}</div>
              ${e.status ? `<span class="edu-status-badge">Status: ${escapeHTML(e.status)}</span>` : ''}
            </div>
            <h3>${escapeHTML(e.degree)}</h3>
            <div class="edu-institution">${escapeHTML(e.institution)}</div>
            ${e.gpa ? `<div class="edu-gpa">${escapeHTML(e.gpa)}</div>` : ''}
            ${e.desc ? `<p class="edu-desc">${escapeHTML(e.desc)}</p>` : ''}
            ${(e.courses && e.courses.length) ? `<div class="edu-courses">${e.courses.map(c => `<span class="course-tag">${escapeHTML(c)}</span>`).join('')}</div>` : ''}
          </div>
        `).join('')}
      </div>
    `;
    timeline.insertAdjacentElement('afterend', details);
  }
}

function renderExperience() {
  const list = document.getElementById('expGrid');
  if (!list || !window.PORTFOLIO_DATA?.experience) return;
  list.innerHTML = '';

  const groupsOrder = [
    { key: 'employment', index: '01', label: 'Employment' },
    { key: 'research', index: '02', label: 'Research' },
    { key: 'service', index: '03', label: 'Academic Service' },
    { key: 'teaching', index: '04', label: 'Teaching' },
  ];

  const grouped = new Map();
  groupsOrder.forEach(g => grouped.set(g.key, []));

  PORTFOLIO_DATA.experience.forEach(exp => {
    const key = exp.group || 'employment';
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key).push(exp);
  });

  groupsOrder.forEach(meta => {
    const items = grouped.get(meta.key) || [];
    if (!items.length) return;
    const groupLabel = items[0].groupLabel || meta.label;
    const groupEl = document.createElement('section');
    groupEl.className = 'exp-group';
    groupEl.setAttribute('aria-label', groupLabel);

    groupEl.innerHTML = `
      <div class="exp-group-header">
        <h3 class="exp-group-title">
          <span class="exp-group-index">${escapeHTML(meta.index)}</span>
          <span>${escapeHTML(groupLabel)}</span>
        </h3>
        <span class="exp-group-count">${items.length} ${items.length === 1 ? 'role' : 'roles'}</span>
      </div>
      <div class="exp-group-items"></div>
    `;

    const itemsWrap = groupEl.querySelector('.exp-group-items');
    items.forEach(exp => {
      const card = document.createElement('article');
      card.className = 'exp-card';
      const hlHTML = (exp.highlights || []).map(h => `<li>${escapeHTML(h)}</li>`).join('');
      card.innerHTML = `
        <div class="exp-meta-col">
          <div class="exp-header">
            <div class="exp-icon ${escapeHTML(exp.colorClass || '')}" aria-hidden="true">
              <i class="${escapeHTML(exp.icon || 'fas fa-briefcase')}"></i>
            </div>
            <div>
              <h4 class="exp-role">${escapeHTML(exp.role)}</h4>
              <span class="exp-type">${escapeHTML(exp.type || groupLabel)}</span>
            </div>
          </div>
          <div class="exp-org">${escapeHTML(exp.org)}</div>
          <div class="exp-period"><i class="fas fa-calendar-alt" aria-hidden="true"></i> ${escapeHTML(exp.period)}</div>
        </div>
        <div class="exp-body-col">
          <p class="exp-desc">${escapeHTML(exp.desc)}</p>
          <ul class="exp-highlights">${hlHTML}</ul>
        </div>
      `;
      itemsWrap.appendChild(card);
    });

    list.appendChild(groupEl);
  });
}

function renderCerts() {
  const grid = document.getElementById('certsGrid');
  if (!grid || !window.PORTFOLIO_DATA?.certs) return;
  grid.innerHTML = '';

  const list = [...PORTFOLIO_DATA.certs];
  list.forEach(c => {
    const card = document.createElement('div');
    const isFeatured = Boolean(c.featured);
    const isImage = /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(c.file);
    const btnLabel = isImage ? 'View Image' : 'Open PDF';
    card.className = `cert-card${isFeatured ? ' cert-card--featured' : ''}`;
    card.innerHTML = `
      <div class="cert-icon-wrap ${escapeHTML(c.color)}" aria-hidden="true">
        <i class="${escapeHTML(c.icon)}"></i>
      </div>
      <div class="cert-body">
        <span class="cert-category">${escapeHTML(c.category)}</span>
        <h3 class="cert-title">${escapeHTML(c.title)}</h3>
        <div class="cert-meta-row">
          <span class="cert-issuer"><i class="fas fa-building" aria-hidden="true"></i> ${escapeHTML(c.issuer)}</span>
          <span class="cert-year"><i class="fas fa-calendar-alt" aria-hidden="true"></i> ${escapeHTML(c.year)}</span>
        </div>
      </div>
      <button type="button" class="cert-view-btn open-cert-modal" data-file="${escapeHTML(c.file)}" data-title="${escapeHTML(c.title)}" data-issuer="${escapeHTML(c.issuer)}" data-year="${escapeHTML(c.year)}" aria-label="${btnLabel}: ${escapeHTML(c.title)}">
        <i class="fas fa-file-lines" aria-hidden="true"></i> ${btnLabel}
      </button>
    `;
    grid.appendChild(card);
  });
}

function renderReferences() {
  const grid = document.getElementById('referencesGrid');
  if (!grid || !window.PORTFOLIO_DATA?.references) return;
  grid.innerHTML = '';
  PORTFOLIO_DATA.references.forEach(ref => {
    const card = document.createElement('article');
    card.className = 'ref-card';
    card.innerHTML = `
      <span class="ref-kind">${escapeHTML(ref.kind || 'Reference')}</span>
      <h3 class="ref-name">${escapeHTML(ref.name)}</h3>
      <p class="ref-role">${escapeHTML(ref.role)}</p>
      <a href="mailto:${escapeHTML(ref.email)}" class="ref-email">${escapeHTML(ref.email)}</a>
    `;
    grid.appendChild(card);
  });
}

function renderContact() {
  const linksContainer = document.getElementById('contactLinks');
  if (!linksContainer || !window.PORTFOLIO_DATA?.contactLinks) return;
  linksContainer.innerHTML = '';

  const primary = PORTFOLIO_DATA.contactLinks.slice(0, 5);
  const academic = PORTFOLIO_DATA.contactLinks.slice(5);

  const buildRow = c => {
    const item = document.createElement('div');
    item.className = 'contact-link-item';
    const externalAttrs = c.href.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : '';
    item.innerHTML = `
      <a href="${escapeHTML(c.href)}" class="contact-link-main"${externalAttrs}>
        <div class="cli-icon" aria-hidden="true"><i class="${escapeHTML(c.icon)}"></i></div>
        <div class="cli-body">
          <strong>${escapeHTML(c.label)}</strong>
          <span>${escapeHTML(c.value)}</span>
        </div>
      </a>
      <button type="button" class="copy-btn" data-copy="${escapeHTML(c.copy || c.value)}" title="Copy ${escapeHTML(c.label)}" aria-label="Copy ${escapeHTML(c.label)}">
        <i class="fas fa-copy" aria-hidden="true"></i>
      </button>
    `;
    return item;
  };

  primary.forEach(c => linksContainer.appendChild(buildRow(c)));

  if (academic.length) {
    const acadWrap = document.createElement('div');
    acadWrap.className = 'contact-acad-grid';
    academic.forEach(c => acadWrap.appendChild(buildRow(c)));
    linksContainer.appendChild(acadWrap);
  }
}

function renderVideoFacade(videoUrl, projectTitle) {
  if (!videoUrl) return '';
  return `
    <button type="button" class="video-facade" data-src="${escapeHTML(videoUrl)}" aria-label="Load demo video for ${escapeHTML(projectTitle)}">
      <div class="video-facade-inner">
        <div class="video-play-btn" aria-hidden="true">
          <i class="fas fa-play"></i>
        </div>
        <p class="video-facade-label">Click to load demo video</p>
      </div>
    </button>
  `;
}

function initProjectModal() {
  const modal = document.getElementById('projectModal');
  const content = document.getElementById('projectModalContent');
  const closeBtn = document.getElementById('closeProjectModal');
  if (!modal || !content || !window.PORTFOLIO_DATA?.projects) return;

  const dialog = setupModalDialog(modal, () => {
    if (window.location.hash.startsWith('#project/')) {
      history.replaceState(null, '', window.location.pathname);
    }
    setTimeout(() => {
      if (!modal.classList.contains('open')) content.innerHTML = '';
    }, 200);
  });

  function openProject(id, triggerEl, syncHash) {
    const project = PORTFOLIO_DATA.projects.find(p => p.id === id);
    if (!project) return;

    let mediaHTML = '';
    if (project.video) {
      mediaHTML = `<div class="pm-media">${renderVideoFacade(project.video, project.title)}</div>`;
    } else if (project.image) {
      mediaHTML = `
        <div class="pm-media">
          <img src="${escapeHTML(project.image)}" alt="${escapeHTML(project.title)} screenshot" width="800" height="349" class="pm-media-img">
          <div class="pm-media-placeholder" hidden>${escapeHTML(project.codeLabel || 'AI')}</div>
        </div>`;
    }

    const stackHTML = (project.stack || []).map(s => `<span class="stack-tag">${escapeHTML(s)}</span>`).join('');
    const hlHTML = (project.highlights || []).map(h => `<li>${escapeHTML(h)}</li>`).join('');
    const cs = project.caseStudy || null;
    const caseStudyHTML = cs ? `
      <div class="case-study-grid">
        <div class="case-study-block">
          <div class="case-study-label">Overview</div>
          <p class="case-study-text">${escapeHTML(cs.overview)}</p>
        </div>
        <div class="case-study-block">
          <div class="case-study-label">Problem Addressed</div>
          <p class="case-study-text">${escapeHTML(cs.problem)}</p>
        </div>
        <div class="case-study-block">
          <div class="case-study-label">Technical Solution</div>
          <p class="case-study-text">${escapeHTML(cs.solution)}</p>
        </div>
        <div class="case-study-block">
          <div class="case-study-label">Architecture</div>
          <p class="case-study-text">${escapeHTML(cs.architecture)}</p>
        </div>
        ${cs.results ? `
        <div class="case-study-block case-study-block--full">
          <div class="case-study-label">Verified Results</div>
          <p class="case-study-text">${escapeHTML(cs.results)}</p>
        </div>` : ''}
      </div>
    ` : `<p class="pm-description">${escapeHTML(project.fullDesc || project.description)}</p>`;

    const modalLinks = [];
    if (project.demo) {
      modalLinks.push(`<a href="${escapeHTML(project.demo)}" target="_blank" rel="noopener noreferrer" class="pm-link primary"><i class="fas fa-external-link-alt" aria-hidden="true"></i> Open Live App</a>`);
    } else if (project.github) {
      modalLinks.push(`<a href="${escapeHTML(project.github)}" target="_blank" rel="noopener noreferrer" class="pm-link primary"><i class="fab fa-github" aria-hidden="true"></i> View on GitHub</a>`);
    }
    if (project.github && project.demo) {
      modalLinks.push(`<a href="${escapeHTML(project.github)}" target="_blank" rel="noopener noreferrer" class="pm-link ghost"><i class="fab fa-github" aria-hidden="true"></i> View Code</a>`);
    }
    if (project.docs && project.docs !== project.github) {
      modalLinks.push(`<a href="${escapeHTML(project.docs)}" target="_blank" rel="noopener noreferrer" class="pm-link ghost"><i class="fas fa-book-open" aria-hidden="true"></i> Documentation</a>`);
    }

    content.innerHTML = `
      ${mediaHTML}
      <h3 class="pm-title" id="projectModalHeading">${escapeHTML(project.title)}</h3>
      <div class="pm-stack" aria-label="Technology stack">${stackHTML}</div>
      ${caseStudyHTML}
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

    if (syncHash) {
      history.replaceState(null, '', `#project/${encodeURIComponent(project.id)}`);
    }
    dialog.open(triggerEl);
  }

  document.addEventListener('click', e => {
    const trigger = e.target.closest('.open-project-modal');
    if (!trigger) return;
    e.preventDefault();
    openProject(trigger.dataset.id, trigger, true);
  });

  function checkProjectHash() {
    const h = window.location.hash || '';
    if (h.startsWith('#project/')) {
      const id = decodeURIComponent(h.slice('#project/'.length));
      if (id) {
        const trigger = document.querySelector(`.open-project-modal[data-id="${CSS.escape(id)}"]`);
        openProject(id, trigger, false);
      }
    }
  }

  window.addEventListener('hashchange', checkProjectHash);
  checkProjectHash();

  closeBtn?.addEventListener('click', dialog.close);
}

function initVideoFacades() {
  document.addEventListener('click', e => {
    const facade = e.target.closest('.video-facade');
    if (!facade) return;
    const src = facade.dataset.src;
    if (!src) return;
    const youtubeId = getYouTubeId(src);
    const isDriveVideo = src.includes('drive.google.com');
    const iframeSrc = youtubeId
      ? `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1`
      : src;
    const fallbackUrl = isDriveVideo ? src.replace('/preview', '/view') : src;

    if (!youtubeId && !isDriveVideo) {
      facade.outerHTML = `<video class="video-local-player" src="${escapeHTML(src)}" controls autoplay playsinline></video>`;
      return;
    }

    const fallbackLink = isDriveVideo
      ? `<a href="${escapeHTML(fallbackUrl)}" target="_blank" rel="noopener noreferrer" class="video-drive-fallback"><i class="fas fa-external-link-alt" aria-hidden="true"></i> Open in Google Drive</a>`
      : `<a href="${escapeHTML(fallbackUrl)}" target="_blank" rel="noopener noreferrer" class="video-drive-fallback"><i class="fas fa-external-link-alt" aria-hidden="true"></i> Open video</a>`;

    facade.outerHTML = `
      <div class="video-frame-wrap">
        <iframe width="800" height="450" src="${escapeHTML(iframeSrc)}" title="Project demo video" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>
        ${fallbackLink}
      </div>
    `;
  });
}

function initBibtexModal() {
  const modal = document.getElementById('bibtexModal');
  const codeEl = document.getElementById('bibtexCode');
  const titleEl = document.getElementById('bibtexTitle');
  const copyBtn = document.getElementById('copyBibtexBtn');
  const downloadBtn = document.getElementById('downloadBibtexBtn');
  const closeBtn = document.getElementById('closeBibtexModal');
  if (!modal || !codeEl) return;

  let currentBibtex = '';
  let currentPaperNum = '';
  const dialog = setupModalDialog(modal);

  document.addEventListener('click', e => {
    const trigger = e.target.closest('.open-bibtex-modal');
    if (!trigger) return;
    e.preventDefault();

    const num = trigger.dataset.num;
    const allPapers = [...(PORTFOLIO_DATA.research || []), ...(PORTFOLIO_DATA.upcomingResearch || [])];
    const paper = allPapers.find(p => p.num === num);
    if (!paper || !paper.bibtex) return;

    currentBibtex = paper.bibtex;
    currentPaperNum = paper.num || '';
    if (titleEl) titleEl.textContent = paper.title;
    codeEl.textContent = paper.bibtex;
    dialog.open(trigger);
  });

  copyBtn?.addEventListener('click', () => {
    if (!currentBibtex) return;
    const notify = () => {
      if (window.showToast) window.showToast('BibTeX citation copied to clipboard.', 'success');
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(currentBibtex).then(notify).catch(() => {});
    } else {
      const ta = document.createElement('textarea');
      ta.value = currentBibtex;
      ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      notify();
    }
  });

  downloadBtn?.addEventListener('click', () => {
    if (!currentBibtex) return;
    const blob = new Blob([currentBibtex], { type: 'application/x-bibtex;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = currentPaperNum ? `citation-${currentPaperNum}.bib` : 'citation.bib';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    if (window.showToast) window.showToast('BibTeX (.bib) file downloaded.', 'success');
  });

  closeBtn?.addEventListener('click', dialog.close);
}

function initCommandPalette() {
  const modal = document.getElementById('commandPaletteModal');
  const input = document.getElementById('cmdInput');
  const resultsContainer = document.getElementById('cmdResults');
  const triggerBtn = document.getElementById('cmdPaletteTrigger');
  const closeBtn = document.getElementById('closeCmdPalette');
  if (!modal || !input || !resultsContainer || !window.PORTFOLIO_DATA) return;

  let selectedIndex = 0;
  let currentResults = [];
  const index = [];
  const dialog = setupModalDialog(modal);

  const currentPage = document.body.dataset.page || 'home';

  function navigateOrScroll(targetPage, hash, openDetailsId) {
    if (targetPage === currentPage) {
      const targetId = (hash || '').replace(/^#/, '');
      const el = targetId ? document.getElementById(targetId) : null;
      if (openDetailsId) {
        const det = document.getElementById(openDetailsId);
        if (det && det.tagName === 'DETAILS') det.open = true;
      }
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        document.documentElement.getAttribute('data-reduce-motion') === 'true';
      if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
      else window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      return;
    }
    const pageMap = {
      home: 'index.html',
      projects: 'projects.html',
      research: 'research.html',
      blog: 'blog.html',
      about: 'about.html',
      contact: 'contact.html',
    };
    const file = pageMap[targetPage] || 'index.html';
    window.location.href = `${file}${hash || ''}`;
  }

  const navPages = [
    { title: 'Home Showcase', page: 'home', hash: '', icon: 'fas fa-house', cat: 'Pages' },
    { title: 'Projects Lab (25 Systems)', page: 'projects', hash: '', icon: 'fas fa-code-branch', cat: 'Pages' },
    { title: 'Interactive System Pipelines (4 Workflows)', page: 'projects', hash: '#architecture', icon: 'fas fa-diagram-project', cat: 'Pages' },
    { title: 'Research & IEEE Publications (9 Papers)', page: 'research', hash: '', icon: 'fas fa-book-open', cat: 'Pages' },
    { title: 'Engineering Blog (7 Illustrated Posts)', page: 'blog', hash: '', icon: 'fas fa-newspaper', cat: 'Pages' },
    { title: 'About, Skills & Resume', page: 'about', hash: '', icon: 'fas fa-user', cat: 'Pages' },
    { title: 'Experience & Activities', page: 'about', hash: '#experience', icon: 'fas fa-briefcase', cat: 'Navigation' },
    { title: 'Expertise & Technical Skills (6 Domains)', page: 'about', hash: '#skills', icon: 'fas fa-layer-group', cat: 'Navigation' },
    { title: 'B.Sc. CSE Curriculum (32 courses)', page: 'about', hash: '#coursework', openDetailsId: 'coursework', icon: 'fas fa-book', cat: 'Navigation' },
    { title: 'Licenses & Certifications (12)', page: 'about', hash: '#certifications', icon: 'fas fa-certificate', cat: 'Navigation' },
    { title: 'Academic & Industry References (3)', page: 'about', hash: '#references', icon: 'fas fa-address-book', cat: 'Navigation' },
    { title: 'Resume PDF & Video Intro', page: 'about', hash: '#resume', icon: 'fas fa-file-pdf', cat: 'Navigation' },
    { title: 'Contact & Collaboration Form', page: 'contact', hash: '', icon: 'fas fa-paper-plane', cat: 'Pages' },
  ];

  navPages.forEach(s => {
    index.push({
      type: 'nav',
      title: s.title,
      cat: s.cat,
      icon: s.icon,
      action: () => navigateOrScroll(s.page, s.hash, s.openDetailsId),
    });
  });

  index.push({
    type: 'action',
    title: 'Download Resume PDF',
    cat: 'Actions',
    icon: 'fas fa-download',
    action: () => {
      const a = document.createElement('a');
      a.href = PORTFOLIO_DATA.personal.resumePDF;
      a.download = 'Md_Mehedi_Hasan_Shuvo_AI_Engineer_Resume.pdf';
      a.click();
    },
  });

  index.push({
    type: 'action',
    title: 'Toggle Color Theme (Dark / Light)',
    cat: 'Actions',
    icon: 'fas fa-circle-half-stroke',
    action: () => document.getElementById('themeToggle')?.click(),
  });

  index.push({
    type: 'action',
    title: 'Toggle Reduced Page Motion',
    cat: 'Actions',
    icon: 'fas fa-pause',
    action: () => document.getElementById('motionToggle')?.click(),
  });

  index.push({
    type: 'action',
    title: 'Copy Email Address',
    cat: 'Actions',
    icon: 'fas fa-envelope',
    action: () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email).then(() => {
          if (window.showToast) window.showToast('Email copied: ' + PORTFOLIO_DATA.personal.email, 'success');
        }).catch(() => {});
      }
    },
  });

  (PORTFOLIO_DATA.projects || []).forEach(p => {
    index.push({
      type: 'project',
      title: `Project: ${p.title}`,
      subtitle: `${p.catLabel} · ${p.kicker || p.description.slice(0, 70)}`,
      cat: 'Projects',
      icon: 'fas fa-code',
      action: () => {
        if (currentPage === 'projects' && document.getElementById('projectModal')) {
          document.querySelector(`.open-project-modal[data-id="${CSS.escape(p.id)}"]`)?.click();
        } else {
          window.location.href = `projects.html#project/${encodeURIComponent(p.id)}`;
        }
      },
    });
  });

  [...(PORTFOLIO_DATA.research || []), ...(PORTFOLIO_DATA.upcomingResearch || [])].forEach(r => {
    index.push({
      type: 'paper',
      title: `Paper [${r.num}]: ${r.title}`,
      subtitle: r.venue,
      cat: 'Research',
      icon: 'fas fa-scroll',
      action: () => {
        if (r.link) window.open(r.link, '_blank', 'noopener,noreferrer');
        else navigateOrScroll('research', '#upcomingResearchSection');
      },
    });
  });

  (PORTFOLIO_DATA.blog || []).forEach(post => {
    index.push({
      type: 'blog',
      title: `Article: ${post.title}`,
      subtitle: `${post.catLabel} · ${post.date} · ${post.readTime}`,
      cat: 'Blog',
      icon: 'fas fa-newspaper',
      action: () => {
        if (currentPage === 'blog' && document.getElementById('blogModal')) {
          document.querySelector(`.open-blog-modal[data-slug="${CSS.escape(post.slug)}"]`)?.click();
        } else {
          window.location.href = `blog.html#blog/${encodeURIComponent(post.slug)}`;
        }
      },
    });
  });

  function renderCommandResults(query) {
    const q = (query || '').trim().toLowerCase();
    currentResults = !q
      ? index.slice(0, 12)
      : index.filter(item => {
          return (item.title || '').toLowerCase().includes(q)
            || (item.subtitle || '').toLowerCase().includes(q)
            || (item.cat || '').toLowerCase().includes(q);
        }).slice(0, 15);

    selectedIndex = 0;
    if (currentResults.length === 0) {
      resultsContainer.innerHTML = `
        <div class="cmd-no-results">
          <i class="fas fa-search" aria-hidden="true"></i>
          <p>No matches found for "<strong>${escapeHTML(q)}</strong>"</p>
          <span>Try searching for "YOLO", "Research", "Resume", "Theme", or "Contact".</span>
        </div>`;
      return;
    }

    resultsContainer.innerHTML = currentResults.map((item, idx) => `
      <button type="button" class="cmd-item ${idx === selectedIndex ? 'selected' : ''}" data-idx="${idx}">
        <div class="cmd-item-icon" aria-hidden="true"><i class="${escapeHTML(item.icon)}"></i></div>
        <div class="cmd-item-body">
          <div class="cmd-item-title">${escapeHTML(item.title)}</div>
          ${item.subtitle ? `<div class="cmd-item-sub">${escapeHTML(item.subtitle)}</div>` : ''}
        </div>
        <span class="cmd-item-cat">${escapeHTML(item.cat)}</span>
      </button>
    `).join('');

    resultsContainer.querySelectorAll('.cmd-item').forEach(itemEl => {
      itemEl.addEventListener('click', () => {
        executeCommand(parseInt(itemEl.dataset.idx, 10));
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
    resultsContainer.querySelector('.cmd-item.selected')?.scrollIntoView({ block: 'nearest' });
  }

  function executeCommand(idx) {
    const item = currentResults[idx];
    if (!item) return;
    dialog.close();
    if (typeof item.action === 'function') item.action();
  }

  function openPalette(triggerEl) {
    input.value = '';
    renderCommandResults('');
    dialog.open(triggerEl);
  }

  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (modal.classList.contains('open')) dialog.close();
      else openPalette(document.activeElement);
    } else if (modal.classList.contains('open')) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedIndex = (selectedIndex + 1) % Math.max(1, currentResults.length);
        updateCommandSelection();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedIndex = (selectedIndex - 1 + currentResults.length) % Math.max(1, currentResults.length);
        updateCommandSelection();
      } else if (e.key === 'Enter' && document.activeElement === input) {
        e.preventDefault();
        executeCommand(selectedIndex);
      }
    }
  });

  input.addEventListener('input', () => renderCommandResults(input.value));
  triggerBtn?.addEventListener('click', () => openPalette(triggerBtn));
  closeBtn?.addEventListener('click', dialog.close);
}

function initCertModal() {
  const modal = document.getElementById('certModal');
  const frame = document.getElementById('certModalFrame');
  const header = document.getElementById('certModalHeader');
  const footer = document.getElementById('certModalFooter');
  const closeBtn = document.getElementById('closeCertModal');
  if (!modal || !frame || !header) return;

  const dialog = setupModalDialog(modal, () => {
    setTimeout(() => {
      if (!modal.classList.contains('open')) {
        frame.src = 'about:blank';
        const img = modal.querySelector('#certModalImg');
        if (img) {
          img.src = '';
          img.style.display = 'none';
        }
        frame.style.display = 'block';
      }
    }, 200);
  });

  document.addEventListener('click', e => {
    const trigger = e.target.closest('.open-cert-modal');
    if (!trigger) return;

    const file = trigger.dataset.file;
    const title = trigger.dataset.title;
    const issuer = trigger.dataset.issuer;
    const year = trigger.dataset.year;
    const isImage = /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(file);

    header.innerHTML = `
      <h3 class="cert-modal-title" id="certModalTitle">${escapeHTML(title)}</h3>
      <div class="cert-modal-meta"><i class="fas fa-building" aria-hidden="true"></i> ${escapeHTML(issuer)} &nbsp;&middot;&nbsp; <i class="fas fa-calendar-alt" aria-hidden="true"></i> ${escapeHTML(year)}</div>
    `;

    if (footer) {
      footer.innerHTML = `
        <a href="${escapeHTML(file)}" target="_blank" rel="noopener noreferrer" class="btn-view">
          <i class="fas fa-external-link-alt" aria-hidden="true"></i> Open in New Tab
        </a>
        <a href="${escapeHTML(file)}" download class="btn-dl">
          <i class="fas fa-download" aria-hidden="true"></i> Download File
        </a>
      `;
    }

    if (isImage) {
      frame.style.display = 'none';
      let img = modal.querySelector('#certModalImg');
      if (!img) {
        img = document.createElement('img');
        img.id = 'certModalImg';
        img.className = 'cert-modal-img';
        img.width = 860;
        img.height = 580;
        frame.parentNode.insertBefore(img, frame);
      }
      img.alt = `${title} certificate`;
      img.src = file;
      img.style.display = 'block';
    } else {
      frame.style.display = 'block';
      const img = modal.querySelector('#certModalImg');
      if (img) img.style.display = 'none';
      frame.src = file;
    }

    dialog.open(trigger);
  });

  closeBtn?.addEventListener('click', dialog.close);
}

window.showToast = function (msg, type = 'info') {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  const icons = {
    success: 'fas fa-check-circle',
    error: 'fas fa-times-circle',
    info: 'fas fa-info-circle',
  };
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="toast-icon ${icons[type] || icons.info}" aria-hidden="true"></i><span class="toast-msg">${escapeHTML(msg)}</span>`;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 3200);
};

function renderNow() {
  const list = document.getElementById('nowFocusList');
  const updated = document.getElementById('nowUpdatedDate');
  const nowData = window.PORTFOLIO_DATA?.now;
  if (!nowData) return;
  if (updated && nowData.updated) updated.textContent = nowData.updated;
  if (list && Array.isArray(nowData.items)) {
    list.innerHTML = nowData.items.map(item => `<li>${escapeHTML(item)}</li>`).join('');
  }
}

let activeBlogCategory = 'all';
let currentBlogSearch = '';

function applyBlogFilters() {
  const cards = document.querySelectorAll('.blog-card');
  const emptyState = document.getElementById('blogEmptyState');
  const countEl = document.getElementById('blogResultCount');
  let visibleCount = 0;

  cards.forEach(card => {
    const catMatch = activeBlogCategory === 'all' || card.dataset.cat === activeBlogCategory;
    const textData = (card.dataset.search || '').toLowerCase();
    const searchMatch = !currentBlogSearch || textData.includes(currentBlogSearch);
    const show = catMatch && searchMatch;
    card.classList.toggle('hidden', !show);
    if (show) visibleCount++;
  });

  if (countEl) countEl.textContent = `${visibleCount} of ${cards.length} articles`;
  if (emptyState) emptyState.classList.toggle('hidden', visibleCount > 0);
}

function createBlogCard(post, options = {}) {
  const { crossPage = false, forceRegular = false } = options;
  const card = document.createElement('article');
  card.className = `blog-card${post.featured && !forceRegular ? ' blog-card--featured' : ''}`;
  card.dataset.cat = post.cat;
  card.dataset.search = `${post.title} ${post.summary} ${post.catLabel} ${(post.tags || []).join(' ')}`;

  const slugEnc = encodeURIComponent(post.slug);
  const articleHref = `blog.html#blog/${slugEnc}`;

  const mediaHTML = post.coverImage
    ? crossPage
      ? `
        <a href="${articleHref}" class="blog-card-media" aria-label="Read article: ${escapeHTML(post.title)}">
          <img src="${escapeHTML(post.coverImage)}" alt="${escapeHTML(post.coverAlt || post.title)}" class="blog-card-thumb" width="1200" height="675" loading="lazy" decoding="async">
        </a>`
      : `
        <button type="button" class="blog-card-media open-blog-modal" data-slug="${escapeHTML(post.slug)}" aria-label="Read article: ${escapeHTML(post.title)}">
          <img src="${escapeHTML(post.coverImage)}" alt="${escapeHTML(post.coverAlt || post.title)}" class="blog-card-thumb" width="1200" height="675" loading="lazy" decoding="async">
        </button>`
    : '';

  const tagsHTML = (post.tags || []).map(t => `<span class="stack-tag">${escapeHTML(t)}</span>`).join('');
  const readAction = crossPage
    ? `<a href="${articleHref}" class="blog-read-btn"><i class="fas fa-book-open" aria-hidden="true"></i> Read Article</a>`
    : `<button type="button" class="blog-read-btn open-blog-modal" data-slug="${escapeHTML(post.slug)}"><i class="fas fa-book-open" aria-hidden="true"></i> Read Article</button>`;

  card.innerHTML = `
    ${mediaHTML}
    <div class="blog-card-body">
      <div class="blog-card-meta">
        <span class="blog-cat-chip">${escapeHTML(post.catLabel)}</span>
        <span class="blog-date">${escapeHTML(post.date)}</span>
        <span class="blog-read-time">${escapeHTML(post.readTime)}</span>
      </div>
      <h3>${escapeHTML(post.title)}</h3>
      <p>${escapeHTML(post.summary)}</p>
      <div class="blog-card-footer">${tagsHTML}</div>
      <div class="blog-card-actions">
        ${readAction}
        <button type="button" class="blog-share-btn copy-blog-link" data-slug="${escapeHTML(post.slug)}" title="Copy link to article" aria-label="Copy link to ${escapeHTML(post.title)}">
          <i class="fas fa-link" aria-hidden="true"></i>
        </button>
      </div>
    </div>
  `;
  return card;
}

function renderBlog() {
  const grid = document.getElementById('blogGrid');
  if (!grid) return;
  if (!window.PORTFOLIO_DATA?.blog) {
    renderDataError(grid, 'Blog articles are currently unavailable.');
    return;
  }

  grid.innerHTML = '';
  const posts = [...PORTFOLIO_DATA.blog];
  posts.forEach(post => {
    grid.appendChild(createBlogCard(post, { crossPage: false, forceRegular: false }));
  });

  document.querySelectorAll('.blog-filter').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.blog-filter').forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      activeBlogCategory = btn.dataset.cat || 'all';
      applyBlogFilters();
    });
  });

  const searchInput = document.getElementById('blogSearchInput');
  const clearBtn = document.getElementById('clearBlogSearch');
  const resetBtn = document.getElementById('resetBlogFilterBtn');

  function clearBlogFilters() {
    if (searchInput) searchInput.value = '';
    currentBlogSearch = '';
    activeBlogCategory = 'all';
    clearBtn?.classList.remove('visible');
    document.querySelectorAll('.blog-filter').forEach(b => {
      const isAll = b.dataset.cat === 'all';
      b.classList.toggle('active', isAll);
      b.setAttribute('aria-pressed', String(isAll));
    });
    applyBlogFilters();
  }

  searchInput?.addEventListener('input', () => {
    currentBlogSearch = searchInput.value.trim().toLowerCase();
    clearBtn?.classList.toggle('visible', currentBlogSearch.length > 0);
    applyBlogFilters();
  });

  clearBtn?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    currentBlogSearch = '';
    clearBtn.classList.remove('visible');
    applyBlogFilters();
    searchInput?.focus();
  });

  resetBtn?.addEventListener('click', () => {
    clearBlogFilters();
    searchInput?.focus();
  });

  applyBlogFilters();
}

function initBlogModal() {
  const modal = document.getElementById('blogModal');
  const box = document.getElementById('blogModalBox');
  const content = document.getElementById('blogModalContent');
  const closeBtn = document.getElementById('closeBlogModal');
  if (!modal || !content || !window.PORTFOLIO_DATA?.blog) return;

  const posts = PORTFOLIO_DATA.blog;

  const dialog = setupModalDialog(modal, () => {
    if (window.location.hash.startsWith('#blog/')) {
      history.replaceState(null, '', '#blog');
    }
    setTimeout(() => {
      if (!modal.classList.contains('open')) content.innerHTML = '';
    }, 200);
  });

  function copyPermalink(slug) {
    const url = `${window.location.origin}${window.location.pathname}#blog/${encodeURIComponent(slug)}`;
    const notify = () => {
      if (window.showToast) window.showToast('Article link copied to clipboard.', 'success');
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(notify).catch(() => {});
    } else {
      const ta = document.createElement('textarea');
      ta.value = url;
      ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      notify();
    }
  }

  function openArticle(slug, triggerEl, syncHash) {
    const idx = posts.findIndex(p => p.slug === slug);
    if (idx < 0) return;
    const post = posts[idx];
    const prevPost = idx > 0 ? posts[idx - 1] : null;
    const nextPost = idx < posts.length - 1 ? posts[idx + 1] : null;

    const heroFigureHTML = post.coverImage
      ? `
        <figure class="article-hero-figure">
          <img src="${escapeHTML(post.coverImage)}" alt="${escapeHTML(post.coverAlt || post.title)}" class="article-hero-img" width="1200" height="675" decoding="async">
          ${post.coverCaption ? `<figcaption class="article-figcaption">${escapeHTML(post.coverCaption)}</figcaption>` : ''}
        </figure>`
      : '';

    const sectionsHTML = (post.sections || []).map(sec => `
      <div class="article-section">
        <h4>${escapeHTML(sec.heading)}</h4>
        ${(sec.paragraphs || []).map(p => `<p>${escapeHTML(p)}</p>`).join('')}
        ${sec.image ? `
        <figure class="article-inline-figure">
          <img src="${escapeHTML(sec.image)}" alt="${escapeHTML(sec.imageAlt || sec.heading)}" class="article-inline-img" loading="lazy" decoding="async">
          ${sec.imageCaption ? `<figcaption class="article-figcaption">${escapeHTML(sec.imageCaption)}</figcaption>` : ''}
        </figure>` : ''}
        ${sec.code ? `<pre class="article-code"><code>${escapeHTML(sec.code)}</code></pre>` : ''}
      </div>
    `).join('');

    const linksHTML = (post.relatedLinks || []).length
      ? `
        <div class="article-related">
          <h4>Referenced Work &amp; Source</h4>
          <div class="pm-links">
            ${post.relatedLinks.map((lnk, i) => `
              <a href="${escapeHTML(lnk.url)}" target="_blank" rel="noopener noreferrer" class="pm-link ${i === 0 ? 'primary' : 'ghost'}">
                <i class="fas fa-external-link-alt" aria-hidden="true"></i> ${escapeHTML(lnk.label)}
              </a>
            `).join('')}
          </div>
        </div>`
      : '';

    const tagsHTML = (post.tags || []).map(t => `<span class="stack-tag">${escapeHTML(t)}</span>`).join('');

    content.innerHTML = `
      <article class="blog-article-prose">
        <div class="article-meta-bar">
          <div class="article-meta-left">
            <span class="blog-cat-chip">${escapeHTML(post.catLabel)}</span>
            <span>${escapeHTML(post.date)}</span>
            <span>${escapeHTML(post.readTime)}</span>
          </div>
          <button type="button" class="cite-btn copy-blog-link" data-slug="${escapeHTML(post.slug)}">
            <i class="fas fa-link" aria-hidden="true"></i> Copy Link
          </button>
        </div>
        <h3 class="article-title" id="blogModalTitle">${escapeHTML(post.title)}</h3>
        <div class="pm-stack">${tagsHTML}</div>
        ${heroFigureHTML}
        <p class="article-lead">${escapeHTML(post.summary)}</p>
        ${sectionsHTML}
        ${linksHTML}
        <nav class="article-nav-footer" aria-label="Article navigation">
          ${prevPost
            ? `<button type="button" class="article-nav-btn open-blog-modal" data-slug="${escapeHTML(prevPost.slug)}"><i class="fas fa-chevron-left" aria-hidden="true"></i> Previous: ${escapeHTML(prevPost.title.slice(0, 32))}...</button>`
            : '<span></span>'}
          ${nextPost
            ? `<button type="button" class="article-nav-btn open-blog-modal" data-slug="${escapeHTML(nextPost.slug)}">Next: ${escapeHTML(nextPost.title.slice(0, 32))}... <i class="fas fa-chevron-right" aria-hidden="true"></i></button>`
            : ''}
        </nav>
      </article>
    `;

    if (syncHash) {
      history.replaceState(null, '', `#blog/${encodeURIComponent(post.slug)}`);
    }
    if (box) box.scrollTop = 0;

    if (modal.classList.contains('open')) {
      document.getElementById('closeBlogModal')?.focus();
    } else {
      dialog.open(triggerEl);
    }
  }

  document.addEventListener('click', e => {
    const readBtn = e.target.closest('.open-blog-modal');
    if (readBtn) {
      e.preventDefault();
      openArticle(readBtn.dataset.slug, readBtn, true);
      return;
    }
    const copyBtn = e.target.closest('.copy-blog-link');
    if (copyBtn) {
      e.preventDefault();
      copyPermalink(copyBtn.dataset.slug);
    }
  });

  function checkInitialOrHashChange() {
    const h = window.location.hash || '';
    if (h.startsWith('#blog/')) {
      const slug = decodeURIComponent(h.slice('#blog/'.length));
      if (slug) {
        const cardTrigger = document.querySelector(`.open-blog-modal[data-slug="${CSS.escape(slug)}"]`);
        openArticle(slug, cardTrigger, false);
      }
    }
  }

  window.addEventListener('hashchange', checkInitialOrHashChange);
  checkInitialOrHashChange();

  closeBtn?.addEventListener('click', dialog.close);
}

function renderPipelineExplorer() {
  const host = document.getElementById('pipelineExplorer');
  const pipelines = window.PORTFOLIO_DATA?.pipelines;
  if (!host || !Array.isArray(pipelines) || !pipelines.length) return;

  let activePipelineIdx = 0;
  let activeStepIdx = 0;
  let autoTimer = null;

  function isReduced() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      document.documentElement.getAttribute('data-reduce-motion') === 'true';
  }

  function stopAuto() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
    const btn = host.querySelector('#pipelineAutoBtn');
    if (btn) {
      btn.setAttribute('aria-pressed', 'false');
      btn.innerHTML = '<i class="fas fa-play" aria-hidden="true"></i> Auto-Step';
    }
  }

  function render() {
    const pipe = pipelines[activePipelineIdx];
    const step = pipe.steps[activeStepIdx] || pipe.steps[0];
    const animated = !isReduced();

    const tabsHTML = pipelines.map((pl, idx) => `
      <button type="button" class="pipeline-tab${idx === activePipelineIdx ? ' active' : ''}" data-pipe-idx="${idx}" aria-pressed="${idx === activePipelineIdx}">
        <span>${escapeHTML(pl.tabLabel)}</span>
      </button>
    `).join('');

    const stagesHTML = pipe.steps.map((st, idx) => `
      <button type="button" class="pipeline-stage-btn${idx === activeStepIdx ? ' active' : ''}" data-step-idx="${idx}" aria-pressed="${idx === activeStepIdx}">
        <span class="pipeline-stage-num">Stage 0${idx + 1}</span>
        <span class="pipeline-stage-name">${escapeHTML(st.short.replace(/^\d+\.\s*/, ''))}</span>
      </button>
    `).join('');

    host.innerHTML = `
      <div class="pipeline-top-bar">
        <div class="pipeline-tabs" role="group" aria-label="Select architecture pipeline">${tabsHTML}</div>
        <button type="button" class="pipeline-auto-btn" id="pipelineAutoBtn" aria-pressed="${Boolean(autoTimer)}">
          <i class="fas ${autoTimer ? 'fa-pause' : 'fa-play'}" aria-hidden="true"></i>
          <span>${autoTimer ? 'Pause Cycle' : 'Auto-Step'}</span>
        </button>
      </div>
      <div class="pipeline-head">
        <h3>${escapeHTML(pipe.title)}</h3>
        <p>${escapeHTML(pipe.summary)}</p>
      </div>
      <div class="pipeline-rail-wrap">
        <svg class="pipeline-svg-rail" viewBox="0 0 800 6" preserveAspectRatio="none" aria-hidden="true">
          <line x1="0" y1="3" x2="800" y2="3" class="pipeline-flow-base"></line>
          <line x1="0" y1="3" x2="800" y2="3" class="pipeline-flow-line${animated ? ' is-animated' : ''}"></line>
        </svg>
        <div class="pipeline-stages" role="group" aria-label="Pipeline stages">${stagesHTML}</div>
      </div>
      <div class="pipeline-inspector" aria-live="polite">
        <div class="pipeline-inspector-info">
          <span class="pipeline-step-tech">${escapeHTML(step.tech)}</span>
          <h4>${escapeHTML(step.title)}</h4>
          <p>${escapeHTML(step.detail)}</p>
          <div class="pipeline-step-nav">
            <button type="button" class="pipeline-nav-btn" id="pipePrevBtn" aria-label="Previous stage">
              <i class="fas fa-chevron-left" aria-hidden="true"></i> Prev
            </button>
            <button type="button" class="pipeline-nav-btn" id="pipeNextBtn" aria-label="Next stage">
              Next <i class="fas fa-chevron-right" aria-hidden="true"></i>
            </button>
            <a href="${escapeHTML(pipe.linkUrl)}" target="_blank" rel="noopener noreferrer" class="pipeline-nav-btn">
              <i class="fas fa-external-link-alt" aria-hidden="true"></i> ${escapeHTML(pipe.linkLabel)}
            </a>
          </div>
        </div>
        <pre class="pipeline-payload"><code>${escapeHTML(step.payload)}</code></pre>
      </div>
    `;
  }

  host.addEventListener('click', e => {
    const tab = e.target.closest('.pipeline-tab');
    if (tab) {
      stopAuto();
      activePipelineIdx = parseInt(tab.dataset.pipeIdx, 10) || 0;
      activeStepIdx = 0;
      render();
      return;
    }
    const stageBtn = e.target.closest('.pipeline-stage-btn');
    if (stageBtn) {
      stopAuto();
      activeStepIdx = parseInt(stageBtn.dataset.stepIdx, 10) || 0;
      render();
      return;
    }
    if (e.target.closest('#pipePrevBtn')) {
      stopAuto();
      const len = pipelines[activePipelineIdx].steps.length;
      activeStepIdx = (activeStepIdx - 1 + len) % len;
      render();
      return;
    }
    if (e.target.closest('#pipeNextBtn')) {
      stopAuto();
      const len = pipelines[activePipelineIdx].steps.length;
      activeStepIdx = (activeStepIdx + 1) % len;
      render();
      return;
    }
    if (e.target.closest('#pipelineAutoBtn')) {
      if (autoTimer) {
        stopAuto();
        render();
      } else {
        autoTimer = setInterval(() => {
          const len = pipelines[activePipelineIdx].steps.length;
          activeStepIdx = (activeStepIdx + 1) % len;
          render();
        }, 2600);
        render();
      }
    }
  });

  render();
}

function renderHomeHighlights() {
  const impactGrid = document.getElementById('homeImpactGrid');
  if (impactGrid && impactGrid.children.length === 0 && window.PORTFOLIO_DATA?.impactStats) {
    const stats = window.PORTFOLIO_DATA.impactStats;
    const pad2 = n => String(n).padStart(2, '0');
    const items = [
      {
        num: pad2(stats.publishedIeee ?? 7),
        label: 'Published IEEE Papers',
        sub: 'AICCSA, ECCE, RAAICON, ICCIT, FET',
        accent: true,
      },
      {
        num: pad2(stats.acceptedManuscripts ?? 2),
        label: 'Accepted Manuscripts',
        sub: 'ECCT 2026 (Taylor & Francis)',
        accent: false,
      },
      {
        num: pad2(stats.totalAuthored ?? 9),
        label: 'Total Authored Works',
        sub: `${stats.totalPublished ?? 7} Published + ${stats.acceptedManuscripts ?? 2} Accepted`,
        accent: false,
      },
      {
        num: pad2(stats.projectsCount ?? 25),
        label: 'Engineering & Research Projects',
        sub: 'CV, LLMs, AI Agents, ML & Systems',
        accent: false,
      },
      {
        num: pad2(stats.reviewVenues ?? 2),
        label: 'Peer-Review Venues',
        sub: (stats.reviewVenueNames || ['IEEE 3ICT 2025', 'IEEE FET 2026']).join(' & '),
        accent: false,
      },
    ];
    impactGrid.className = 'impact-grid';
    impactGrid.innerHTML = items.map(item => `
      <div class="impact-stat${item.accent ? ' impact-stat--accent' : ''}">
        <span class="impact-num">${escapeHTML(item.num)}</span>
        <span class="impact-label">${escapeHTML(item.label)}</span>
        <span class="impact-sub">${escapeHTML(item.sub)}</span>
      </div>
    `).join('');
  }

  const projGrid = document.getElementById('homeProjectsGrid');
  if (projGrid && window.PORTFOLIO_DATA?.projects) {
    projGrid.className = 'home-projects-list';
    projGrid.innerHTML = '';
    const featured = PORTFOLIO_DATA.projects.filter(p => p.featuredHome === true);
    featured.forEach((p, idx) => {
      const row = document.createElement('article');
      row.className = `home-project-row${idx === 0 ? ' home-project-row--lead' : ''}`;
      const badge = getProjectBadge(p);
      const idEnc = encodeURIComponent(p.id);
      const title = escapeHTML(p.title);
      const overview = escapeHTML(p.caseStudy?.overview || p.description);
      const idxStr = String(idx + 1).padStart(2, '0');
      const stackHTML = (p.stack || []).slice(0, 7).map(s => `<span class="stack-tag">${escapeHTML(s)}</span>`).join('');
      const resultsHTML = p.caseStudy?.results
        ? `<div class="project-impact">${escapeHTML(p.caseStudy.results)}</div>`
        : '';

      const mediaCol = p.image
        ? `<a href="projects.html#project/${idEnc}" class="home-project-media" aria-label="Open ${title} case study">
             <img src="${escapeHTML(p.image)}" alt="${title} screenshot or benchmark visual" width="800" height="500" loading="lazy" decoding="async">
           </a>`
        : `<div class="home-project-spec-plate">
             <span class="home-project-idx">${idxStr} // ${escapeHTML(p.codeLabel || p.catLabel)}</span>
             <span class="project-cat-chip">${escapeHTML(p.catLabel)}</span>
             <span class="proj-avail-badge ${badge.cls}">
               <i class="${badge.icon}" aria-hidden="true"></i>
               <span>${escapeHTML(badge.label)}</span>
             </span>
           </div>`;

      const metaInline = p.image
        ? `<div class="featured-research-idx-row">
             <span class="home-project-idx">${idxStr} // ${escapeHTML(p.catLabel)}</span>
             <span class="proj-avail-badge ${badge.cls}">
               <i class="${badge.icon}" aria-hidden="true"></i>
               <span>${escapeHTML(badge.label)}</span>
             </span>
           </div>`
        : '';

      const demoBtn = p.demo
        ? `<a href="${escapeHTML(p.demo)}" target="_blank" rel="noopener noreferrer" class="proj-btn primary"><i class="fas fa-external-link-alt" aria-hidden="true"></i> ${p.featured ? 'Open Live App' : 'Open API Docs'}</a>`
        : '';
      const caseBtn = `<a href="projects.html#project/${idEnc}" class="proj-btn${!p.demo ? ' primary' : ''}"><i class="fas fa-expand-alt" aria-hidden="true"></i> Case Study</a>`;
      const ghBtn = p.github
        ? `<a href="${escapeHTML(p.github)}" target="_blank" rel="noopener noreferrer" class="proj-btn"><i class="fab fa-github" aria-hidden="true"></i> GitHub</a>`
        : '';

      row.innerHTML = `
        ${mediaCol}
        <div class="home-project-content${!p.image ? ' home-project-content--row' : ''}">
          ${metaInline}
          <h3>${title}</h3>
          <p>${overview}</p>
          ${resultsHTML}
          <div class="project-stack">${stackHTML}</div>
          <div class="project-footer">
            ${demoBtn}
            ${caseBtn}
            ${ghBtn}
          </div>
        </div>
      `;
      projGrid.appendChild(row);
    });
  }

  const blogGrid = document.getElementById('homeBlogGrid');
  if (blogGrid && window.PORTFOLIO_DATA?.blog) {
    blogGrid.innerHTML = '';
    PORTFOLIO_DATA.blog.slice(0, 3).forEach(post => {
      blogGrid.appendChild(createBlogCard(post, { crossPage: true, forceRegular: true }));
    });
  }

  const resList = document.getElementById('homeResearchList');
  if (resList && window.PORTFOLIO_DATA?.featuredResearch) {
    resList.className = 'featured-research-list';
    resList.innerHTML = '';
    const allPapers = [...(PORTFOLIO_DATA.research || []), ...(PORTFOLIO_DATA.upcomingResearch || [])];

    PORTFOLIO_DATA.featuredResearch.forEach(r => {
      const item = document.createElement('article');
      item.className = 'featured-research-item';
      const isAccepted = (r.status || '').toLowerCase().includes('accepted');
      const statusCls = isAccepted ? 'paper-badge paper-badge--accepted' : 'paper-badge';
      const isExternal = /^https?:\/\//i.test(r.link || '');
      const primaryNum = Array.isArray(r.paperNums) && r.paperNums.length === 1 ? r.paperNums[0] : null;
      const matchedPaper = primaryNum ? allPapers.find(p => p.num === primaryNum && p.bibtex) : null;

      const linkHTML = r.link
        ? isExternal
          ? `<a href="${escapeHTML(r.link)}" target="_blank" rel="noopener noreferrer" class="paper-link"><i class="fas fa-external-link-alt" aria-hidden="true"></i> IEEE Xplore</a>`
          : `<a href="${escapeHTML(r.link)}" class="paper-link"><i class="fas fa-arrow-right" aria-hidden="true"></i> View Manuscript</a>`
        : '';

      const citeBtn = matchedPaper
        ? `<button type="button" class="cite-btn open-bibtex-modal" data-num="${escapeHTML(matchedPaper.num)}" title="View and download BibTeX citation"><i class="fas fa-quote-left" aria-hidden="true"></i> BibTeX</button>`
        : `<a href="research.html" class="cite-btn"><i class="fas fa-book-open" aria-hidden="true"></i> Publications Archive</a>`;

      const figureHTML = r.figure
        ? `<figure class="featured-research-figure">
             <img src="${escapeHTML(r.figure)}" alt="${escapeHTML(r.figureAlt || r.title)}" width="640" height="400" loading="lazy" decoding="async">
             ${r.figureCaption ? `<figcaption>${escapeHTML(r.figureCaption)}</figcaption>` : ''}
           </figure>`
        : '';

      item.innerHTML = `
        <div class="featured-research-meta">
          <div class="featured-research-idx-row">
            <span class="featured-research-num">${escapeHTML(r.num)}</span>
            <span class="featured-research-domain">${escapeHTML(r.domain)}</span>
          </div>
          <div class="featured-research-venue">${escapeHTML(r.venue)}</div>
          <div><span class="${statusCls}">${escapeHTML(r.status)}</span></div>
          ${r.doi ? `<div class="featured-research-doi">DOI: ${escapeHTML(r.doi)}</div>` : ''}
        </div>
        <div class="featured-research-body${!r.figure ? ' featured-research-body--wide' : ''}">
          <h3 class="featured-research-title">${escapeHTML(r.title)}</h3>
          <p class="featured-research-abstract">${escapeHTML(r.abstract)}</p>
          <p class="featured-research-method"><strong>Methodology</strong>${escapeHTML(r.methodology)}</p>
          <div class="featured-research-models">
            ${(r.models || []).map(m => `<span class="stack-tag">${escapeHTML(m)}</span>`).join('')}
          </div>
          <div class="featured-research-actions">
            ${linkHTML}
            ${citeBtn}
          </div>
        </div>
        ${figureHTML}
      `;
      resList.appendChild(item);
    });
  }
}

function initDetailsHashExpansion() {
  function expandFromHash() {
    const hash = window.location.hash || '';
    if (hash !== '#coursework' && hash !== '#previousEducation') return;
    const det = document.getElementById(hash.slice(1));
    if (!det || det.tagName !== 'DETAILS') return;
    det.open = true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      document.documentElement.getAttribute('data-reduce-motion') === 'true';
    requestAnimationFrame(() => {
      det.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    });
  }

  expandFromHash();
  window.addEventListener('hashchange', expandFromHash);
}

document.addEventListener('DOMContentLoaded', () => {
  renderNow();
  renderSkills();
  renderResearch();
  renderUpcomingResearch();
  initResearchSearch();
  renderProjects();
  renderBlog();
  renderHomeHighlights();
  renderPipelineExplorer();
  renderEducation();
  initDetailsHashExpansion();
  renderExperience();
  renderCerts();
  renderReferences();
  renderContact();
  initProjectModal();
  initVideoFacades();
  initBlogModal();
  initCertModal();
  initBibtexModal();
  initCommandPalette();
  if (typeof window.initScrollReveals === 'function') window.initScrollReveals();
  if (typeof window.initTactileMotion === 'function') window.initTactileMotion();
});
