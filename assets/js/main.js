/**
 * main — bootstraps the page: language → content → render → behaviour.
 */
import { getInitialLanguage, saveLanguage, loadContent, ENABLED } from './i18n.js';
import { render } from './renderer.js';
import { initNavBar } from './components/nav-bar.js';
import { initLanguageSwitcher } from './components/language-switcher.js';
import { initProjectFilter } from './components/project-filter.js';

let content = null;
let latestRequest = 0;

/**
 * Texts change length between languages, so the page height changes.
 * Keep the section the reader is looking at in the same place on screen.
 */
function captureReadingPosition() {
  const header = document.querySelector('.site-header').offsetHeight;
  const sections = [...document.querySelectorAll('main > section')];
  const current = sections.filter((s) => s.getBoundingClientRect().top <= header + 1).pop();
  return current ? { id: current.id || null, node: current, top: current.getBoundingClientRect().top } : null;
}

function restoreReadingPosition(position) {
  if (!position || window.scrollY === 0) return;
  const delta = position.node.getBoundingClientRect().top - position.top;
  if (delta !== 0) window.scrollTo({ top: window.scrollY + delta, behavior: 'instant' });
}

/** Re-renders the whole page in place: no reload, filter and scroll position kept. */
async function showLanguage(lang) {
  const request = ++latestRequest;
  const next = await loadContent(lang);
  if (request !== latestRequest) return; // a newer click already won
  const position = captureReadingPosition();
  content = next;
  render(content);
  restoreReadingPosition(position);
  filter.reapply();
  nav.refreshLabels();
}

const nav = initNavBar({
  header: document.querySelector('.site-header'),
  toggle: document.getElementById('menu-toggle'),
  menu: document.getElementById('site-menu'),
  getLabels: () => content?.ui.nav ?? { menuOpen: 'Open menu', menuClose: 'Close menu' },
});

const filter = initProjectFilter({
  group: document.getElementById('project-filter'),
  grid: document.getElementById('project-grid'),
  status: document.getElementById('project-status'),
  getUi: () => content.ui.projects,
});

async function start() {
  document.documentElement.classList.add('js');
  const lang = getInitialLanguage();
  try {
    await showLanguage(lang);
  } catch (error) {
    // Content could not load (e.g. the page was opened from the file system).
    document.documentElement.classList.add('content-error');
    console.error(error);
    return;
  }
  initLanguageSwitcher(document.getElementById('language-switcher'), {
    current: lang,
    enabled: ENABLED,
    comingSoon: content.ui.nav.comingSoon,
    onChange: (code) => {
      saveLanguage(code);
      showLanguage(code);
    },
  });
}

start();
