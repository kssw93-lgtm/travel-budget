/**
 * 여행 경비 칼럼(/articles, /articles/{slug})의 정적 HTML.
 * 화면(src/ui/Articles.tsx)과 같은 글 데이터를 읽어 같은 문단·표·FAQ 를 만든다.
 * 글 본문은 한국어로만 쓰므로 정적 파일도 한국어 하나만 만들고, 그 밖의 언어 주소는 Worker 가 한국어 주소로 돌린다.
 */
import { ARTICLES, ARTICLE_UI, articlePath, ARTICLE_HUB_PATH, type Article } from '../src/content/articles';
import { articleCharCount, inlineHtml } from '../src/content/articles/types';
import { en } from '../src/i18n/en';
import { ja } from '../src/i18n/ja';
import { ko } from '../src/i18n/ko';
import { cityById } from '../src/data/catalog';
import { guidePath } from '../src/core/guide';
import { BUDGET_FIT_RUBRIC, HOTEL_CURATION, HOTEL_CURATION_CHECKED, HOTEL_CURATION_VISIBLE } from '../src/data/hotel-curation';
import { tripPartnerLink } from '../src/data/partner-links';
import { escapeHtml as e, type PageMeta } from './site-files';

const BRAND = { ko: ko.meta.brand, en: en.meta.brand, ja: ja.meta.brand } as const;
export const ARTICLE_LANG = 'ko' as const;


/** 숙소 큐레이션 정적 HTML. 화면(src/ui/Articles.tsx)과 같은 데이터·링크·고지 */
function hotelCurationHtml(): string {
  const rubric = BUDGET_FIT_RUBRIC.map((r) => `<tr><th scope="row">${e(r.item)}</th><td>${r.points}점</td><td>${e(r.how)}</td></tr>`).join('');
  const cities = HOTEL_CURATION.slice(0, HOTEL_CURATION_VISIBLE).map((city) => {
    const tiers = city.tiers.map((tier) => `<li><strong>${e(tier.tier)} · ${e(tier.area)}</strong> — ${e(tier.why)}. 주의: ${e(tier.watch)}.</li>`).join('');
    return `<div class="hotel-curation-city"><h3>${e(city.cityKo)} 숙소, 예산 등급별로 어디부터 볼까</h3><ul>${tiers}</ul><p><a href="${e(tripPartnerLink('ko', 'hotel', city.cityId))}" target="_blank" rel="sponsored noopener noreferrer" class="partner-link-action">Trip.com에서 ${e(city.cityKo)} 숙소 리뷰·총액 확인</a> <a href="${guidePath(city.cityId)}?lang=ko">${e(city.cityKo)} 여행 경비 가이드</a></p></div>`;
  }).join('');
  return `<section class="hotel-curation" aria-label="도시별 숙소 큐레이션"><p class="hint">${HOTEL_CURATION_CHECKED} 확인 · 숙소 평점·리뷰·실시간 총액은 각 링크의 Trip.com 화면이 기준입니다. 아래 동네·등급은 이 사이트가 예산 기준으로 고른 출발점이며 숙박 후기가 아닙니다.</p><div class="table-wrap" tabindex="0"><table><caption>예산 적합도 100점 산식</caption><thead><tr><th scope="col">항목</th><th scope="col">배점</th><th scope="col">보는 법</th></tr></thead><tbody>${rubric}</tbody></table></div>${cities}<p class="muted partner-link-disclosure">광고·제휴 링크입니다. 예약이 완료되면 이 사이트가 수수료를 받을 수 있습니다. 수수료는 숙소 순위·예산 적합도 산식에 영향을 주지 않습니다.</p></section>`;
}

