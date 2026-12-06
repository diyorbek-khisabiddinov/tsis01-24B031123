---
id: 3
date: 2026-12-06
tool: OpenAI Codex CLI
model: gpt-6.2-sol
stage: implementation
---
## Prompt summary

Ask for a mobile disclosure implementation.

## Exact prompt

Suggest a concrete, minimal implementation for a mobile navigation disclosure in a static three-language portfolio. Desktop nav is always visible; mobile nav should remain visible with no JavaScript, keyboard users need visible focus, and selecting an in-page link should close the menu without losing focus. A native button currently reports aria-expanded, and CSS uses :has to hide or show the menu. Give a short code sketch and one trade-off. Do not use tools or edit files. Limit the complete response to 180 words.

## Complete response

Keep the localized menu visible by default. JavaScript reveals the toggle, and CSS collapses the menu only on mobile. Give each destination heading `tabindex="-1"` so it can receive focus.

```html
<button hidden aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav"><a href="#work">Work</a></nav>
<h2 id="work" tabindex="-1">Work</h2>
<style>
button[aria-controls="nav"] { display: none }
:focus-visible { outline: 2px solid; outline-offset: 3px }
@media (max-width:  fortyrem) {}
</style>
```

Use this mobile rule with your breakpoint:

```css
@media (max-width: 40rem) {
  button[aria-controls="nav"]:not([hidden]) { display: inline-block }
  body:has(button[aria-controls="nav"]:not([hidden])[aria-expanded="false"]) #nav {
    display: none
  }
}
```

```js
const toggle = document.querySelector('[aria-controls="nav"]');
toggle.onclick = () => toggle.setAttribute('aria-expanded',
  toggle.getAttribute('aria-expanded') === 'false');
document.querySelectorAll('#nav a[href^="#"]').forEach(link => {
  link.onclick = () => {
    if (!toggle.offsetWidth) return;
    document.getElementById(link.hash.slice(1)).focus();
    toggle.setAttribute('aria-expanded', 'false');
  };
});
toggle.hidden = false;
```

**Trade-off:** Browsers without `:has()` keep the links visible even when the toggle reports collapsed.

## Output used

Kept progressive enhancement and focusable section headings.

## Problems found

The example contains an invalid CSS breakpoint token. Its focus pattern needed a logical tab order.

## Changes made

Kept the real 760 px rule and placed the navigation after its toggle in the DOM.

## Verification sources

scripts/site-template.html, src/site.js, T-07 and T-08.
