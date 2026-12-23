import { ARTICLES_A } from './articles-a';
import { ARTICLES_B } from './articles-b';
import { ARTICLES_C } from './articles-c';
import { ARTICLES_D } from './articles-d';
import type { Article, Lang } from './types';

export type { Article, ArticleBlock, ArticleSource, Lang } from './types';
export { articleCharCount, inlineHtml } from './types';

/** 여행 경비 칼럼. 도시 물가표와 별개로 규정·요금표·이 사이트 표본을 해설한 글 */
export const ARTICLES: Article[] = [...ARTICLES_D, ...ARTICLES_A, ...ARTICLES_B, ...ARTICLES_C];

const BY_SLUG = new Map(ARTICLES.map((article) => [article.slug, article]));

export const articleBySlug = (slug: string): Article | undefined => BY_SLUG.get(slug);

export const ARTICLE_HUB_PATH = '/articles';
export const articlePath = (slug: string) => `${ARTICLE_HUB_PATH}/${slug}`;

interface ArticleUi {
  /** 목록·푸터에 쓰는 이름 */
  navLabel: string;
  hubTitle: string;
  hubDescription: string;
  hubLead: string;
  hubHowToTitle: string;
  hubHowTo: string[];
  listTitle: string;
  readMinutes: string;
  updated: string;
  faqTitle: string;
  sourcesTitle: string;
  relatedTitle: string;
  backToHub: string;
  /** 글 본문은 한국어로만 있다. 다른 언어 화면에서 보여 주는 안내 */
  koreanOnlyNotice: string;
  homeLink: string;
}

export const ARTICLE_UI: Record<Lang, ArticleUi> = {
  ko: {
    navLabel: '여행 경비 칼럼',
    hubTitle: '여행 경비 칼럼',
    hubDescription:
      '환전 수수료, 일본 교통패스, 동남아 결제, 유럽 관광세, 2026~2027 새 규정, 인원별 경비 구조, 공항 이동, 여행자보험, 숙소 총액 비교까지. 공식 규정과 요금표로 확인한 여행 경비 해설 모음입니다.',
    hubLead:
      '도시 물가표만으로는 알 수 없는 것들을 정리했습니다. 수수료가 어디서 새는지, 어떤 패스가 본전인지, 새 규정이 내 여행에 얼마를 더하는지 공식 자료로 계산했습니다.',
    hubHowToTitle: '이 칼럼을 쓰는 순서',
    hubHowTo: [
      '항공권과 숙소를 예약하기 전에 해당 도시 글을 먼저 봅니다. 숙박세·입장료·입국 허가처럼 예약 후에는 바꾸기 어려운 비용이 여기에 있습니다.',
      '현지에서 쓸 돈은 도시 가이드와 계산기로 계산합니다. 이 칼럼은 그 금액에 붙는 수수료·세금·교통권을 다룹니다.',
      '규정과 요금은 시행일 전후로 바뀝니다. 각 글의 확인일과 출처 링크를 보고, 출발 2주 전에 한 번 더 확인하세요.',
    ],
    listTitle: '칼럼 목록',
    readMinutes: '약 {n}분',
    updated: '{date} 확인',
    faqTitle: '자주 묻는 질문',
    sourcesTitle: '출처와 확인일',
    relatedTitle: '함께 보면 좋은 계산기·도시 가이드',
    backToHub: '칼럼 전체 보기',
    koreanOnlyNotice: '',
    homeLink: '여행 경비 계산기',
  },
  en: {
    navLabel: 'Trip cost columns',
    hubTitle: 'Trip cost columns',
    hubDescription:
      'Fees, transit passes, payment habits, tourist taxes and airport transfers worked out from official rules and fare tables. Written in Korean.',
    hubLead:
      'These columns go beyond city price tables: where fees leak, which pass pays off, and what new rules add to a trip. The articles are written in Korean.',
    hubHowToTitle: 'How to use these columns',
    hubHowTo: [],
    listTitle: 'Columns',
    readMinutes: '{n} min read',
    updated: 'checked {date}',
    faqTitle: 'FAQ',
    sourcesTitle: 'Sources and check date',
    relatedTitle: 'Calculators and city guides',
    backToHub: 'All columns',
    koreanOnlyNotice: 'This column is written in Korean. The city guides and the calculator are available in English and Japanese.',
    homeLink: 'Travel budget calculator',
  },
  ja: {
    navLabel: '旅行費用コラム',
    hubTitle: '旅行費用コラム',
    hubDescription:
      '両替手数料、日本の交通パス、東南アジアの支払い、ヨーロッパの観光税、2026〜2027年の新ルール、人数別の費用、空港からの移動を公式資料で整理しました。記事は韓国語です。',
    hubLead:
      '都市の物価表だけでは分からないことをまとめました。手数料がどこで発生するか、どのパスが得か、新しいルールでいくら増えるかを公式資料で計算しています。',
    hubHowToTitle: 'コラムの使い方',
    hubHowTo: [],
    listTitle: 'コラム一覧',
    readMinutes: '約{n}分',
    updated: '{date} 確認',
    faqTitle: 'よくある質問',
    sourcesTitle: '出典と確認日',
    relatedTitle: '計算機・都市ガイド',
    backToHub: 'コラム一覧へ',
    koreanOnlyNotice: 'このコラムは韓国語で書かれています。都市ガイドと計算機は英語・日本語でもご利用いただけます。',
    homeLink: '旅行費用計算機',
  },
  'zh-TW': {
    navLabel: '旅遊花費專欄',
    hubTitle: '旅遊花費專欄',
    hubDescription:
      '以官方規定與價目表整理的換匯手續費、交通票券、付款方式、觀光稅與機場接送說明。文章以韓文撰寫。',
    hubLead:
      '這些專欄補足城市物價表看不到的部分：手續費從哪裡產生、哪種票券划算、新規定會讓行程多花多少。文章以韓文撰寫。',
    hubHowToTitle: '如何使用這些專欄',
    hubHowTo: [],
    listTitle: '專欄列表',
    readMinutes: '約 {n} 分鐘',
    updated: '{date} 查證',
    faqTitle: '常見問題',
    sourcesTitle: '來源與查證日期',
    relatedTitle: '計算機與城市指南',
    backToHub: '全部專欄',
    koreanOnlyNotice: '本專欄以韓文撰寫。城市指南與計算機提供繁體中文、英文與日文。',
    homeLink: '旅遊預算計算機',
  },
};
