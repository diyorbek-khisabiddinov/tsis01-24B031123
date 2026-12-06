---
id: 6
date: 2026-12-06
tool: OpenAI Codex CLI
model: gpt-6.2-sol
stage: review
---
## Prompt summary

Review the prototype against rubric, accessibility and privacy.

## Exact prompt

Do a read-only review of the committed portfolio implementation in src/ and scripts/ for a course. Use only this project's files as context. Check assignment markers, accessibility of mobile navigation and localization (including focus and locale fragments), defensive privacy, and maintainability. The three static locale links must remain functional without JavaScript. Note corrections only if the code supports them, and clearly identify any suggestion that would change a design trade-off. Do not change files, probe remote services, read other folders, run the site, or claim tests passed. Return three to six actionable findings or checked decisions under 260 words.

## Complete response

Read-only review of committed `src/` and `scripts/`. Browser behavior and external destinations remain unverified.

1. **Fix mobile keyboard order.** The navigation appears below the menu button visually but precedes it in the DOM. Opening the menu leaves focus on the button, so pressing Tab skips the newly revealed links. Move focus to the first link when opening. Keep the existing Escape handler that returns focus to the button and the link handler that focuses the destination heading. [Template](scripts/site-template.html:26) · [Script](src/site.js:8)

2. **Keep the static locale links.** Each page has all eight section markers and three language test IDs, with matching page language, localized navigation and metadata, and `aria-current` on the active locale. Plain links work without JavaScript. With JavaScript, shared fragments such as `#projects` carry over. **Design trade-off:** limiting carryover to shared IDs would drop unknown fragments and require keeping the ID list in sync.

3. **Keep the privacy defaults.** Assets are local, outbound links use HTTPS, and the pages set `no-referrer` and a restrictive content security policy. The reviewed code contains no forms, analytics, or browser storage. The digital cards are external destinations.

4. **Validate translations before writing pages.** The shared template and dictionary keep the locales aligned, but the builder writes each page immediately. A missing translation in a later locale can leave a mixed set of generated pages. Render all three successfully in memory before writing any. [Builder](scripts/build-site.mjs:16)

## Output used

Accepted ordinary links, privacy defaults, pre-write rendering and a mobile focus fix.

## Problems found

The review describes code only. The initial browser run separately recorded keyboard, label and overflow problems.

## Changes made

Chose corrected DOM order over automatic focus movement when opening. Paths in this response are normalized to the repository root for publication.

## Verification sources

docs/05_ai_review.md, docs/evidence/first-test-run.txt, T-07, T-10 and T-14.
