const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { writeFile, readFile } = require('node:fs/promises');
const path = require('node:path');
const { chromium } = require('playwright-core');
const { AxeBuilder } = require('@axe-core/playwright');

const root = path.join(__dirname, '..');
const base = process.env.SITE_URL || 'http://127.0.0.1:8421/';
const locales = { en: 'index.html', kk: 'kk.html', ru: 'ru.html' };
const localizedTitles = { en: 'Selected work', kk: 'Таңдаулы жобалар', ru: 'Избранные проекты' };
const sections = ['intro', 'education', 'subjects', 'activities', 'projects', 'plans', 'contact', 'privacy'];
const evidence = 'docs/evidence/browser-results.txt';
const results = [];

async function check(id, criterion, category, steps, expected, run) {
  try {
    results.push({ id, criterion, category, steps, expected, actual: await run(), result: 'PASS' });
  } catch (error) {
    results.push({ id, criterion, category, steps, expected, actual: error.message, result: 'FAIL' });
  }
}

async function open(page, locale = 'en', fragment = '') {
  const response = await page.goto(new URL(locales[locale] + fragment, base).href);
  assert.ok(response.ok());
}

function csv(value) {
  return '"' + String(value).replaceAll('"', '""') + '"';
}

async function main() {
  const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || 'chrome' });
  try {
    const desktop = await browser.newContext({ viewport: { width: 1440, height: 1050 }, reducedMotion: 'reduce' });
    const mobile = await browser.newContext({ viewport: { width: 375, height: 850 }, reducedMotion: 'reduce', hasTouch: true, isMobile: true });
    const page = await desktop.newPage();
    const phone = await mobile.newPage();
    const localTime = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Almaty' }).format();

    await check('T-01', 'AC-01', 'content', 'Open each locale directly.', 'Find the introduction, three roles and education.', async () => {
      for (const locale of Object.keys(locales)) {
        await open(page, locale);
        assert.match(await page.locator('h1').textContent(), /Diyorbek/);
        assert.equal(await page.locator('.affiliations li').count(), 3);
        assert.match(await page.locator('[data-section="education"]').textContent(), /SITE/);
      }
      return 'All three locale entry points contain the introduction, three roles and SITE education.';
    });

    await check('T-02', 'AC-02', 'content', 'Read project cards and inspect their links.', 'Exactly three named cards with descriptions and four intended project/store URLs.', async () => {
      await open(page);
      assert.deepEqual(await page.locator('.project h3').allTextContents().then(items => items.map(item => item.replace('↗', '').trim())), ['Khissab', 'Dilfuza Home', 'BekStyle']);
      assert.equal(await page.locator('.project-copy p:not(.category)').count(), 3);
      assert.equal(await page.locator('.project-copy a[href^="https:"]').count(), 4);
      return 'All three descriptions and four project/store destinations are present.';
    });

    await check('T-03', 'AC-03', 'language', 'Use all three selector links from every locale.', 'Set the target html lang, heading, title, metadata and active marker.', async () => {
      for (const from of Object.keys(locales)) {
        for (const to of Object.keys(locales)) {
          await open(page, from);
          await page.getByTestId('lang-' + to).click();
          await page.waitForURL(new URL(locales[to], base).href);
          assert.equal(await page.locator('html').getAttribute('lang'), to);
          assert.equal(await page.locator('#work-title').textContent(), localizedTitles[to]);
          assert.equal(await page.getByTestId('lang-' + to).getAttribute('aria-current'), 'page');
          assert.ok(await page.locator('meta[name="description"]').getAttribute('content'));
          const titlePatterns = { en: /Founder/, kk: /қалаушы/, ru: /Основатель/ };
          assert.match(await page.title(), titlePatterns[to]);
        }
      }
      return 'All nine origin/target combinations loaded correct localized content and metadata.';
    });

    await check('T-04', 'AC-04', 'responsive', 'Tap Menu and Projects at 375 px in each locale.', 'Menu closes, target hash changes and page fits.', async () => {
      for (const locale of Object.keys(locales)) {
        await open(phone, locale);
        const menu = phone.getByTestId('menu');
        await menu.tap();
        assert.equal(await menu.getAttribute('aria-expanded'), 'true');
        await phone.locator('#nav a[href="#projects"]').tap();
        assert.equal(await menu.getAttribute('aria-expanded'), 'false');
        assert.equal(new URL(phone.url()).hash, '#projects');
        assert.equal(await phone.evaluate(() => document.documentElement.scrollWidth), 375);
      }
      return 'Each locale’s menu closed at #projects and the document stayed 375 px wide.';
    });

    await check('T-05', 'AC-05', 'contact', 'Inspect both public digital card links.', 'Both match the intended HTTPS card URLs.', async () => {
      await open(page);
      assert.deepEqual(await page.locator('.contact-links a').evaluateAll(links => links.map(link => link.href)), ['https://diyorbek.khissab.com/', 'https://www.khissab.com/card']);
      return 'Both public card URLs match the brief.';
    });

    await check('T-06', 'AC-06', 'privacy', 'Open and close Privacy in each locale.', 'The native disclosure makes localized privacy content visible.', async () => {
      for (const locale of Object.keys(locales)) {
        await open(page, locale);
        const privacy = page.locator('[data-section="privacy"]');
        await privacy.locator('summary').click();
        assert.ok(await privacy.locator('p').isVisible());
        assert.ok((await privacy.locator('p').textContent()).length > 70);
        await privacy.locator('summary').click();
        assert.ok(!(await privacy.locator('p').isVisible()));
      }
      return 'The privacy text expanded and collapsed in all three locales.';
    });

    await check('T-07', 'AC-07', 'accessibility', 'Tab to mobile Menu, open with Enter, tab to Projects, dismiss with Escape, then select Projects.', 'Escape restores menu focus and following a section focuses its heading.', async () => {
      await open(phone);
      await phone.keyboard.press('Tab');
      assert.equal(await phone.evaluate(() => document.activeElement.className), 'skip-link');
      const menu = phone.getByTestId('menu');
      for (let tab = 0; tab < 5; tab++) await phone.keyboard.press('Tab');
      assert.ok(await menu.evaluate(element => element === document.activeElement));
      await phone.keyboard.press('Enter');
      await phone.keyboard.press('Tab');
      assert.equal(await phone.evaluate(() => document.activeElement.getAttribute('href')), '#projects');
      await phone.keyboard.press('Escape');
      assert.equal(await menu.getAttribute('aria-expanded'), 'false');
      assert.ok(await menu.evaluate(element => element === document.activeElement && getComputedStyle(element).outlineStyle !== 'none'));
      await phone.keyboard.press('Enter');
      await phone.keyboard.press('Tab');
      await phone.keyboard.press('Enter');
      assert.equal(await phone.evaluate(() => document.activeElement.id), 'work-title');
      return 'Skip link, logical tab order, visible focus, Escape and heading focus worked.';
    });

    await check('T-08', 'AC-08', 'resilience', 'Disable JavaScript, browse the mobile page and change language.', 'Menu links and localized content remain available.', async () => {
      const noJs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 375, height: 850 } });
      try {
        const fallback = await noJs.newPage();
        await open(fallback);
        assert.ok(await fallback.locator('#nav').isVisible());
        await fallback.getByTestId('lang-kk').click();
        await fallback.locator('#nav a[href="#projects"]').click();
        assert.equal(new URL(fallback.url()).hash, '#projects');
        assert.equal(await fallback.locator('#work-title').innerText(), localizedTitles.kk);
      } finally {
        await noJs.close();
      }
      return 'Without JavaScript, the Kazakh Projects link still works on mobile.';
    });

    await check('T-09', '', 'markers', 'Inspect all eight section attributes and all internal anchors.', 'Every required marker is unique and targets exist.', async () => {
      for (const locale of Object.keys(locales)) {
        await open(page, locale);
        const actual = await page.locator('[data-section]').evaluateAll(items => items.map(item => item.dataset.section));
        assert.deepEqual(actual.sort(), sections.toSorted());
        const broken = await page.locator('a[href^="#"]').evaluateAll(links => links.filter(link => !document.getElementById(link.hash.slice(1))).length);
        assert.equal(broken, 0);
      }
      return 'All eight unique section markers and local anchor destinations work in all locales.';
    });

    await check('T-10', '', 'accessibility', 'Run axe WCAG A/AA rules for each desktop locale and the open mobile menu.', 'No violations for the configured rule set.', async () => {
      const targets = [];
      for (const locale of Object.keys(locales)) {
        await open(page, locale);
        const report = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
        targets.push(...report.violations.map(item => locale + ': ' + item.id));
      }
      await open(phone);
      await phone.getByTestId('menu').tap();
      const report = await new AxeBuilder({ page: phone }).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
      targets.push(...report.violations.map(item => 'mobile: ' + item.id));
      assert.deepEqual(targets, []);
      return 'Axe reported zero violations in four scans for the configured rules.';
    });

    await check('T-11', '', 'assets', 'Load CSS, JavaScript, fonts and images in the three locales.', 'No request or console errors and all images have alt attributes.', async () => {
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('response', response => { if (response.status() >= 400) errors.push(response.url()); });
      for (const locale of Object.keys(locales)) {
        await open(page, locale);
        await page.evaluate(() => document.fonts.ready);
        assert.ok(await page.locator('img').evaluateAll(images => images.every(image => image.complete && image.naturalWidth > 0 && image.hasAttribute('alt'))));
        assert.equal(await page.evaluate(() => document.characterSet), 'UTF-8');
      }
      assert.deepEqual(errors, []);
      return 'Images, fonts and site files loaded in three locales with UTF-8 and no runtime errors.';
    });

    await check('T-12', '', 'language', 'Start at Kazakh #about, select Russian, and return to top.', 'Preserve the section fragment across locales.', async () => {
      await open(page, 'kk', '#about');
      await page.getByTestId('lang-ru').click();
      assert.equal(new URL(page.url()).hash, '#about');
      assert.equal(await page.locator('html').getAttribute('lang'), 'ru');
      await page.locator('.back-top').click();
      assert.equal(new URL(page.url()).hash, '#top');
      return 'The locale switch preserved #about and the top link set #top.';
    });

    await check('T-13', '', 'privacy', 'Inspect forms, script origins, storage and outbound URLs.', 'No forms or client storage and all external links use HTTPS.', async () => {
      await open(page);
      const audit = await page.evaluate(() => ({
        forms: document.forms.length,
        scripts: [...document.scripts].every(script => new URL(script.src).origin === location.origin),
        outbound: [...document.querySelectorAll('a')].filter(a => a.origin !== location.origin).every(a => a.protocol === 'https:'),
        storage: localStorage.length + sessionStorage.length,
        cookies: document.cookie,
      }));
      assert.deepEqual(audit, { forms: 0, scripts: true, outbound: true, storage: 0, cookies: '' });
      return 'No forms, third-party scripts, browser storage or HTTP outbound links.';
    });

    await check('T-14', '', 'responsive', 'Measure all locales at 320, 375, 768 and 1440 px.', 'No horizontal scrolling and the name fits its title block.', async () => {
      for (const width of [320, 375, 768, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        for (const locale of Object.keys(locales)) {
          await open(page, locale);
          await page.evaluate(() => document.fonts.ready);
          const dimensions = await page.locator('h1').evaluate(heading => [document.documentElement.scrollWidth, heading.scrollWidth, heading.clientWidth]);
          assert.equal(dimensions[0], width, locale + ' overflow at ' + width + ' px');
          assert.ok(dimensions[1] <= dimensions[2] + 1, locale + ' title too wide at ' + width + ' px');
        }
      }
      return 'All three locales fit every checked viewport, including 320 px.';
    });

    await check('T-15', '', 'performance', 'Sum the largest HTML file and shared runtime assets on disk.', 'Uncompressed file total below 350 KB.', async () => {
      const pages = await Promise.all(Object.values(locales).map(file => readFile(path.join(root, 'src', file))));
      const assets = ['styles.css', 'site.js', 'assets/mark.svg', 'assets/founder-knot.webp', 'assets/manrope-latin.woff2', 'assets/manrope-cyrillic.woff2', 'assets/manrope-cyrillic-ext.woff2'];
      const sizes = await Promise.all(assets.map(file => readFile(path.join(root, 'src', file))));
      const total = Math.max(...pages.map(page => page.length)) + sizes.reduce((sum, asset) => sum + asset.length, 0);
      assert.ok(total < 350000);
      return total.toLocaleString('en-US') + ' bytes including all three font subsets.';
    });

    await check('T-16', '', 'maintainability', 'Compare every generated page before and after rebuilding.', 'No byte changes without source changes.', async () => {
      const getBuild = () => Promise.all(Object.values(locales).map(file => readFile(path.join(root, 'src', file), 'utf8')));
      const before = await getBuild();
      const build = spawnSync(process.execPath, [path.join(root, 'scripts/build-site.mjs')], { encoding: 'utf8' });
      assert.equal(build.status, 0, build.stderr);
      assert.deepEqual(await getBuild(), before);
      return 'The build regenerated three byte-for-byte identical HTML documents.';
    });

    await check('T-17', '', 'links', 'Resolve the six outbound project and card URLs over HTTPS.', 'Each destination returns a successful status without downgrading HTTPS.', async () => {
      await open(page);
      const links = await page.locator('a[href^="https://"]').evaluateAll(nodes => [...new Set(nodes.map(node => node.href))]);
      const responses = await Promise.all(links.map(async url => {
        const answer = spawnSync('curl', ['--location', '--silent', '--show-error', '--max-time', '20', '--output', '/dev/null', '--write-out', '%{http_code} %{url_effective}', url], { encoding: 'utf8' });
        assert.equal(answer.status, 0, answer.stderr);
        assert.match(answer.stdout, /^2\d\d https:\/\//, url);
        return answer.stdout;
      }));
      return responses.join(' | ');
    });

    const resultText = results.map(({ id, result, actual }) => `${id} ${result} ${actual.replaceAll('\n', ' ')}`).join('\n');
    console.log(resultText);
    if (process.env.SAVE_EVIDENCE === '1') {
      const header = 'test_id,ac_id,category,steps,expected,actual,result,date,evidence,fix';
      const rows = results.map(({ id, criterion, category, steps, expected, actual, result }) =>
        [id, criterion, category, steps, expected, actual.replaceAll('\n', ' '), result, localTime, evidence, ''].map(csv).join(','));
      await writeFile(path.join(root, 'docs/tests.csv'), [header, ...rows, ''].join('\n'));
      await writeFile(path.join(root, evidence), `Browser: Google Chrome ${browser.version()}\nEnvironment: ${base}\nDate (UTC+5): ${localTime}\n\n${resultText}\n`);
    }
    if (results.some(({ result }) => result === 'FAIL')) process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
