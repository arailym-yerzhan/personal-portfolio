import { el, externalLink } from './dom.js';

/**
 * ContactLinks — email and GitHub (FR-11).
 * The address is stored in two parts and joined only in the browser,
 * so simple scrapers reading the HTML do not find it (Task 02 §4).
 * No phone, address or CV (Task 02 §2; owner has no CV yet).
 */
export function ContactLinks(contact, ui, linkSuffix) {
  const email = `${contact.emailUser}@${contact.emailDomain}`;
  return el('div', { class: 'contact__links' }, [
    el('a', { class: 'button button--sand', href: `mailto:${email}`, text: email }),
    externalLink(contact.github, `${ui.github} · ${contact.githubHandle}`, linkSuffix, 'button button--ghost-light'),
  ]);
}
