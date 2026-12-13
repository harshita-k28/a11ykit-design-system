/* ==========================================================================
   A11yKit · theme.js
   --------------------------------------------------------------------------
   Lets the user pick Light, Dark, High contrast, or System (follow the OS).

   Loaded in <head> WITHOUT defer, on purpose: it applies the saved theme
   before the page is painted. If it ran later, the page would flash in the
   wrong theme first. A bright white flash is painful for people who chose
   dark mode because of light sensitivity or migraines.

   The switcher is a native radio group, so keyboard support (arrow keys)
   and screen reader announcements need no extra code here.

   Without JavaScript, the switcher stays hidden (a control that does
   nothing is worse than no control) and the CSS still follows the OS
   setting through prefers-color-scheme and prefers-contrast.
   ========================================================================== */
(function () {
  const STORAGE_KEY = 'a11ykit-theme';
  const THEMES = ['system', 'light', 'dark', 'high-contrast'];
  const root = document.documentElement;

  // localStorage can throw (private browsing, blocked storage), so wrap it.
  function getSavedTheme() {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return THEMES.includes(value) ? value : 'system';
    } catch (error) {
      return 'system';
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (error) {
      /* Not saving is fine: the theme still applies for this visit. */
    }
  }

  // "system" means: remove data-theme so tokens.css follows the OS.
  function applyTheme(theme) {
    if (theme === 'system') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', theme);
    }
  }

  // 1) Runs right away, before paint.
  const savedTheme = getSavedTheme();
  applyTheme(savedTheme);

  // 2) Wire up the switcher once the HTML exists.
  document.addEventListener('DOMContentLoaded', function () {
    const switcher = document.querySelector('[data-theme-switcher]');
    if (!switcher) return;

    const current = switcher.querySelector('input[value="' + savedTheme + '"]');
    if (current) current.checked = true;

    switcher.hidden = false;

    switcher.addEventListener('change', function (event) {
      if (event.target.name !== 'theme') return;
      applyTheme(event.target.value);
      saveTheme(event.target.value);
    });
  });
})();