/** 글 블록 → 정적 HTML. 화면과 같은 표·목록 구조를 쓴다 */
export function blocksHtml(article: Article): string {
  const out: string[] = [];
  for (const block of article.blocks) {
    if (block.k === 'hotelCuration') {
      out.push(hotelCurationHtml());
    } else if (block.k === 'h2') {
      out.push(`        <h2>${e(block.text)}</h2>`);
    } else if (block.k === 'p') {
      out.push(`        <p>${inlineHtml(block.text, ARTICLE_LANG)}</p>`);
    } else if (block.k === 'image') {
      out.push(
        `        <figure class="article-photo"><img src="${e(block.src)}" alt="${e(block.alt)}" loading="lazy" />` +
          `<figcaption>${e(block.caption)} <a href="${e(block.creditUrl)}" target="_blank" rel="noopener noreferrer">사진: ${e(block.credit)} / ${e(block.license)}</a></figcaption></figure>`,
      );
    } else if (block.k === 'partner') {
      const items = block.items
        .map(
          (item) =>
            `<li><a href="${e(item.href)}" target="_blank" rel="sponsored noopener noreferrer" class="partner-link-action">${e(item.label)}</a> <small>${e(item.hint)}</small></li>`,
        )
        .join('');
      out.push(
        `        <section class="article-partner"><h3>${e(block.title)}</h3><p>${e(block.note)}</p><ul>${items}</ul>` +
          `<p class="muted partner-link-disclosure">위 링크로 예약하면 이 사이트가 트립닷컴에서 수수료를 받을 수 있습니다. 예약 가격은 날짜·조건에 따라 달라지니 결제 전에 최종 금액을 확인하세요.</p></section>`,
      );
    } else if (block.k === 'ul' || block.k === 'ol') {
      out.push(`        <${block.k}>${block.items.map((item) => `<li>${inlineHtml(item, ARTICLE_LANG)}</li>`).join('')}</${block.k}>`);
    } else {
      const caption = block.caption ? `<caption>${e(block.caption)}</caption>` : '';
      const head = `<thead><tr>${block.head.map((cell) => `<th scope="col">${e(cell)}</th>`).join('')}</tr></thead>`;
      const body = `<tbody>${block.rows
        .map((row) => `<tr>${row.map((cell, i) => (i === 0 ? `<th scope="row">${e(cell)}</th>` : `<td>${e(cell)}</td>`)).join('')}</tr>`)
        .join('')}</tbody>`;
      const note = block.note ? `<p class="hint">${e(block.note)}</p>` : '';
      out.push(`        <div class="table-wrap" tabindex="0"><table>${caption}${head}${body}</table></div>${note}`);
    }
  }
  return out.join('\n');
}

/** 글 하단: FAQ → 함께 볼 링크 → 출처 */
function articleFooterHtml(article: Article): string {
  const ui = ARTICLE_UI[ARTICLE_LANG];
  const faq = `        <h2>${e(ui.faqTitle)}</h2><dl>${article.faq
    .map(([q, a]) => `<dt>${e(q)}</dt><dd>${e(a)}</dd>`)
    .join('')}</dl>`;
  const cityLinks = article.cities
    .map((id) => cityById(id))
    .filter((city): city is NonNullable<typeof city> => Boolean(city))
    .map((city) => `<li><a href="${guidePath(city.id)}?lang=${ARTICLE_LANG}">${e(city.nameKo)} 여행 경비</a></li>`)
    .join('');
  const related =
    `        <h2>${e(ui.relatedTitle)}</h2><ul>` +
    `<li><a href="/?lang=${ARTICLE_LANG}">${e(ui.homeLink)}</a></li>` +
    `<li><a href="/compare?lang=${ARTICLE_LANG}">도시별 하루 경비 비교</a></li>` +
    `<li><a href="/guide/currency?lang=${ARTICLE_LANG}">환전·해외결제 가이드</a></li>` +
    `<li><a href="${ARTICLE_HUB_PATH}?lang=${ARTICLE_LANG}">${e(ui.backToHub)}</a></li>` +
    cityLinks +
    '</ul>';
  const sources = `        <h2>${e(ui.sourcesTitle)}</h2><ul>${article.sources
    .map((source) => {
      const href = source.url.startsWith('/') ? `${source.url}${source.url.includes('?') ? '&' : '?'}lang=${ARTICLE_LANG}` : source.url;
      const external = /^https?:/.test(source.url) ? ' target="_blank" rel="noopener noreferrer"' : '';
      return `<li><a href="${e(href)}"${external}>${e(source.label)}</a></li>`;
    })
    .join('')}</ul>`;
  return [faq, related, sources].join('\n');
}

