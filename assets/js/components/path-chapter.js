import { el } from './dom.js';

/**
 * PathChapter — one chapter of "The path" (education / volunteering).
 * The coloured band carries the line pattern of the organisation;
 * the emblem sits on it in a medallion (design concept "Three Lines").
 * @param {Object} chapter item from content.path
 */
const BAND_PATTERN = { bil: 'pages', kbtu: 'colonnade', samgau: 'ascent' };

export function PathChapter(chapter) {
  const highlights = chapter.highlights.length
    ? el(
        'ul',
        { class: 'chapter__highlights', id: chapter.highlightsId || null },
        chapter.highlights.map((h) =>
          el('li', { class: 'chapter__highlight' }, [
            el('span', { class: 'chapter__highlight-year', text: h.year }),
            el('span', {}, [el('strong', { text: h.result }), ` — ${h.event}`]),
          ]),
        ),
      )
    : null;

  return el('article', { class: `chapter chapter--${chapter.theme}`, id: chapter.id }, [
    el('div', { class: `chapter__band pattern pattern--${BAND_PATTERN[chapter.theme]}`, 'aria-hidden': 'true' }),
    // The circle is a wrapper: a rounded <img> would also clip the emblem itself.
    el('span', { class: 'chapter__medallion' }, [
      el('img', {
        src: chapter.emblem.src,
        alt: chapter.emblem.alt,
        width: 120,
        height: 120,
        loading: 'lazy',
        decoding: 'async',
      }),
    ]),
    el('div', { class: 'chapter__body' }, [
      el('p', { class: 'eyebrow chapter__label', text: `${chapter.label} · ${chapter.years}` }),
      el('h3', { class: 'chapter__title', text: chapter.title }),
      chapter.text ? el('p', { class: 'chapter__text', text: chapter.text }) : null,
      highlights,
    ]),
  ]);
}
