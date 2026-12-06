/**
 * Tiny DOM helper used by every component.
 * Text is always set with textContent, never innerHTML, so content
 * from the JSON files cannot inject markup (NFR-06).
 *
 * @param {string} tag
 * @param {Object} [attrs] attributes; `class`, `text` and `dataset` are handled specially
 * @param {Array<Node|string|null|false>} [children]
 * @returns {HTMLElement}
 */
export function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === null || value === undefined || value === false) continue;
    if (key === 'class') node.className = value;
    else if (key === 'text') node.textContent = value;
    else if (key === 'dataset') Object.assign(node.dataset, value);
    else node.setAttribute(key, value === true ? '' : String(value));
  }
  for (const child of children) {
    if (child === null || child === undefined || child === false) continue;
    node.append(child);
  }
  return node;
}

/** Opens a link in a new tab safely (NFR-06). */
export function externalLink(url, label, suffix, className = 'link') {
  return el('a', { href: url, class: className, target: '_blank', rel: 'noopener noreferrer' }, [
    label,
    el('span', { class: 'visually-hidden', text: ` ${suffix}` }),
  ]);
}
