import { el } from './dom.js';

/**
 * TagList — a row of labelled tags (skills, project technologies).
 * @param {string[]} items
 * @param {string} [label] accessible name for the list
 */
export function TagList(items, label) {
  return el(
    'ul',
    { class: 'tag-list', 'aria-label': label || null },
    items.map((item) => el('li', { class: 'tag', text: item })),
  );
}
