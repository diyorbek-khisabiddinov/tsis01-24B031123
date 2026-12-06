# Agent instructions

## Scope

Maintain a static, privacy-conscious personal portfolio. Keep the template's submission layout and the exact CSV headers and stable IDs.

## Commands

- `node scripts/build-site.mjs` regenerates the deployable pages.
- `python3 -m http.server 8421 --bind 127.0.0.1 --directory src` serves the site locally.

## Conventions

Edit the shared HTML template and translation dictionary under `scripts/`. Keep all public text available in kk, ru and en. Use semantic HTML and CSS first, plus small, progressively enhanced JavaScript. Do not include secrets, private information, unsupported biographical claims or fabricated evidence in any tracked file.

## Acceptance criteria

The three locales work directly and via the language switcher with matching page language, navigation and metadata. All eight section markers and three language test IDs are present. Layouts fit 375 px and wider without horizontal scrolling. Essential content and links work without JavaScript. Assets are local and all external links are HTTPS. Record actual test outcomes and pending external checks separately.