/** 글 본문(정적 HTML 안 `<div class="fallback">`) */
export function articleBodyHtml(article: Article): string {
  const ui = ARTICLE_UI[ARTICLE_LANG];
  return [
    `        <nav><a href="${ARTICLE_HUB_PATH}?lang=${ARTICLE_LANG}">${e(ui.hubTitle)}</a></nav>`,
    `        <h1>${e(article.title)}</h1>`,
    `        <p class="lead">${e(article.lead)}</p>`,
    `        <p class="hint">${e(ui.updated.replace('{date}', article.updated))} · ${e(ui.readMinutes.replace('{n}', String(article.readMinutes)))}</p>`,
    blocksHtml(article),
    articleFooterHtml(article),
  ].join('\n');
}

export function articlePageMeta(article: Article): PageMeta {
  const ui = ARTICLE_UI[ARTICLE_LANG];
  return {
    title: `${article.title} — ${BRAND.ko}`,
    description: article.description,
    path: articlePath(article.slug),
    lang: ARTICLE_LANG,
    alternates: [ARTICLE_LANG],
    ld: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          headline: article.title,
          description: article.description,
          inLanguage: ARTICLE_LANG,
          dateModified: article.updated,
          author: { '@type': 'Organization', name: BRAND.ko },
          publisher: { '@type': 'Organization', name: BRAND.ko },
          mainEntityOfPage: articlePath(article.slug),
          about: '해외여행 경비와 절약',
          wordCount: articleCharCount(article),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: ui.hubTitle, item: `${ARTICLE_HUB_PATH}?lang=${ARTICLE_LANG}` },
            { '@type': 'ListItem', position: 2, name: article.title },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: article.faq.map(([question, answer]) => ({
            '@type': 'Question',
            name: question,
            acceptedAnswer: { '@type': 'Answer', text: answer },
          })),
        },
      ],
    },
    fallbackHtml: articleBodyHtml(article),
  };
}

export function articleHubMeta(): PageMeta {
  const ui = ARTICLE_UI[ARTICLE_LANG];
  const list = ARTICLES.map(
    (article) =>
      `          <li><h3><a href="${articlePath(article.slug)}?lang=${ARTICLE_LANG}">${e(article.title)}</a></h3>` +
      `<p>${e(article.description)}</p>` +
      `<p class="hint">${e(ui.updated.replace('{date}', article.updated))} · ${e(ui.readMinutes.replace('{n}', String(article.readMinutes)))}</p></li>`,
  ).join('\n');
  const body = [
    `        <h1>${e(ui.hubTitle)}</h1>`,
    `        <p class="lead">${e(ui.hubLead)}</p>`,
    `        <h2>${e(ui.hubHowToTitle)}</h2><ol>${ui.hubHowTo.map((item) => `<li>${e(item)}</li>`).join('')}</ol>`,
    `        <h2>${e(ui.listTitle)}</h2>\n        <ul class="article-list">\n${list}\n        </ul>`,
    `        <p><a href="/?lang=${ARTICLE_LANG}">${e(ui.homeLink)}</a> · <a href="/guides?lang=${ARTICLE_LANG}">${e(ko.cityGuide.indexTitle)}</a> · <a href="/guide/currency?lang=${ARTICLE_LANG}">${e(ko.cityGuide.currencyNav)}</a></p>`,
  ].join('\n');
  return {
    title: `${ui.hubTitle} — ${BRAND.ko}`,
    description: ui.hubDescription,
    path: ARTICLE_HUB_PATH,
    lang: ARTICLE_LANG,
    alternates: [ARTICLE_LANG],
    ld: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: ui.hubTitle,
      description: ui.hubDescription,
      inLanguage: ARTICLE_LANG,
      hasPart: ARTICLES.map((article) => ({ '@type': 'Article', headline: article.title, url: articlePath(article.slug) })),
    },
    fallbackHtml: body,
  };
}
