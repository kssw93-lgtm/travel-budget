type Lang = 'ko' | 'en' | 'ja' | 'zh-TW';

const HANGUL = /[\uac00-\ud7a3]/;

/**
 * 가격 출처 이름을 화면 언어에 맞춰 보여 준다.
 * 한국어 이름은 한국어 화면에서만 그대로 쓰고, 그 밖의 언어 화면에서는 출처 사이트의 도메인을 보여 준다.
 * (출처 이름은 조사할 때 적은 한국어 설명이라 번역본이 없고, 그대로 두면 다른 언어 화면에 한국어가 섞인다)
 */
export function sourceLabel(lang: Lang, name: string | undefined | null, url: string | undefined | null): string {
  const text = (name ?? '').trim();
  if (lang === 'ko' || !HANGUL.test(text)) return text;
  return hostOf(url) ?? text;
}

/** 출처 주소에서 www. 를 뺀 도메인. 주소가 없거나 잘못되었으면 null */
export function hostOf(url: string | undefined | null): string | null {
  if (!url) return null;
  try {
    const host = new URL(url).hostname.toLowerCase().replace(/^www\./, '');
    return host || null;
  } catch {
    return null;
  }
}
