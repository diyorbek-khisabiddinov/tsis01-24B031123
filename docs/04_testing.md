# Testing, security and quality

## Executed automated checks

The final local run passed 17 of 17 checks in Google Chrome. All eight acceptance criteria map to recorded cases in `tests.csv`. The suite tests direct entry, nine language switch combinations, three mobile menus, contacts, keyboard focus, JavaScript failure, site markers, assets, privacy, size, build reproducibility and external links. Four configured axe scans returned zero violations. The six outbound URLs resolved successfully over HTTPS. WebKit 27.2 passed separate smoke checks at 375 and 1440 px in all three languages.

- Reproduce the Chrome run with `scripts/test-site.cjs`. See README for prerequisites.
- `evidence/browser-results.txt` contains the final Chrome results and browser version.
- `evidence/webkit-results.txt` documents the separate cross-engine check.
- `evidence/desktop.png` and `evidence/mobile*.png` are browser screenshots.

## Defects and retest

| Defect found in first run | Correction | Retest |
| --- | --- | --- |
| Mobile keyboard Tab skipped newly opened navigation. | Place the disclosure before its links in the DOM and focus the section heading on selection. | T-07 PASS |
| Visible labels and accessible names differed for language links and the localized wordmark. | Include each visible label in its accessible name while retaining the full language name. | T-10 PASS |
| The page width exceeded 320 px. | Reduce header control spacing and heading size for very narrow displays. | T-14 PASS |

The first failing run is retained in `evidence/first-test-run.txt`. An earlier axe harness error was fixed by creating explicit browser contexts.

## Manual participant testing and launch

Independent participant testing is pending. Ask the participant to navigate to a project on a phone, preserve their place while switching language, find a contact card and explain the privacy panel. Record actual behavior and correct problems, then rerun the relevant automated tests. Hosted browser and HTTPS checks are pending an InfinityFree address.

## Defensive checks

Local delivery uses semantic HTML, relative same-origin assets, no third-party scripts, no accounts or forms, no browser persistence, and a restrictive Content Security Policy. External destinations all use HTTPS. Backend input validation and login checks have no applicable inputs. Asset availability and script-disabled navigation were exercised locally. The source and first usable version are recorded in Git and the evidence archive.
