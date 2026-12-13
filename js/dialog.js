/* ==========================================================================
   A11yKit · dialog.js
   --------------------------------------------------------------------------
   The browser's <dialog> does almost everything. This script only:
     1. opens the dialog with showModal() when its trigger is clicked
     2. moves focus back to the trigger when the dialog closes
     3. reports the result in a status message (optional)

   Things we do NOT need to write, because showModal() provides them:
     - trapping focus inside the dialog
     - closing on Escape
     - hiding the rest of the page from screen readers (inert)

   Closing needs no script either: buttons inside <form method="dialog">
   close the dialog and set dialog.returnValue to the button's value.

   Usage:
     <button type="button" data-dialog-open="my-dialog">Open</button>
     <dialog id="my-dialog" data-dialog-status="my-status"> … </dialog>
   ========================================================================== */
(function () {
  const triggers = document.querySelectorAll('[data-dialog-open]');

  triggers.forEach(function (trigger) {
    const dialog = document.getElementById(trigger.dataset.dialogOpen);

    // Very old browser without <dialog>? Leave the trigger hidden.
    if (!dialog || typeof dialog.showModal !== 'function') return;

    // The trigger starts hidden in the HTML, because without JS it would
    // do nothing. Now that we know it works, show it.
    trigger.hidden = false;

    trigger.addEventListener('click', function () {
      dialog.returnValue = '';            // clear the previous result
      dialog.lastTrigger = trigger;       // remember where to return focus
      dialog.showModal();
      // Initial focus: showModal() focuses the element with the autofocus
      // attribute. We put it on "Cancel", the SAFEST choice, so a stray
      // Enter key press can't delete anything.
    });
  });

  document.querySelectorAll('dialog').forEach(function (dialog) {
    dialog.addEventListener('close', function () {
      // Return focus to the button that opened the dialog. Without this,
      // keyboard and screen reader users can be dropped at the top of the
      // page and lose their place (WCAG 2.4.3 Focus Order). Modern
      // browsers usually do this already; doing it ourselves guarantees it.
      if (dialog.lastTrigger) dialog.lastTrigger.focus();

      // Optional: tell the user what happened, in a role="status" region.
      const status = document.getElementById(dialog.dataset.dialogStatus || '');
      if (!status) return;

      const messages = {
        confirm: dialog.dataset.messageConfirm,
        cancel: dialog.dataset.messageCancel
      };
      // Escape gives an empty returnValue, which we treat as "cancel".
      const text = dialog.returnValue === 'confirm' ? messages.confirm : messages.cancel;

      // Empty the region first, then fill it a moment later. Setting the
      // same text twice in a row isn't a "change", so it wouldn't be
      // announced the second time.
      status.textContent = '';
      setTimeout(function () {
        status.textContent = text || '';
      }, 100);
    });
  });
})();
