export type SiteLanguage = 'ko' | 'en' | 'ja' | 'zh-TW';

/**
 * The calculator home has a stable language-specific path for English and Japanese.
 * zh-TW is a small trial and deliberately has no new path: it stays on `/?lang=zh-TW`.
 */
export function localizedPagePath(pathname: string, lang: SiteLanguage): string {
  if (pathname === '/' || pathname === '/en' || pathname === '/ja') return lang === 'en' || lang === 'ja' ? `/${lang}` : '/';
  return pathname;
}

export function localizedPageUrl(site: string, pathname: string, lang: SiteLanguage): string {
  return `${site}${localizedPagePath(pathname, lang)}?lang=${lang}`;
}
