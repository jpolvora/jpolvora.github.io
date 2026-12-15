// Frontend Application Logic for Jone Polvora Portfolio — page2 A/B variant.
// Differences vs app.js (current page, untouched): dataLoaded guards so the
// pre-rendered repo fallback is never wiped by an early i18n:changed render,
// escaped repo fields, clear-filters action, and the inquiry (mailto) form.

const LANGUAGE_COLORS = {
  'C#': '#178600',
  'JavaScript': '#f1e05a',
  'TypeScript': '#3178c6',
  'CSS': '#563d7c',
  'HTML': '#e34c26',
  'Python': '#3572a5',
  'Shell': '#89e051',
  'PowerShell': '#012456',
  'Java': '#b07219',
  'PHP': '#4f5d95',
  'Ruby': '#701516',
  'C++': '#f34b7d',
  'C': '#555555',
  'Go': '#00ADD8',
  'Kotlin': '#A97BFF',
  'Swift': '#F05138'
};

const DEFAULT_LANG_COLOR = '#64748b';

let state = {
  pinnedProjects: [],
  projects: [],
  filteredProjects: [],
  stats: {},
  updatedAt: null,
  activeFilter: 'all',
  searchQuery: '',
  isCollapsed: true,
  dataLoaded: false
};

// DOM Elements
const searchInput = document.getElementById('repoSearch');
const facetsContainer = document.getElementById('facets');
const repoGrid = document.getElementById('repoGrid');
const repoEmpty = document.getElementById('repoEmpty');
const repoMoreBtn = document.getElementById('repoMore');
const heroReposCount = document.getElementById('hero-repos-count');
const languagesBox = document.getElementById('languages-box');
const languagesBar = document.getElementById('languages-bar-container');
const languagesLegend = document.getElementById('languages-legend-container');
const lastUpdatedDate = document.getElementById('last-updated-date');
const currentFocusGrid = document.getElementById('current-focus-grid');
const toTopBtn = document.getElementById('toTop');
const themeToggleBtn = document.getElementById('themeToggle');

function translate(key) {
  return typeof window.t === 'function' ? window.t(key) : key;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getDateLocale() {
  return typeof window.getLocale === 'function' ? window.getLocale() : 'pt-BR';
}

function initApp() {
  setupThemeToggle();
  setupScrollToTop();
  setupEventListeners();
  setupInquiryForm();
  window.addEventListener('i18n:ready', fetchProjectsData, { once: true });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

window.addEventListener('i18n:changed', () => {
  renderStats();
  renderPinnedProjects();
  renderFacets();
  renderProjects();
  updateRepoMoreButton();
});

// ─── Theme Management ──────────────────────────────────────────
function setupThemeToggle() {
  if (!themeToggleBtn) return;
  
  themeToggleBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('jp-theme', next);
    } catch (e) {}
  });
}

// ─── Scroll to Top Button ──────────────────────────────────────
function setupScrollToTop() {
  if (!toTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 350) {
      toTopBtn.classList.add('is-visible');
    } else {
      toTopBtn.classList.remove('is-visible');
    }
  }, { passive: true });

  toTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ─── Event Listeners ───────────────────────────────────────────
function setupEventListeners() {
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value.toLowerCase().trim();
      filterAndRenderProjects();
    });
  }

  if (repoMoreBtn) {
    repoMoreBtn.addEventListener('click', () => {
      state.isCollapsed = !state.isCollapsed;
      if (repoGrid) {
        repoGrid.classList.toggle('is-collapsed', state.isCollapsed);
      }
      updateRepoMoreButton();
    });
  }
}

function updateRepoMoreButton() {
  if (!repoMoreBtn || !state.dataLoaded) return;
  
  const span = repoMoreBtn.querySelector('span');
  if (!span) return;

  if (state.searchQuery || state.activeFilter !== 'all') {
    repoMoreBtn.style.display = 'none';
  } else {
    repoMoreBtn.style.display = 'inline-flex';
    const total = state.projects.length;
    if (state.isCollapsed) {
      span.textContent = `${translate('work.seeAll')} (${total})`;
    } else {
      span.textContent = translate('work.showLess');
    }
  }
}

