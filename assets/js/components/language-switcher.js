/**
 * LanguageSwitcher — EN / KZ / RU buttons.
 * Languages not yet approved by the owner stay visible but disabled
 * (Task 01 E-04: only English ships in release 1).
 */
export function initLanguageSwitcher(container, { current, enabled, onChange, comingSoon }) {
  const buttons = [...container.querySelectorAll('button[data-lang]')];

  function update(active) {
    buttons.forEach((button) => {
      const code = button.dataset.lang;
      const isEnabled = enabled.includes(code);
      button.setAttribute('aria-pressed', String(code === active));
      button.disabled = !isEnabled;
      button.title = isEnabled ? '' : `${button.textContent.trim()} — ${comingSoon}`;
    });
  }

  buttons.forEach((button) =>
    button.addEventListener('click', () => {
      const code = button.dataset.lang;
      if (!enabled.includes(code)) return;
      update(code);
      onChange(code);
    }),
  );

  update(current);
}
