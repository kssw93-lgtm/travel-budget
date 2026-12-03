export type SiteLanguage = 'ko' | 'en' | 'ja';

/** The calculator home has a stable language-specific path for English and Japanese. */
export function localizedPagePath(pathname: string, lang: SiteLanguage): string {
  if (pathname === '/' || pathname === '/en' || pathname === '/ja') return lang === 'ko' ? '/' : `/${lang}`;
  return pathname;
}

export function localizedPageUrl(site: string, pathname: string, lang: SiteLanguage): string {
  return `${site}${localizedPagePath(pathname, lang)}?lang=${lang}`;
}
