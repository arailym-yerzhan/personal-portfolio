/**
 * ProjectFilter — show or hide project cards by category (FR-07, AC-05.3).
 * Buttons use aria-pressed; a polite live region announces the result.
 */
export function initProjectFilter({ group, grid, status, getUi }) {
  const buttons = [...group.querySelectorAll('button[data-filter]')];
  let active = 'all';

  function apply(filter) {
    active = filter;
    const cards = [...grid.querySelectorAll('[data-category]')];
    let shown = 0;
    cards.forEach((card) => {
      const visible = filter === 'all' || card.dataset.category === filter;
      card.hidden = !visible;
      if (visible) shown += 1;
    });
    buttons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
    grid.dataset.filter = filter;
    status.textContent = getUi()
      .status.replace('{count}', String(shown))
      .replace('{total}', String(cards.length));
  }

  buttons.forEach((button) => button.addEventListener('click', () => apply(button.dataset.filter)));

  // Re-apply after the grid is re-rendered (e.g. language change).
  return { reapply: () => apply(active) };
}
