import { readFile, writeFile } from 'node:fs/promises';
import { content } from './content.mjs';

const template = await readFile(new URL('./site-template.html', import.meta.url), 'utf8');
const languages = {
  kk: { label: 'Қазақша', short: 'ҚЗ', file: 'kk.html' },
  ru: { label: 'Русский', short: 'RU', file: 'ru.html' },
  en: { label: 'English', short: 'EN', file: 'index.html' },
};

function escapeText(text) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}

const localizedPages = Object.entries(languages).map(([lang, { file }]) => {
  const languageLinks = Object.entries(languages).map(([code, language]) => {
    const current = code === lang ? ' aria-current="page"' : '';
    return `<a href="${language.file}" lang="${code}" hreflang="${code}" aria-label="${language.short} — ${language.label}" data-testid="lang-${code}"${current}>${language.short}</a>`;
  }).join('\n          ');

  const page = template.replace(/{{(\w+)}}/g, (_, key) => {
    if (key === 'languageLinks') return languageLinks;
    const value = { ...content[lang], lang }[key];
    if (!value) throw new Error(`Missing ${lang} translation for ${key}`);
    return escapeText(value);
  });
  return { file, page };
});

for (const { file, page } of localizedPages) {
  await writeFile(new URL(`../src/${file}`, import.meta.url), page);
}
