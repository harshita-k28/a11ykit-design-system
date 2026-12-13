/* ==========================================================================
   A11yKit · form-validation.js
   --------------------------------------------------------------------------
   PROGRESSIVE ENHANCEMENT
     Without JS: the browser's built-in validation runs (required,
     type="email"), so the form still won't submit with empty required
     fields.
     With JS: we turn the built-in popups off (novalidate) and show
     accessible inline messages instead. Built-in popups disappear after a
     few seconds, show only one error at a time, and can't be styled or
     zoomed.

   WHEN WE VALIDATE
     Only on submit. Showing "invalid" while someone is still typing their
     email is confusing and noisy for screen reader users. After an error
     is shown, we clear it as soon as the field becomes valid.

   ON A FAILED SUBMIT
     1. Each bad field gets aria-invalid="true" and a text message,
        linked with aria-describedby (WCAG 3.3.1, 3.3.3).
     2. An error summary at the top lists every problem as a link.
     3. Focus moves to the summary, so screen readers announce it at once
        and keyboard users start right where the problems are listed.

   CONVENTIONS (in the HTML)
     - each control's error element has the id "<control id>-error"
     - the message text comes from data-error-required / data-error-type
     - a required radio group is a <fieldset data-required-group>
   ========================================================================== */
(function () {
  const form = document.querySelector('form[data-validate]');
  if (!form) return;

  form.noValidate = true;  // JS is running, so take over from the browser

  const summary = document.getElementById(form.dataset.errorSummary);
  const summaryList = summary ? summary.querySelector('ul') : null;
  const summaryTitle = summary ? summary.querySelector('h3') : null;
  const statusRegion = document.getElementById(form.dataset.statusRegion);

  // Everything we check: single controls with rules, plus required groups.
  const controls = Array.from(form.querySelectorAll('input[required], input[type="email"]'))
    .filter(function (input) { return input.type !== 'radio'; });
  const groups = Array.from(form.querySelectorAll('fieldset[data-required-group]'));


  /* ---------- Rules: return an error message, or '' if valid ---------- */

  function checkControl(input) {
    // The Constraint Validation API: the browser has already worked out
    // what's wrong; we only pick the matching message.
    if (input.validity.valueMissing) return input.dataset.errorRequired;
    if (input.validity.typeMismatch) return input.dataset.errorType;
    return '';
  }

  function checkGroup(fieldset) {
    const anyChecked = fieldset.querySelector('input:checked');
    return anyChecked ? '' : fieldset.dataset.errorRequired;
  }


  /* ---------- Showing and clearing errors ---------- */

  const ICON = '<svg aria-hidden="true"><use href="#icon-error"></use></svg>';

  function showError(element, message) {
    const errorEl = document.getElementById(element.id + '-error');
    if (errorEl) {
      // The icon markup is a fixed string we wrote; the message is added
      // as text so it can never be interpreted as HTML.
      errorEl.innerHTML = ICON;
      const text = document.createElement('span');
      // "Error:" prefix: the icon is hidden from screen readers, and red
      // isn't visible to them either, so the word does that job.
      text.textContent = 'Error: ' + message;
      errorEl.appendChild(text);
      errorEl.hidden = false;
    }

    if (element.tagName === 'FIELDSET') {
      element.classList.add('is-invalid');  // see form.css for why not aria-invalid
    } else {
      element.setAttribute('aria-invalid', 'true');
    }
  }

  function clearError(element) {
    const errorEl = document.getElementById(element.id + '-error');
    if (errorEl) {
      errorEl.hidden = true;
      // Also empty it. aria-describedby STILL READS hidden elements, so a
      // hidden-but-filled error would keep being announced.
      errorEl.replaceChildren();
    }
    element.classList.remove('is-invalid');
    element.removeAttribute('aria-invalid');
  }


  /* ---------- Error summary ---------- */

  function showSummary(problems) {
    if (!summary) return;
    summaryList.replaceChildren();

    problems.forEach(function (problem) {
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.href = '#' + problem.target.id;
      link.textContent = problem.message;

      // A plain #link scrolls but may not move keyboard focus INTO the
      // field. We focus it ourselves so the user can type straight away.
      link.addEventListener('click', function (event) {
        event.preventDefault();
        problem.target.focus();
      });

      li.appendChild(link);
      summaryList.appendChild(li);
    });

    summaryTitle.textContent = problems.length === 1
      ? 'There is 1 problem with your answers'
      : 'There are ' + problems.length + ' problems with your answers';

    summary.hidden = false;
    summary.focus();  // it has tabindex="-1" so script can focus it
  }

  function hideSummary() {
    if (summary) summary.hidden = true;
  }


  /* ---------- Submit ---------- */

  form.addEventListener('submit', function (event) {
    event.preventDefault();  // demo only: nothing is really sent

    const problems = [];

    controls.forEach(function (input) {
      const message = checkControl(input);
      if (message) {
        showError(input, message);
        problems.push({ target: input, message: message });
      } else {
        clearError(input);
      }
    });

    groups.forEach(function (fieldset) {
      const message = checkGroup(fieldset);
      if (message) {
        showError(fieldset, message);
        // Link to the first radio, since a fieldset can't take focus.
        problems.push({ target: fieldset.querySelector('input'), message: message });
      } else {
        clearError(fieldset);
      }
    });

    // Keep the summary in the same order as the fields on the page.
    problems.sort(function (a, b) {
      return a.target.compareDocumentPosition(b.target) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
    });

    if (problems.length) {
      showSummary(problems);
      return;
    }

    hideSummary();
    const nameField = form.querySelector('#full-name');
    const name = nameField && nameField.value.trim() ? ', ' + nameField.value.trim() : '';
    if (window.A11yKit && statusRegion) {
      window.A11yKit.announce(statusRegion, 'success', 'Message sent',
        ' Thanks' + name + '. This is a demo, so nothing was actually sent.');
    }
    form.reset();
  });


  /* ---------- Clear an error as soon as it's fixed ---------- */

  controls.forEach(function (input) {
    const eventName = input.type === 'checkbox' ? 'change' : 'input';
    input.addEventListener(eventName, function () {
      if (input.getAttribute('aria-invalid') === 'true' && !checkControl(input)) {
        clearError(input);
      }
    });
  });

  groups.forEach(function (fieldset) {
    fieldset.addEventListener('change', function () {
      if (fieldset.classList.contains('is-invalid') && !checkGroup(fieldset)) {
        clearError(fieldset);
      }
    });
  });
})();
