// Run before the first paint, independently of Firebase and study records.
(() => {
  const key = 'studylog-appearance-v1';
  const system = matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;
  const icons = {
    light: 'M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
    dark: 'M21 13A9 9 0 1 1 11 3a8 8 0 0 0 10 10Z',
    system: 'M4 4h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM12 18v3m-4 0h8'
  };
  let choice, endTransition, serial = 0;

  function apply(value, animate = true) {
    choice = Object.hasOwn(icons, value) ? value : 'system';
    const theme = choice === 'system' ? (system.matches ? 'dark' : 'light') : choice;
    if (animate && theme !== root.dataset.theme && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.classList.add('changing-theme');
      clearTimeout(endTransition);
      endTransition = setTimeout(() => root.classList.remove('changing-theme'), 340);
    }
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#10111b' : '#f5f6fb';
    document.querySelectorAll('study-appearance input').forEach(input => {
      input.checked = input.value === choice;
    });
  }

  let saved;
  try { saved = localStorage.getItem(key); } catch {}
  apply(saved, false);
  system.addEventListener('change', () => { if (choice === 'system') apply(choice); });
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) apply(event.newValue);
  });

  customElements.define('study-appearance', class extends HTMLElement {
    connectedCallback() {
      const name = 'appearance-' + ++serial;
      this.setAttribute('role', 'radiogroup');
      this.setAttribute('aria-label', 'Appearance');
      this.innerHTML = Object.entries(icons).map(([value, path]) =>
        `<label><input type="radio" name="${name}" value="${value}" ${choice === value ? 'checked' : ''}>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>
          ${value[0].toUpperCase() + value.slice(1)}</label>`
      ).join('');
      this.onchange = event => {
        apply(event.target.value);
        try { localStorage.setItem(key, choice); } catch { /* Keep this tab usable. */ }
      };
    }
  });
})();
