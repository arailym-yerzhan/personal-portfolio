import { el, externalLink } from './dom.js';
import { TagList } from './tag-list.js';

/**
 * ProjectCard — screenshot, title, role line, description, technologies, link.
 * `project.layout` ("tall" | "wide" | "feature") only changes the grid placement in CSS.
 * @param {Object} project item from content.projects
 * @param {Object} ui content.ui.projects strings
 */
export function ProjectCard(project, ui) {
  const titleId = `project-${project.id}-title`;

  const media = el('div', { class: 'project__media' }, [
    el('img', {
      src: project.image.src,
      alt: project.image.alt,
      width: project.image.width,
      height: project.image.height,
      loading: 'lazy',
      decoding: 'async',
    }),
  ]);

  const body = el('div', { class: 'project__body' }, [
    el('div', { class: 'project__head' }, [
      el('h3', { class: 'project__title', id: titleId, text: project.title }),
      el('span', { class: 'project__number', 'aria-hidden': 'true', text: project.number }),
    ]),
    project.subtitle ? el('p', { class: 'project__subtitle', text: project.subtitle }) : null,
    el('p', { class: 'project__meta', text: project.meta }),
    el('p', { class: 'project__description', text: project.description }),
    TagList(project.tech, `${project.title} — ${ui.techLabel}`),
    project.link ? externalLink(project.link.url, `${project.link.label} →`, ui.linkSuffix, 'link project__link') : null,
  ]);

  return el(
    'article',
    {
      class: `project project--${project.layout}`,
      'aria-labelledby': titleId,
      dataset: { category: project.category },
    },
    project.layout === 'feature' ? [body, media] : [media, body],
  );
}
