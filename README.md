# Diyorbek Khissabiddinov · Portfolio

A three-language portfolio for KBTU Software Engineering TSIS #01. It introduces my work on Khissab, Dilfuza Home and BekStyle, my studies, startup roles, interests and ways to connect.

**Group:** Tue, 13 - 16  
**AI platform:** OpenAI Codex, with ImageGen for the hero artwork  
**Source:** [Public GitHub repository](https://github.com/diyorbek-khisabiddinov/tsis01-24B031123)

**Release target:** `v1.0` after verifying the site on an InfinityFree HTTPS subdomain.

## Run locally

Serve the deployable folder from the repository root:

```sh
python3 -m http.server 8421 --bind 127.0.0.1 --directory src
```

Open the local server on port 8421. The English, Kazakh and Russian pages can also be opened directly from `src/`. The website requires no package installation.

After editing `scripts/content.mjs` or `scripts/site-template.html`, regenerate all three pages:

```sh
node scripts/build-site.mjs
```

## Repository map

- `src/` contains the exact static files to upload to the hosting account's `htdocs`.
- `scripts/` contains the shared source template, translations and deterministic build command.
- `docs/` contains the engineering sources, requirements and test CSVs, editable diagrams and evidence.
- `ai/` contains dated exchanges and evaluations.
- `submission/` contains the five hand-in files.
- `LICENSES.md` lists the sources and license terms of the artwork and font.

Deployment status and outstanding release steps are in [docs/06_deployment.md](docs/06_deployment.md).

## Repeat local browser checks

With the local server running and Google Chrome installed:

```sh
npm install --no-save --no-package-lock playwright-core @axe-core/playwright
node scripts/test-site.cjs
```

Set `SITE_URL` to an uploaded site's HTTPS address to repeat browser checks after deployment. `SAVE_EVIDENCE=1` refreshes the local report and CSV when deliberately recording a new run.
