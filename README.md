A11YKIT
WCAG 2.2 AA Accessible Component Library and Design System


WHAT THIS IS

A11yKit is a small component library and design system built to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at Level AA. It is written in semantic HTML5 and plain CSS, with a small amount of optional JavaScript. There is no framework, no build step and nothing to install: open index.html in a browser and everything works.

The showcase page (index.html) demonstrates every component live. For each one it lists the WCAG success criteria it meets, explains why that matters for screen reader and keyboard users, gives a keyboard reference, and shows the markup.


THE FOUR PRINCIPLES

1. Native HTML first. A real button, dialog, details, fieldset or label element comes with keyboard support, focus handling and screen reader announcements built in. ARIA is only used where HTML has no equivalent (the tabs component).

2. Focus is always visible. Every interactive element shows a 3 pixel focus ring with a 2 pixel gap, at least 3:1 contrast against the page in every theme.

3. Never rely on color alone. Errors, selected states, disabled states and alert types are also shown with text, icons, border thickness or shape.

4. Works without JavaScript. Scripts only add behavior. With JavaScript turned off, all content is still readable and the form still validates using the browser's built-in checks.


ARCHITECTURE

File map

1. index.html: the showcase and documentation page. It is also built with the library, so it demonstrates the skip link, landmarks and theme switcher itself.
2. css/tokens.css: design tokens. Colors, type sizes, spacing, focus ring, target size and motion. Contains the light, dark and high-contrast themes.
3. css/base.css: light reset, typography, the global focus ring, the visually-hidden helper, the skip link, and Windows contrast theme and reduced-motion handling.
4. css/layout.css: page layout built on the header, nav, main and footer landmark elements. Single column first, two columns when there is room.
5. css/components/button.css, form.css, dialog.css, accordion.css, alert.css, tabs.css: one file per component.
6. css/docs.css: styles for the showcase page only. A real project using A11yKit would not need this file.
7. js/theme.js: the theme switcher. Remembers the choice in localStorage.
8. js/dialog.js: opens the modal dialog and returns focus to the button that opened it.
9. js/alerts.js: puts messages into live regions so screen readers announce them.
10. js/form-validation.js: inline error messages, the error summary and focus management.
11. js/tabs.js: arrow-key navigation for the tabs component.

The accordion has no JavaScript. It uses the native details and summary elements.

Design tokens in two layers

The first layer is the palette: raw colors with neutral names such as blue-700. Components never use these directly.

The second layer is semantic tokens: colors named by their job, such as color-text, color-action-bg, color-border-ui, color-focus and color-error. Components only use these. A theme only has to change what the semantic tokens point to, and every component follows.

Every text and background pair was measured with the WCAG contrast formula. The ratio is noted in a comment next to the token, and the main pairs are listed in a table at the end of index.html. Targets are 4.5:1 for normal text and 3:1 for large text, borders, icons and focus indicators.

How themes work

1. By default the page follows the operating system. The CSS function light-dark() picks the light or dark value based on the color-scheme property, which follows the system dark mode setting.
2. If the operating system asks for more contrast (prefers-contrast: more), the high-contrast theme is used.
3. The theme switcher in the header sets a data-theme attribute on the html element (light, dark or high-contrast). This overrides the system setting. Choosing System removes the attribute again.
4. Windows contrast themes (forced-colors mode) replace all colors with the user's chosen system colors. A11yKit uses borders and outlines rather than background colors or shadows for anything important, because those are the parts forced-colors mode keeps.
5. When the operating system's reduce motion setting is on, all animation durations become zero.

Why JavaScript is optional

Each script starts by checking that its component is on the page and that the browser supports what it needs. Controls that only work with JavaScript (the theme switcher, the dialog trigger, the live region demo buttons) are hidden in the HTML and only shown once their script has run. Users never meet a button that does nothing.


KEYBOARD TESTING CHECKLIST

Put the mouse away and use only the keyboard. Work through each item on index.html.

1. Reload the page and press Tab once. The Skip to main content link appears in the top-left corner and has a visible focus ring.
2. Press Enter on the skip link. Focus moves to the main content. The next Tab goes to the first link or control inside main, not back into the header.
3. Keep pressing Tab through the whole page. Every link, button, field and toggle receives focus, in an order that matches the visual layout, and the focus ring is always clearly visible.
4. Press Shift and Tab to go backwards. The order is the same in reverse.
5. Check that the focused element is never hidden behind anything else on screen.
6. Buttons: Enter and Space both activate them. The Delete account button (disabled) is skipped. The Publish button (aria-disabled) still receives focus.
7. Form: press Send message with every field empty. Focus moves to the error summary at the top. Each link in the summary moves focus into its field. Errors clear as each field is fixed. In the radio group, the arrow keys move between options.
8. Dialog: press Enter on Delete draft. Focus moves to Cancel inside the dialog. Tab and Shift Tab stay inside the dialog. Escape closes it, and focus returns to the Delete draft button.
9. Accordion: Enter and Space open and close each question. Links inside an open panel can be reached with Tab.
10. Status alerts: the demo buttons add messages without moving focus.
11. Tabs: Tab moves onto the selected tab. Left and Right arrows change tabs, Home and End jump to the first and last. The next Tab moves into the panel.
12. Theme switcher: Tab into it, then use the arrow keys. The theme changes immediately and the focus ring stays visible in each theme.
13. No keyboard traps: you can always Tab out of every component (the open dialog is left with Escape).
14. Zoom the browser to 200 percent, then 400 percent. All content stays readable, nothing overlaps, and the page does not scroll sideways (code samples and the contrast table may scroll inside their own boxes).
15. Narrow the window to 320 pixels wide. Same result as 400 percent zoom.
16. Turn JavaScript off in the browser settings and reload. All content is still present. The tabs show as three normal sections with headings, and the form uses the browser's own validation.


