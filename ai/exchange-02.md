---
id: 2
date: 2026-12-06
tool: OpenAI Codex CLI
model: gpt-6.2-sol
stage: testing
---
## Prompt summary

Plan automated and human verification.

## Exact prompt

Design a concise verification plan for the TSIS 01 static starter portfolio before its quality pass. There are three static UTF-8 locale pages (kk, ru, en), eight named content sections, mobile dropdown navigation, external HTTPS links, and no form or login. Assignment minimums: 12 executed tests, a separate human tester, every Given/When/Then criterion mapped, and repeat on the InfinityFree host after publishing. Suggest high-value automated browser checks and a few actual edge cases. Do not run tools, read files, edit anything, or claim that a test was executed. Keep the complete answer under 190 words.

## Complete response

Run these **12 browser tests** before publishing, then repeat all 12 on the live InfinityFree HTTPS site.

1. Open each locale directly and verify it loads with the correct `lang` and UTF-8 encoding.
2. Check representative Kazakh and Russian characters render correctly.
3. Verify all eight named sections appear exactly once per locale.
4. Follow every section link and check that its target exists and is visible.
5. Switch among kk, ru, and en from each locale.
6. Reload a direct URL with a section fragment.
7. Open and close mobile navigation by tapping.
8. Select a section from the open mobile menu.
9. Navigate and activate menu controls using only the keyboard.
10. Check a 320 px viewport for clipping or horizontal overflow.
11. Resize across the mobile breakpoint with the menu open and check navigation remains usable.
12. Check external links use HTTPS and reach their intended destinations.

Automate repeatable checks with Playwright. Have a separate human tester independently verify mobile touch, keyboard focus, and text readability.

Map every Given/When/Then criterion to test IDs. Add cases for gaps and record actual results, tester, environment, and evidence for each run.

## Output used

Used suggested nine language combinations, fragment navigation, 320 px and external redirects.

## Problems found

A separate participant and hosted environment were unavailable.

## Changes made

Kept independent and hosted checks as future work.

## Verification sources

scripts/test-site.cjs and docs/tests.csv.
