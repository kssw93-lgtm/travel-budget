import { createContext, useContext, type ReactNode } from 'react';
import { en } from './en';
import { ja } from './ja';
import { zhTW } from './zh-tw';
import { ko, type Messages } from './ko';

export type Lang = 'ko' | 'en' | 'ja' | 'zh-TW';
/** 가이드 본문 데이터([ko,en,ja] 튜플)가 있는 언어. zh-TW 는 핵심 도시 이름·소개 외 본문을 en 으로 보여 준다 */
export type ContentLang = 'ko' | 'en' | 'ja';
export const contentLang = (lang: Lang): ContentLang => (lang === 'zh-TW' ? 'en' : lang);
export const LANGS: readonly Lang[] = ['ko', 'en', 'ja', 'zh-TW'];
export const messages: Record<Lang, Messages> = { ko, en, ja, 'zh-TW': zhTW };
export const LOCALES: Record<Lang, string> = { ko: 'ko-KR', en: 'en-US', ja: 'ja-JP', 'zh-TW': 'zh-TW' };
/** 언어 고르기 단추에 쓰는 이름(각 언어로) */
export const LANG_NAMES: Record<Lang, string> = { ko: '한국어', en: 'English', ja: '日本語', 'zh-TW': '繁體中文' };
/** 언어별 기본 표시 통화 */
export const DEFAULT_CURRENCY: Record<Lang, string> = { ko: 'KRW', en: 'USD', ja: 'JPY', 'zh-TW': 'TWD' };
export const isLang = (v: unknown): v is Lang => v === 'ko' || v === 'en' || v === 'ja' || v === 'zh-TW';

/** 데이터의 한글·영문·일본어(·번체) 이름 중 화면 언어에 맞는 것. 그 언어 이름이 없으면 영문으로 보인다(zh-TW 본문 fallback) */
export const localName = (lang: Lang, ko = '', en = '', ja = '', zhTW = ''): string =>
  lang === 'ko' ? ko : lang === 'ja' ? ja || en || ko : lang === 'zh-TW' ? zhTW || en || ko : en || ko;

/** `{name}` 자리표시자를 채운다 */
export function fmt(template: string, vars: Record<string, string | number> = {}): string {
  return template.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
}

interface I18n {
  lang: Lang;
  t: Messages;
  locale: string;
}

const Ctx = createContext<I18n>({ lang: 'ko', t: ko, locale: 'ko-KR' });

export function I18nProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <Ctx.Provider value={{ lang, t: messages[lang], locale: LOCALES[lang] }}>{children}</Ctx.Provider>;
}

export const useI18n = () => useContext(Ctx);

export function detectLang(): Lang {
  try {
    const saved = localStorage.getItem('lang');
    if (isLang(saved)) return saved;
  } catch {
    /* 저장소를 못 쓰는 환경 */
  }
  return langFromNavigator(typeof navigator !== 'undefined' ? navigator.language : '');
}

/** 브라우저 언어 → 화면 언어. 번체(대만·홍콩·Hant)만 zh-TW 로 보내고, 간체(zh-CN·zh-Hans 등)는 번체판으로 보내지 않는다 */
export function langFromNavigator(value: string): Lang {
  const nav = value.toLowerCase();
  if (nav === 'zh-tw' || nav === 'zh-hk' || nav.startsWith('zh-hant')) return 'zh-TW';
  return nav.startsWith('ko') ? 'ko' : nav.startsWith('ja') ? 'ja' : 'en';
}
