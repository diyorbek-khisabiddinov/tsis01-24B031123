# Software design and UML

## Sitemap and wireframes

- `diagrams/sitemap.mmd` shows the three locale entry points and shared sections.
- `diagrams/wireframe-desktop.mmd` and `diagrams/wireframe-mobile.mmd` show the reading order and layout.
- `diagrams/language-sequence.mmd` shows what happens when a visitor switches languages.
- `diagrams/components.mmd` shows build-time inputs, deployable files and browser behavior.

## Architecture and navigation

A single semantic HTML template and localized text dictionary generate three static documents. In each locale, the same section IDs and data markers let visitors use deep links. The header has a language switcher and links to projects, biography and contact. At phone sizes JavaScript enhances the navigation into a disclosure. Native links, a skip link and a native details element provide baseline navigation.

Switching language loads a separate document with matching `lang`, UTF-8 and metadata. A small enhancement copies the current section hash onto each locale link. The site stores no visitor data. Browser history handles Back and Forward, including locale changes.

## Decisions and trade-offs

1. **Static documents compared with client-side translation.** Static locale URLs work without JavaScript, have meaningful metadata at first load and suit shared hosting. Build outputs must be regenerated and committed after editing the dictionary or template.
2. **External contact cards compared with a contact form.** Existing cards provide a professional contact path without collecting visitor data on this site. Contact depends on the destinations remaining available and their own privacy policies.
3. **Locally served font and artwork.** Self-hosted WOFF2 avoids third-party runtime requests and supplies the Cyrillic glyphs used here. The optimized WebP keeps bandwidth low. The repository tracks the font license and asset sources.
