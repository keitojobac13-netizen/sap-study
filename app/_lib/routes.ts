import type { Language, ModuleKey } from './i18n';
import { hasTermPage } from './term-page-ids';

export const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://sapstudy.jp';

/**
 * Japanese lives at the site root, English under /en.
 * Query-string locales (`?lang=en`) are gone: they produced duplicate URLs
 * that search engines collapse, hiding the English content entirely.
 */
export function localePrefix(lang: Language): string {
  return lang === 'en' ? '/en' : '';
}

export function homePath(lang: Language) {
  return localePrefix(lang) || '/';
}

export function modulePath(lang: Language, module: ModuleKey) {
  return `${localePrefix(lang)}/${module}`;
}

export function sectionPath(lang: Language, module: ModuleKey, section: string) {
  return `${localePrefix(lang)}/${module}/${section}`;
}

export function dictionaryPath(lang: Language) {
  return `${localePrefix(lang)}/dictionary`;
}

/**
 * Where a glossary term is explained. Japanese terms with a longer
 * explanation have a page of their own; every other term, and every English
 * term, is an entry on the one-page glossary.
 */
export function termPath(lang: Language, id: string) {
  return lang === 'ja' && hasTermPage(id) ? `/dictionary/${id}` : `${dictionaryPath(lang)}#${id}`;
}

export function searchPath(lang: Language) {
  return `${localePrefix(lang)}/search`;
}

export function aboutPath(lang: Language) {
  return `${localePrefix(lang)}/about`;
}

export function contactPath(lang: Language) {
  return `${localePrefix(lang)}/contact`;
}

export function privacyPath(lang: Language) {
  return `${localePrefix(lang)}/privacy`;
}

/** Columns are Japanese only, so these take no language. */
export function articlesPath() {
  return '/articles';
}

export function articlePath(slug: string) {
  return `/articles/${slug}`;
}

/** The career hub, Japanese only like the columns it lists. */
export function careerPath() {
  return '/career';
}

export const OTHER_LANG: Record<Language, Language> = { ja: 'en', en: 'ja' };

/**
 * canonical metadata for a path that exists in both languages. No hreflang:
 * the English pages are noindex, and hreflang must not point at pages kept
 * out of search.
 */
export function alternatesFor(lang: Language, pathFor: (l: Language) => string) {
  return { canonical: `${BASE_URL}${pathFor(lang)}` };
}