SCREEN READER VERIFICATION STEPS

Test with at least one screen reader on Windows and one on Apple devices. These two pairings are free and the most widely used.

NVDA with Firefox or Chrome (Windows)

Download NVDA free from nvaccess.org. The NVDA key is Insert, or Caps Lock if you choose the laptop layout.

1. Landmarks: press D repeatedly. NVDA reads banner, Components navigation, main, and content information.
2. Headings: press Insert and F7 to open the Elements List, then choose Headings. There is one level 1 heading (A11yKit), a level 2 heading for each component, and level 3 headings inside. No levels are skipped.
3. Skip link: press Control and Home to go to the top, then Tab. NVDA reads "Skip to main content, link".
4. Buttons: Tab to the search icon button. NVDA reads "Search, button", not just "button". Tab to Publish. NVDA reads "Publish, button, unavailable" followed by the hint text.
5. Form fields: Tab into the email field. NVDA reads the label, "required", the hint text, and after a failed submit "invalid entry" plus the error message.
6. Radio group: Tab into the contact method group. NVDA reads the legend "How should we contact you? required, grouping" before the first option, and reads "1 of 3".
7. Error summary: submit the empty form. NVDA reads "There are 4 problems with your answers" right away.
8. Dialog: open the dialog. NVDA reads "Delete this draft?, dialog", then the description, then "Cancel, button". Pressing Insert and Down Arrow (read all) only reads the dialog, never the page behind it.
9. Accordion: NVDA reads each question as "button, collapsed", then "expanded" after Enter.
10. Live regions: press Save draft. NVDA reads "Saved: Draft saved at" and the time, without moving focus. Press Simulate error. NVDA interrupts itself to read the error.
11. Tabs: NVDA reads "Install, tab, selected, 1 of 3". The arrow keys move to the next tab.

VoiceOver with Safari (macOS)

Turn VoiceOver on with Command and F5. VO means Control and Option held together.

1. Open the rotor with VO and U. Use Left and Right Arrow to switch between the Landmarks, Headings, Links and Form Controls lists. Check that each list makes sense on its own, out of context.
2. Repeat steps 3 to 11 from the NVDA list, moving with VO and Right Arrow, or with Tab.
3. In Safari's settings, under Advanced, turn on "Press Tab to highlight each item on a webpage". Otherwise Tab skips links in Safari.

VoiceOver on iPhone or iPad (iOS)

Turn it on in Settings, Accessibility, VoiceOver. Swipe right to move to the next item, double-tap to activate. Use the rotor (twist two fingers) to switch to Headings or Landmarks. Check that every control can be reached and activated, and that the dialog can be closed with the Close button or the two-finger scrub gesture.


AUTOMATED CHECKS AND THEIR LIMITS

Run axe DevTools (a free browser extension) or the Lighthouse accessibility audit built into Chrome DevTools. Both should report no violations on index.html.

Automated tools find roughly a third of accessibility problems. They can confirm that an image has alt text, but not that the alt text makes sense. They can't judge whether the focus order is logical or whether a message is announced at the right moment. Passing an automated check is the start of testing, not the end. The keyboard and screen reader checks above are what confirm the page actually works.


BROWSER SUPPORT

A11yKit targets the current versions of Chrome, Edge, Firefox and Safari. It relies on the dialog element, the :focus-visible selector, the CSS light-dark() function and the hidden attribute, which all major browsers have supported since 2024. The :has() selector is used only to stop the page scrolling behind an open dialog. In a browser without it, the dialog still works.


ACCESSIBILITY DECISIONS AT A GLANCE

1. Headings are not placed inside summary elements. Summary acts as a button, and several screen readers flatten a button's contents, which would remove the headings from the headings list. One real heading names the whole accordion instead.
2. Live regions are present and empty from page load, and are never hidden with display none, so screen readers are already watching them when a message arrives.
3. Messages never disappear on a timer.
4. Errors are only shown after a submit attempt, not while the user is still typing, and they clear as soon as the field is fixed.
5. Error elements are emptied when hidden, because aria-describedby still reads the text of hidden elements.
6. Focus in a dialog starts on the safest action (Cancel), so a stray Enter key press cannot delete anything.
7. The sticky navigation sits beside the content rather than above it, so it can never cover the focused element (WCAG 2.4.11, new in 2.2).
8. Interactive targets are at least 44 by 44 pixels, well above the 24 pixel minimum in WCAG 2.5.8 (new in 2.2).
9. Sizes use rem and media queries use em, so the layout responds to the user's chosen text size as well as screen width.
10. The theme script loads before the page is painted, so people who chose dark mode never see a bright white flash.
