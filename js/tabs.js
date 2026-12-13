/* ==========================================================================
   A11yKit · tabs.js
   --------------------------------------------------------------------------
   Follows the WAI-ARIA Authoring Practices "Tabs" pattern.

   KEYBOARD MODEL ("roving tabindex")
     The whole tab row is ONE stop in the Tab order:
       - Tab        moves into the row, onto the selected tab
       - ← / →      move between tabs (and select them)
       - Home / End jump to the first / last tab
       - Tab again  leaves the row and moves into the open panel
     Only the selected tab has tabindex="0"; the others have tabindex="-1"
     so Tab skips them. This matches tabs in desktop apps, which is what
     screen reader users expect when they hear "tab, 1 of 3".

   Selection follows focus (automatic activation) because our panels are
   already in the page and show instantly. If a panel had to load data,
   you'd make the user press Enter instead, so arrowing past a tab doesn't
   trigger a slow load.
   ========================================================================== */
(function () {
  document.querySelectorAll('[data-tabs]').forEach(function (root) {
    const tablist = root.querySelector('[role="tablist"]');
    const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
    const panels = tabs.map(function (tab) {
      return document.getElementById(tab.getAttribute('aria-controls'));
    });
    if (!tablist || !tabs.length || panels.includes(null)) return;

    function selectTab(newTab, moveFocus) {
      tabs.forEach(function (tab, index) {
        const isSelected = tab === newTab;
        // State goes on ARIA attributes, which screen readers read AND
        // our CSS styles from: one source of truth.
        tab.setAttribute('aria-selected', String(isSelected));
        tab.tabIndex = isSelected ? 0 : -1;
        panels[index].hidden = !isSelected;
      });
      if (moveFocus) newTab.focus();
    }

    // Switch from "everything visible" (no-JS) to tab mode.
    root.classList.add('is-enhanced');
    const initial = tabs.find(function (tab) {
      return tab.getAttribute('aria-selected') === 'true';
    }) || tabs[0];
    selectTab(initial, false);

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        selectTab(tab, true);
      });
    });

    tablist.addEventListener('keydown', function (event) {
      const current = tabs.indexOf(document.activeElement);
      if (current === -1) return;

      const last = tabs.length - 1;
      let next;

      switch (event.key) {
        case 'ArrowRight': next = current === last ? 0 : current + 1; break;  // wraps around
        case 'ArrowLeft':  next = current === 0 ? last : current - 1; break;
        case 'Home':       next = 0; break;
        case 'End':        next = last; break;
        default: return;  // let every other key do its normal job
      }

      event.preventDefault();  // stop arrow keys from scrolling the page
      selectTab(tabs[next], true);
    });
  });
})();
