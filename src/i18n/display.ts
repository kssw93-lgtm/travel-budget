type Lang = 'ko' | 'en' | 'ja' | 'zh-TW';

/** 영어 서수 표기: 1st, 2nd, 3rd, 4th, 11th, 21st … */
export function ordinal(n: number): string {
  const rest = n % 100;
  if (rest >= 11 && rest <= 13) return `${n}th`;
  return `${n}${{ 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] ?? 'th'}`;
}

/**
 * 영어 화면의 "1 nights"·"1 days" 같은 복수형 실수를 바로잡는다.
 * 문구 파일은 세 언어가 같은 자리표시자를 써야 해서(테스트) 단수 문형은 화면에서 처리한다.
 */
export function fixEnPlural(lang: Lang, text: string): string {
  if (lang !== 'en') return text;
  return text.replace(/\b1 (nights|days)\b/g, (_match, word: string) => `1 ${word.slice(0, -1)}`);
}
