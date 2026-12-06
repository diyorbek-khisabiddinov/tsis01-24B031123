# Deployment and launch

**Status:** Site source and evidence are available in the [public GitHub repository](https://github.com/diyorbek-khisabiddinov/tsis01-24B031123). The InfinityFree subdomain and shareable Codex project link are pending. The site launch date and final release SHA will be recorded after hosted verification.

## Upload procedure

1. Create or select an eligible free subdomain in the student's InfinityFree account and enable a working HTTPS certificate. Upload the **contents** of `src/` to that site's `htdocs/`.
2. Open the public address and its `kk.html` and `ru.html` paths. Test locale switching, section anchors, images, typography and outbound links at phone and desktop widths. Check for mixed content, verify TLS and capture screenshots.
3. Fill the empty release fields in `submission.json` and replace pending entries in the demo and source files. Record the launch date and any observed host limitations here. Refresh the report and update the independent test or supervision record only if it occurred.
4. Commit the remaining release metadata in the public GitHub repository. Tag it `v1.0`, push the branch and tag, and read the forty-character SHA using `git rev-parse v1.0`.
5. Enter the verified URLs, group and SHA in the Microsoft Forms link inside the Teams assignment. Keep the site publicly accessible for assessment.

## Local evidence

See `docs/evidence/desktop.png`, `docs/evidence/mobile.png`, `docs/evidence/mobile-kk.png` and `docs/evidence/mobile-ru.png`. These screenshots record the loopback preview. No login credentials are needed.
