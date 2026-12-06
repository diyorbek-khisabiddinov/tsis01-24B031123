# AI workflow and code review

Codex received the course requirements, public content constraints, deployment target, source template and runtime script. The CLI review of the prototype is preserved in `ai/exchange-06.md`. The context and responses from six actual exchanges are retained under `ai/`.

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Keep the locale controls as normal links and keep section IDs consistent. | accepted | Direct routes, fragments and no-JavaScript navigation still work. | `scripts/site-template.html`, T-03, T-08, T-12 |
| R-02 | Render the three locales in memory before writing any generated file. | accepted | A missing translation can now stop the render before any page is overwritten. | `scripts/build-site.mjs`, T-16 |
| R-03 | Retain the local assets, lack of forms and privacy defaults. | accepted | The site does not need user data or runtime access to a third-party CDN. | `src/`, T-11, T-13 |
| R-04 | On mobile menu open, move focus immediately to the first link. | corrected | The DOM now places the menu button before its links, so the user chooses whether to Tab into them. Escape restores button focus and activating a link focuses its heading. | `scripts/site-template.html`, `src/site.js`, T-07 |
| R-05 | Consider hand-authoring each locale page to eliminate the build. | rejected | That would repeat shared markup and raise the risk of inconsistent markers or navigation. | Exchange 05, `scripts/build-site.mjs`, T-09, T-16 |

The quoted CLI responses are evidence of suggestions, including one invalid CSS token in the implementation sketch. The deployed CSS uses the documented breakpoint and was tested in a browser.
