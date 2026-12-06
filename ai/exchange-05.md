---
id: 5
date: 2026-12-06
tool: OpenAI Codex CLI
model: gpt-6.2-sol
stage: refactoring
---
## Prompt summary

Review how to keep separate static locales maintainable.

## Exact prompt

Review a proposed maintainability refactor in a portfolio deployed as plain files to InfinityFree. Three small static pages are built by scripts/build-site.mjs from scripts/site-template.html and a keyed scripts/content.mjs dictionary. Missing strings already fail the build. Runtime script only manages mobile navigation and hash-preserving language links. Suggest two concrete improvements and one alternative I should weigh. Keep native no-JS navigation, avoid frontend dependencies, don't run any tools, and keep the complete response below 160 words.

## Complete response

1. **Define a content contract.** Keep the missing-string check and also reject unknown keys, empty required strings, and mismatched placeholders across languages. Report the locale and key so translation errors are easy to fix.
2. **Validate the generated links.** Build language switchers as ordinary `<a href>` links and keep section IDs stable across languages. Have the build check that internal pages and fragment targets exist. JavaScript can still carry the active hash across languages when enabled.

**Alternative to weigh.** Hand-author the three HTML pages if they rarely change. That removes the build step and makes each deployed file easy to inspect, but shared navigation and layout edits must be repeated. Both approaches keep deployment to plain files without frontend dependencies.

## Output used

Keep a single source for markup, stable section IDs and ordinary language links.

## Problems found

Hand-authored copies would cause repeated changes and drift.

## Changes made

Validate output during generation and check link targets through browser tests.

## Verification sources

scripts/build-site.mjs, T-09, T-16, and decision R-05.
