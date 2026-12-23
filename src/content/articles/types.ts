/**
 * 여행 경비 칼럼(/articles)의 글 구조.
 * 화면(React, src/ui/Articles.tsx)과 정적 HTML(scripts/article-pages.ts)이 같은 글을 읽어
 * 같은 문단·표·FAQ 를 만든다. 도시별 물가표를 복사하지 않고, 공식 규정·공식 요금표·이 사이트의
 * 가격 표본을 근거로 사람이 읽을 해설을 담는다.
 */
export type Lang = 'ko' | 'en' | 'ja' | 'zh-TW';

export type ArticleBlock =
  | { k: 'p'; text: string }
  | { k: 'h2'; text: string }
  | { k: 'ul'; items: string[] }
  | { k: 'ol'; items: string[] }
  | { k: 'table'; caption?: string; head: string[]; rows: string[][]; note?: string }
  /** Trip.com 제휴 숙소 큐레이션(src/data/hotel-curation.ts). 리뷰·가격은 링크에서 확인 */
  | { k: 'hotelCuration' }
  /** 실제 사진. 라이선스 확인된 것만, 출처 필드 필수 */
  | { k: 'image'; src: string; alt: string; caption: string; credit: string; creditUrl: string; license: string }
  /** 트립닷컴 제휴 예약 묶음. href 는 공식 플랫폼 발급 URL 그대로 */
  | { k: 'partner'; title: string; note: string; items: Array<{ label: string; href: string; hint: string }> };

export interface ArticleSource {
  label: string;
  url: string;
}

export interface Article {
  slug: string;
  /** 문서 제목(사이트 이름은 화면·메타에서 붙인다) */
  title: string;
  description: string;
  lead: string;
  /** 규정·요금을 마지막으로 확인한 날 */
  updated: string;
  readMinutes: number;
  blocks: ArticleBlock[];
  faq: Array<[string, string]>;
  /** 함께 읽으면 좋은 핵심 도시 가이드 id */
  cities: string[];
  sources: ArticleSource[];
}

/**
 * 글 안의 링크 표기: `[보이는 글](/guide/tokyo)`.
 * 내부 주소에는 화면 언어의 `?lang=` 이 자동으로 붙고, 외부 주소는 새 창으로 연다.
 */
const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** 문단·목록 항목의 인라인 링크를 HTML 로 바꾼다(먼저 이스케이프한 뒤 링크만 되살린다) */
export function inlineHtml(text: string, lang: Lang): string {
  const escaped = escapeHtml(text);
  return escaped.replace(LINK, (_match, label: string, href: string) => {
    if (/^https?:\/\//.test(href)) {
      return `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}<span class="sr-only"> (새 창)</span></a>`;
    }
    const url = href.startsWith('/') ? `${href}${href.includes('?') ? '&' : '?'}lang=${lang}` : href;
    return `<a href="${url}">${label}</a>`;
  });
}

/** 글 전체의 글자 수(공백 제외). 1,500자 이상인지 테스트로 확인한다 */
export function articleCharCount(article: Article): number {
  const body = article.blocks
    .map((b) => {
      if (b.k === 'p' || b.k === 'h2') return b.text;
      if (b.k === 'ul' || b.k === 'ol') return b.items.join(' ');
      if (b.k === 'table') return [...b.head, ...b.rows.flat(), b.note ?? ''].join(' ');
      if (b.k === 'image') return b.caption;
      if (b.k === 'partner') return [b.title, b.note, ...b.items.flatMap((i) => [i.label, i.hint])].join(' ');
      return '';
    })
    .join(' ');
  const faq = article.faq.flat().join(' ');
  return `${article.lead} ${body} ${faq}`.replace(/\s/g, '').length;
}