// ─── Fetch Projects Data ───────────────────────────────────────
async function fetchProjectsData() {
  try {
    const response = await fetch('projects.json');
    if (!response.ok) {
      throw new Error(translate('projects.fetchError'));
    }
    const data = await response.json();

    state.pinnedProjects = data.pinnedProjects || [];
    state.projects = data.projects || [];
    state.filteredProjects = [...state.projects];
    state.stats = data.stats || { totalRepos: 0, totalStars: 0, languages: {} };
    state.updatedAt = data.updatedAt;
    state.dataLoaded = true;

    renderStats();
    renderPinnedProjects();
    renderFacets();
    renderProjects();
    updateRepoMoreButton();
  } catch (error) {
    console.error('Erro ao carregar dados:', error);
    // Keep the pre-rendered fallback cards in #repoGrid: a failed refresh
    // must never wipe the grid into an empty dead-end, and must not raise
    // an alarm banner while those fallback cards are already on screen.
    const repoError = document.getElementById('repoError');
    const hasFallbackCards = repoGrid && repoGrid.querySelector('.repo');
    if (repoError && !hasFallbackCards) {
      repoError.innerHTML = `<b>${escapeHtml(translate('work.loadError'))}</b>`;
      repoError.hidden = false;
    }
  }
}

// ─── Render Stats & Language Bar ───────────────────────────────
function renderStats() {
  if (!state.dataLoaded) return;
  const totalCount = state.stats.totalRepos || state.projects.length;
  if (heroReposCount) {
    heroReposCount.textContent = totalCount;
  }

  if (state.updatedAt && lastUpdatedDate) {
    const date = new Date(state.updatedAt);
    lastUpdatedDate.textContent = date.toLocaleDateString(getDateLocale(), {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  }

  const languages = state.stats.languages || {};
  const sortedLangs = Object.entries(languages)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  if (sortedLangs.length > 0 && languagesBox && languagesBar && languagesLegend) {
    languagesBox.style.display = 'block';
    languagesBar.innerHTML = '';
    languagesLegend.innerHTML = '';

    sortedLangs.forEach(([lang, percent]) => {
      const color = LANGUAGE_COLORS[lang] || DEFAULT_LANG_COLOR;

      const segment = document.createElement('span');
      segment.className = 'mix-seg';
      segment.style.width = `${percent}%`;
      segment.style.backgroundColor = color;
      segment.title = `${lang}: ${percent}%`;
      languagesBar.appendChild(segment);

      const legendItem = document.createElement('li');
      legendItem.innerHTML = `
        <i class="dot" style="background-color: ${color}"></i>
        <span>${lang}</span>
        <b>${percent}%</b>
      `;
      languagesLegend.appendChild(legendItem);
    });
  }
}

// ─── Render Pinned Projects (GitHub profile pins) ──────────────
// Mirrors the projects pinned on the GitHub profile (projects.json ->
// pinnedProjects, in pin order). Keeps the static fallback cards in
// index.html when no pinned data is available.
function renderPinnedProjects() {
  if (!currentFocusGrid || !state.pinnedProjects || state.pinnedProjects.length === 0) return;

  const arrowSvg = '<svg class="ico" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M9 7h8v8"/></svg>';
  const starSvg = '<svg class="ico" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-5-4.87 6.91-1.01L12 2Z"/></svg>';

  currentFocusGrid.innerHTML = '';

  state.pinnedProjects.forEach(project => {
    const card = document.createElement('article');
    card.className = 'card feat';

    const top = document.createElement('div');
    top.className = 'feat-top';

    if (project.label) {
      const labelChip = document.createElement('span');
      labelChip.className = 'chip chip-accent';
      labelChip.textContent = project.label;
      top.appendChild(labelChip);
    }

    const lang = project.primaryLanguage || 'Other';
    const langChip = document.createElement('span');
    langChip.className = 'chip';
    const dot = document.createElement('i');
    dot.className = `dot mix-${lang.toLowerCase().replace(/[^a-z0-9]/g, '')}`;
    langChip.appendChild(dot);
    langChip.appendChild(document.createTextNode(lang));
    top.appendChild(langChip);
    card.appendChild(top);

    const heading = document.createElement('h3');
    const titleLink = document.createElement('a');
    titleLink.href = project.url;
    titleLink.target = '_blank';
    titleLink.rel = 'noopener noreferrer';
    titleLink.textContent = project.name;
    heading.appendChild(titleLink);
    card.appendChild(heading);

    const desc = document.createElement('p');
    desc.textContent = project.description || translate('projects.noDesc');
    card.appendChild(desc);

    const foot = document.createElement('div');
    foot.className = 'feat-foot';

    const githubLink = document.createElement('a');
    githubLink.className = 'link-out';
    githubLink.href = project.url;
    githubLink.target = '_blank';
    githubLink.rel = 'noopener noreferrer';
    githubLink.innerHTML = `GitHub ${arrowSvg}`;
    foot.appendChild(githubLink);

    if (project.homepageUrl && !project.homepageUrl.includes('github.com')) {
      const demoLink = document.createElement('a');
      demoLink.className = 'link-out';
      demoLink.href = project.homepageUrl;
      demoLink.target = '_blank';
      demoLink.rel = 'noopener noreferrer';
      demoLink.innerHTML = `Demo ${arrowSvg}`;
      foot.appendChild(demoLink);
    }

    if (project.stargazerCount > 0) {
      const stars = document.createElement('span');
      stars.className = 'feat-date';
      stars.innerHTML = `${starSvg} ${project.stargazerCount}`;
      foot.appendChild(stars);
    }

    card.appendChild(foot);
    currentFocusGrid.appendChild(card);
  });
}

// ─── Render Facets (Filters) ───────────────────────────────────
function renderFacets() {
  if (!facetsContainer || !state.dataLoaded) return;
  facetsContainer.innerHTML = '';

  const langCounts = {};
  state.projects.forEach(p => {
    const lang = p.primaryLanguage || 'Other';
    langCounts[lang] = (langCounts[lang] || 0) + 1;
  });

  const sortedLangs = Object.entries(langCounts)
    .sort((a, b) => b[1] - a[1]);

  // All button
  const allBtn = document.createElement('button');
  allBtn.type = 'button';
  allBtn.className = `facet ${state.activeFilter === 'all' ? 'is-on' : ''}`;
  allBtn.setAttribute('data-facet', 'all');
  allBtn.innerHTML = `${translate('filters.all')} <b>${state.projects.length}</b>`;
  allBtn.addEventListener('click', () => {
    state.activeFilter = 'all';
    filterAndRenderProjects();
  });
  facetsContainer.appendChild(allBtn);

  // Individual language buttons
  sortedLangs.forEach(([lang, count]) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `facet ${state.activeFilter.toLowerCase() === lang.toLowerCase() ? 'is-on' : ''}`;
    btn.setAttribute('data-facet', lang.toLowerCase());

    const dotClass = `mix-${lang.toLowerCase().replace(/[^a-z0-9]/g, '')}`;
    btn.innerHTML = `
      <i class="dot ${dotClass}"></i>
      <span>${lang}</span>
      <b>${count}</b>
    `;

    btn.addEventListener('click', () => {
      state.activeFilter = lang.toLowerCase();
      filterAndRenderProjects();
    });

    facetsContainer.appendChild(btn);
  });
}

// ─── Filter & Render Repositories ──────────────────────────────
function filterAndRenderProjects() {
  const query = state.searchQuery;
  const filter = state.activeFilter.toLowerCase();

  state.filteredProjects = state.projects.filter(project => {
    const matchesFilter = filter === 'all' || 
      (project.primaryLanguage && project.primaryLanguage.toLowerCase() === filter) ||
      (filter === 'other' && !project.primaryLanguage);

    const searchableText = `${project.name} ${project.description || ''} ${(project.topics || []).join(' ')}`.toLowerCase();
    const matchesQuery = !query || searchableText.includes(query);

    return matchesFilter && matchesQuery;
  });

  renderFacets();
  renderProjects();
  updateRepoMoreButton();
}

// The empty state is populated on demand only: in the normal populated
// state its DOM text stays empty (no stray "no projects" message next to
// real cards, for sighted users and text scrapers alike).
function setRepoEmptyVisible(visible) {
  if (!repoEmpty) return;
  if (!visible) {
    repoEmpty.hidden = true;
    repoEmpty.innerHTML = '';
    return;
  }
  repoEmpty.innerHTML = `
    <b>${escapeHtml(translate('work.noProjects'))}</b>
    <span>${escapeHtml(translate('work.noProjectsHint'))}</span>
    <button type="button" class="btn btn-ghost btn-sm" id="repoClearFilters"><span>${escapeHtml(translate('work.clearFilters'))}</span></button>
  `;
  repoEmpty.hidden = false;
}

function renderProjects() {
  // Before projects.json arrives, keep the static fallback cards from
  // index.html visible and never flash the "no projects" empty state.
  if (!repoGrid || !state.dataLoaded) return;

  if (state.filteredProjects.length === 0) {
    repoGrid.innerHTML = '';
    setRepoEmptyVisible(true);
    return;
  }

  setRepoEmptyVisible(false);
  repoGrid.innerHTML = '';

  const isFiltering = state.searchQuery !== '' || state.activeFilter !== 'all';

  state.filteredProjects.forEach((project, index) => {
    const card = document.createElement('article');
    const isExtra = !isFiltering && index >= 12;
    card.className = `card repo ${isExtra ? 'is-extra' : ''}`;
    
    const lang = project.primaryLanguage || 'Other';
    const langClass = `mix-${lang.toLowerCase().replace(/[^a-z0-9]/g, '')}`;
    const desc = escapeHtml(project.description || translate('projects.noDesc'));
    const safeName = escapeHtml(project.name || '');
    const safeLang = escapeHtml(lang);
    const safeUrl = escapeHtml(project.url || '#');
    const safeHome = escapeHtml(project.homepageUrl || '');

    let demoLink = '';
    if (project.homepageUrl && !project.homepageUrl.includes('github.com')) {
      demoLink = `
        <a class="link-out" href="${safeHome}" target="_blank" rel="noopener noreferrer">
          Demo <svg class="ico" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M9 7h8v8"/></svg>
        </a>
      `;
    }

    let starsBadge = '';
    if (project.stargazerCount > 0) {
      starsBadge = `
        <span class="chip" title="${project.stargazerCount} stars">
          <svg class="ico" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-5-4.87 6.91-1.01L12 2Z"/></svg>
          ${project.stargazerCount}
        </span>
      `;
    }

    card.innerHTML = `
      <h3>
        <a href="${safeUrl}" target="_blank" rel="noopener noreferrer">${safeName}</a>
      </h3>
      <p>${desc}</p>
      <div class="repo-foot">
        <span class="chip"><i class="dot ${langClass}"></i>${safeLang}</span>
        ${starsBadge}
        ${demoLink}
      </div>
    `;

    repoGrid.appendChild(card);
  });
}

// ─── Inquiry Form (mailto composer, no backend on GitHub Pages) ──
function setupInquiryForm() {
  const form = document.getElementById('inquiryForm');
  if (!form) return;

  // Offer CTAs preselect the matching request type, then scroll to #contact.
  const typeSelect = document.getElementById('inquiryType');
  document.querySelectorAll('[data-inquiry-type]').forEach(link => {
    link.addEventListener('click', () => {
      if (typeSelect) typeSelect.value = link.getAttribute('data-inquiry-type');
    });
  });

  // Empty-state recovery — event delegation, because the clear button is
  // re-created each time the empty state is populated.
  if (repoEmpty) {
    repoEmpty.addEventListener('click', (e) => {
      if (!e.target.closest('#repoClearFilters')) return;
      state.searchQuery = '';
      state.activeFilter = 'all';
      if (searchInput) searchInput.value = '';
      filterAndRenderProjects();
      if (searchInput) searchInput.focus();
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = (document.getElementById('inquiryName')?.value || '').trim();
    const goal = (document.getElementById('inquiryGoal')?.value || '').trim();
    const message = (document.getElementById('inquiryMsg')?.value || '').trim();
    const typeLabel = typeSelect?.options[typeSelect.selectedIndex]?.text || '';

    const subject = `${translate('inquiry.mailSubject')}: ${typeLabel}`;
    const body = [
      `${translate('inquiry.name')}: ${name}`,
      `${translate('inquiry.type')}: ${typeLabel}`,
      `${translate('inquiry.goal')}: ${goal || '-'}`,
      '',
      `${translate('inquiry.message')}:`,
      message
    ].join('\n');

    window.location.href =
      `mailto:jpolvora@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
