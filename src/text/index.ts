import { getRelativeLocaleUrl } from 'astro:i18n';
import type { Credit } from '../data/site';
import { el } from './el';
import { en, type Words } from './en';
import { es } from './es';
import { it } from './it';
import { ja } from './ja';
import { pt } from './pt';
import { ru } from './ru';

// In the order of the menu. The names are also the addresses: /el/, /ru/…
export const languages: Record<string, Words> = { en, el, ru, ja, es, it, pt };

// The addresses of a page: at the root in English, in a folder in the others.
export const paths = () =>
  Object.keys(languages).map((lang) => ({
    params: { lang: lang === 'en' ? undefined : lang },
  }));

// The words for the language of the page that a component is in.
export function language(locale = 'en') {
  const text = languages[locale];
  return {
    text,
    to: (page = '') => getRelativeLocaleUrl(locale, page),
    // What someone did, like "vocals, guitar".
    did: ([, roles]: Credit) =>
      roles.map((role) => text.roles[role]).join(text.comma),
  };
}
