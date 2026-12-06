/**
 * renderer — builds the data-driven sections from content JSON (Task 03 §5, NFR-07).
 * Adding a project = adding one entry to content/en.json → projects (AC-10.1).
 */
import { el } from './components/dom.js';
import { PathChapter } from './components/path-chapter.js';
import { ProjectCard } from './components/project-card.js';
import { Placeholder } from './components/placeholder.js';
import { ContactLinks } from './components/contact-links.js';

/** Reads "ui.hero.intro" style paths. */
function lookup(source, path) {
  return path.split('.').reduce((value, key) => (value == null ? undefined : value[key]), source);
}

/** Static text in index.html: data-i18n="path" and data-i18n-aria="path". */
function renderStaticText(content) {
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const value = lookup(content, node.dataset.i18n);
    if (typeof value === 'string') node.textContent = value;
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((node) => {
    const value = lookup(content, node.dataset.i18nAria);
    if (typeof value === 'string') node.setAttribute('aria-label', value);
  });
}

function renderSkills(skills, ui) {
  const groups = skills.groups.map((group) =>
    el('div', { class: 'skill-group' }, [
      el('h3', { class: 'eyebrow skill-group__label', text: group.label }),
      el('ul', { class: 'skill-group__list' }, group.items.map((item) => el('li', { text: item }))),
    ]),
  );
  const languages = el('div', { class: 'skill-group' }, [
    el('h3', { class: 'eyebrow skill-group__label', text: ui.skills.languagesLabel }),
    el(
      'ul',
      { class: 'language-list' },
      skills.languages.map((language) =>
        el('li', { class: 'language-list__item' }, [
          el('span', { text: language.name }),
          el('span', { class: 'language-list__level', text: language.level }),
        ]),
      ),
    ),
  ]);
  return [...groups, languages];
}

function renderNextSteps(steps, ui) {
  return steps.map((step) => {
    const parts = [step.text];
    if ('detail' in step) {
      parts.push(' ', step.detail ? step.detail : Placeholder(`${step.detailLabel} ${ui.placeholder}`));
    }
    return el('li', {}, parts);
  });
}

export function render(content) {
  const { ui } = content;

  document.documentElement.lang = content.meta.lang;
  document.title = content.meta.title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', content.meta.description);

  renderStaticText(content);

  document.getElementById('path-list').replaceChildren(...content.path.map(PathChapter));
  document.getElementById('skills-groups').replaceChildren(...renderSkills(content.skills, ui));
  document
    .getElementById('project-grid')
    .replaceChildren(...content.projects.map((project) => ProjectCard(project, ui.projects)));
  document
    .getElementById('beyond-interests')
    .replaceChildren(...content.beyond.interests.map((interest) => el('li', { text: interest })));
  document.getElementById('beyond-next').replaceChildren(...renderNextSteps(content.beyond.nextSteps, ui));
  document
    .getElementById('contact-links')
    .replaceChildren(ContactLinks(content.contact, ui.contact, ui.projects.linkSuffix));
}
