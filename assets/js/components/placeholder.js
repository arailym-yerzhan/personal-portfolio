import { el } from './dom.js';

/**
 * Placeholder — visible marker for data the owner has not supplied yet
 * (Task 01 C-03, Task 02 §5). Never invents content.
 * @param {string} label e.g. "to be added"
 */
export function Placeholder(label) {
  return el('span', { class: 'placeholder', text: `[${label}]` });
}
