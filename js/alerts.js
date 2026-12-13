/* ==========================================================================
   A11yKit · alerts.js
   --------------------------------------------------------------------------
   Puts a message into a live region that ALREADY EXISTS in the page.

     <div class="live-region" role="status" id="demo-status"></div>

     <button type="button"
             data-announce="demo-status"
             data-announce-type="success"
             data-announce-title="Saved"
             data-announce-message="Draft saved at {time}.">
       Save draft
     </button>

   Why not create the <div role="status"> here in JS? Screen readers watch
   live regions that exist when the page loads. A region created together
   with its message is often never announced. So the HTML provides the
   empty container, and this script only changes what's inside it.

   Messages stay until the user clears them or a new one replaces them.
   No auto-dismiss timer: a message that vanishes after 5 seconds may be
   gone before a screen magnifier user pans to it or a slow reader finishes
   it (WCAG 2.2.1 Timing Adjustable).
   ========================================================================== */
(function () {
  const SVG_NS = 'http://www.w3.org/2000/svg';

  // Builds:
  // <div class="alert alert--success">
  //   <svg class="alert__icon" aria-hidden="true"><use href="#icon-success"/></svg>
  //   <div class="alert__content"><strong class="alert__title">Saved</strong> Draft saved…</div>
  // </div>
  function buildAlert(type, title, message) {
    const box = document.createElement('div');
    box.className = 'alert alert--' + type;

    // The icon is decoration. The title text says the same thing in words,
    // so the icon is hidden from screen readers to avoid repetition.
    const icon = document.createElementNS(SVG_NS, 'svg');
    icon.setAttribute('class', 'alert__icon');
    icon.setAttribute('aria-hidden', 'true');
    const use = document.createElementNS(SVG_NS, 'use');
    use.setAttribute('href', '#icon-' + type);
    icon.appendChild(use);

    const content = document.createElement('div');
    content.className = 'alert__content';

    const strong = document.createElement('strong');
    strong.className = 'alert__title';
    strong.textContent = title;

    // textContent, never innerHTML, for message text: it can't inject HTML.
    content.appendChild(strong);
    content.appendChild(document.createTextNode(message));

    box.appendChild(icon);
    box.appendChild(content);
    return box;
  }

  function announce(region, type, title, message) {
    // Empty first, then fill after a short pause, so pressing the same
    // button twice still counts as a change and is announced again.
    region.replaceChildren();
    setTimeout(function () {
      region.appendChild(buildAlert(type, title, message));
    }, 100);
  }

  function currentTime() {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }

  document.querySelectorAll('[data-announce]').forEach(function (button) {
    const region = document.getElementById(button.dataset.announce);
    if (!region) return;

    button.hidden = false;  // hidden in HTML until JS is ready to make it work

    button.addEventListener('click', function () {
      const message = (button.dataset.announceMessage || '').replace('{time}', currentTime());
      announce(region, button.dataset.announceType || 'info', button.dataset.announceTitle || '', message);
    });
  });

  // "Clear messages" empties the listed regions. Removing content is not
  // announced (role="status" and role="alert" only read additions), which
  // is what we want: silence.
  document.querySelectorAll('[data-announce-clear]').forEach(function (button) {
    button.hidden = false;
    button.addEventListener('click', function () {
      button.dataset.announceClear.split(' ').forEach(function (id) {
        const region = document.getElementById(id);
        if (region) region.replaceChildren();
      });
    });
  });

  // Shared with form-validation.js so both build messages the same way.
  window.A11yKit = window.A11yKit || {};
  window.A11yKit.announce = announce;
})();
