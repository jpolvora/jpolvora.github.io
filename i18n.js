/**
 * i18n.js — Internationalisation module for jpolvora.github.io (v3.0)
 *
 * Supports: pt (default), en, es
 * Detection: localStorage → Brazil timezone ('pt') → navigator.languages → 'pt'
 * Usage in HTML:  <span data-i18n="key">fallback</span>
 * Usage in JS:    window.t('key')   // returns translated string
 */

const SUPPORTED_LANGS = ['pt', 'en', 'es'];
const DEFAULT_LANG    = 'pt';
const STORAGE_KEY     = 'portfolio-lang';

const LOCALE_MAP = { pt: 'pt-BR', en: 'en-US', es: 'es-ES' };

const BRAZIL_TIMEZONES = new Set([
  'America/Sao_Paulo',
  'America/Campo_Grande',
  'America/Cuiaba',
  'America/Manaus',
  'America/Belem',
  'America/Fortaleza',
  'America/Recife',
  'America/Bahia',
  'America/Maceio',
  'America/Araguaina',
  'America/Santarem',
  'America/Porto_Velho',
  'America/Boa_Vista',
  'America/Rio_Branco',
  'America/Eirunepe',
  'America/Noronha',
  'Brazil/East',
  'Brazil/West',
  'Brazil/Acre',
  'Brazil/DeNoronha'
]);

let currentLang   = DEFAULT_LANG;
let translations  = {};

// ─── Detection ──────────────────────────────────────────────
function normalizeLang(code) {
  if (!code) return null;
  const base = code.slice(0, 2).toLowerCase();
  return SUPPORTED_LANGS.includes(base) ? base : null;
}

function isBrazilTimezone() {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return Boolean(tz && BRAZIL_TIMEZONES.has(tz));
  } catch (e) {
    return false;
  }
}

function detectLanguage() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored && SUPPORTED_LANGS.includes(stored)) return stored;

  if (isBrazilTimezone()) return 'pt';

  const candidates = [
    ...(navigator.languages || []),
    navigator.language,
    navigator.userLanguage
  ];

  for (const raw of candidates) {
    const match = normalizeLang(raw);
    if (match) return match;
  }

  return DEFAULT_LANG;
}

// ─── Translate helper ───────────────────────────────────────
window.t = function t(key) {
  const lang = translations[currentLang];
  if (lang && lang[key]) return lang[key];

  const fallback = translations[DEFAULT_LANG];
  if (fallback && fallback[key]) return fallback[key];

  return key;
};

window.getLocale = function getLocale() {
  return LOCALE_MAP[currentLang] || LOCALE_MAP[DEFAULT_LANG];
};

// ─── SEO meta updates ───────────────────────────────────────
function updateMetaTags() {
  document.title = window.t('meta.title');

  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute('content', window.t('meta.description'));

  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', window.t('meta.title'));

  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', window.t('meta.ogDescription'));

  const twTitle = document.querySelector('meta[name="twitter:title"]');
  if (twTitle) twTitle.setAttribute('content', window.t('meta.title'));

  const twDesc = document.querySelector('meta[name="twitter:description"]');
  if (twDesc) twDesc.setAttribute('content', window.t('meta.ogDescription'));

  const keywords = document.querySelector('meta[name="keywords"]');
  if (keywords) keywords.setAttribute('content', window.t('meta.keywords'));
}

// ─── Apply translations to DOM ──────────────────────────────
function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = window.t(key);

    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = val;
    } else {
      el.textContent = val;
    }
  });

  document.documentElement.lang = LOCALE_MAP[currentLang] || LOCALE_MAP[DEFAULT_LANG];

  const nav = document.querySelector('.profile-nav');
  if (nav) nav.setAttribute('aria-label', window.t('nav.label'));

  const langSelector = document.getElementById('lang-selector');
  if (langSelector) langSelector.setAttribute('aria-label', window.t('lang.selector'));

  const scrollBtn = document.getElementById('scroll-to-top') || document.getElementById('toTop');
  if (scrollBtn) {
    scrollBtn.setAttribute('aria-label', window.t('btn.scrollTop'));
    scrollBtn.setAttribute('title', window.t('btn.scrollTop'));
  }

  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.setAttribute('aria-label', window.t('btn.themeToggle'));
    themeToggle.setAttribute('title', window.t('btn.themeToggle'));
  }

  updateMetaTags();
}

// ─── Selector UI ────────────────────────────────────────────
function initSelector() {
  const container = document.getElementById('lang-selector');
  if (!container) return;

  container.querySelectorAll('.lang-btn').forEach(btn => {
    const lang = btn.getAttribute('data-lang');
    const isActive = lang === currentLang;
    btn.classList.toggle('active', isActive);
    btn.classList.toggle('is-on', isActive);

    btn.addEventListener('click', () => {
      if (lang === currentLang) return;
      setLanguage(lang);
    });
  });
}

function updateSelectorUI() {
  const container = document.getElementById('lang-selector');
  if (!container) return;
  container.querySelectorAll('.lang-btn').forEach(btn => {
    const isActive = btn.getAttribute('data-lang') === currentLang;
    btn.classList.toggle('active', isActive);
    btn.classList.toggle('is-on', isActive);
  });
}

// ─── Public API ─────────────────────────────────────────────
function setLanguage(lang) {
  if (!SUPPORTED_LANGS.includes(lang)) return;
  currentLang = lang;
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch (e) {}
  applyTranslations();
  updateSelectorUI();
  window.dispatchEvent(new CustomEvent('i18n:changed', { detail: { lang } }));
}

window.setLanguage  = setLanguage;
window.currentLang  = () => currentLang;

// ─── Init ───────────────────────────────────────────────────
async function initI18n() {
  try {
    const resp = await fetch('translations.json?v=3.7');
    if (resp.ok) translations = await resp.json();
  } catch (e) {
    console.warn('i18n: could not load translations.json', e);
  }

  currentLang = detectLanguage();
  applyTranslations();
  initSelector();
  window.dispatchEvent(new CustomEvent('i18n:ready', { detail: { lang: currentLang } }));
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initI18n);
} else {
  initI18n();
}
