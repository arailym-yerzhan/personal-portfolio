/**
 * NavBar — mobile menu (FR-02, AC-02.2) and current-section highlight.
 * The menu markup lives in index.html; this module only adds behaviour.
 */
const DESKTOP_QUERY = '(min-width: 860px)';

export function initNavBar({ header, toggle, menu, getLabels }) {
  const links = [...menu.querySelectorAll('a[href^="#"]')];
  const desktop = window.matchMedia(DESKTOP_QUERY);

  const focusables = () =>
    [toggle, ...menu.querySelectorAll('a[href], button:not([disabled])')].filter(
      (node) => node.offsetParent !== null,
    );

  function setOpen(open, { returnFocus = false } = {}) {
    const labels = getLabels();
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? labels.menuClose : labels.menuOpen);
    menu.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    if (open) links[0]?.focus();
    else if (returnFocus) toggle.focus();
  }

  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  toggle.addEventListener('click', () => setOpen(!isOpen()));

  // Choosing a link closes the menu (AC-02.2).
  links.forEach((link) => link.addEventListener('click', () => isOpen() && setOpen(false)));

  // Escape closes; Tab stays inside the open menu.
  menu.parentElement.addEventListener('keydown', (event) => {
    if (!isOpen()) return;
    if (event.key === 'Escape') {
      setOpen(false, { returnFocus: true });
      return;
    }
    if (event.key !== 'Tab') return;
    const items = focusables();
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  desktop.addEventListener('change', (event) => event.matches && isOpen() && setOpen(false));

  // Solid header after the hero starts scrolling away.
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Highlight the link of the section in view.
  const sections = links
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((link) => {
            const match = link.getAttribute('href') === `#${entry.target.id}`;
            if (match) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
          });
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((section) => observer.observe(section));
  }

  return { refreshLabels: () => setOpen(isOpen()) };
}
