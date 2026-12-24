import { ARTICLES, ARTICLE_UI, articleBySlug, articlePath, ARTICLE_HUB_PATH, inlineHtml, type Article } from '../content/articles';
import type { Lang } from '../i18n';
import { cityById } from '../data/catalog';
import { guidePath } from '../core/guide';
import { localizedPagePath } from '../core/site-url';
import { fmt, useI18n } from '../i18n';
import { InternalLink, type Go } from './App';
import { BUDGET_FIT_RUBRIC, HOTEL_CURATION, HOTEL_CURATION_CHECKED, HOTEL_CURATION_VISIBLE } from '../data/hotel-curation';
import { tripPartnerLink } from '../data/partner-links';
import { ExternalLink } from './ExternalLink';

/** 목록에서 쓰는 날짜·읽기 시간 안내 */
function MetaLine({ article, lang }: { article: Article; lang: Lang }) {
  const ui = ARTICLE_UI[lang];
  return (
    <p className="hint">
      {fmt(ui.updated, { date: article.updated })} · {fmt(ui.readMinutes, { n: article.readMinutes })}
    </p>
  );
}


/** 숙소 큐레이션: 동네·예산등급·산식은 우리가, 리뷰·총액은 Trip.com 링크에서 확인 */
function HotelCuration({ lang, go }: { lang: Lang; go: Go }) {
  const { t } = useI18n();
  return (
    <section className="hotel-curation" data-testid="hotel-curation" aria-label="도시별 숙소 큐레이션">
      <p className="hint">{HOTEL_CURATION_CHECKED} 확인 · 숙소 평점·리뷰·실시간 총액은 각 링크의 Trip.com 화면이 기준입니다. 아래 동네·등급은 이 사이트가 예산 기준으로 고른 출발점이며 숙박 후기가 아닙니다.</p>
      <div className="table-wrap" tabIndex={0}><table>
        <caption>예산 적합도 100점 산식</caption>
        <thead><tr><th scope="col">항목</th><th scope="col">배점</th><th scope="col">보는 법</th></tr></thead>
        <tbody>{BUDGET_FIT_RUBRIC.map((r) => (<tr key={r.item}><th scope="row">{r.item}</th><td>{r.points}점</td><td>{r.how}</td></tr>))}</tbody>
      </table></div>
      {HOTEL_CURATION.slice(0, HOTEL_CURATION_VISIBLE).map((city) => (
        <div key={city.cityId} className="hotel-curation-city">
          <h3>{city.cityKo} 숙소, 예산 등급별로 어디부터 볼까</h3>
          <ul>
            {city.tiers.map((tier) => (
              <li key={tier.tier}><strong>{tier.tier} · {tier.area}</strong> — {tier.why}. 주의: {tier.watch}.</li>
            ))}
          </ul>
          <p>
            <ExternalLink href={tripPartnerLink(lang, 'hotel', city.cityId)} className="partner-link-action" rel="sponsored">
              Trip.com에서 {city.cityKo} 숙소 리뷰·총액 확인
            </ExternalLink>{' '}
            <InternalLink to={`${guidePath(city.cityId)}?lang=${lang}`} go={go}>{city.cityKo} 여행 경비 가이드</InternalLink>
          </p>
        </div>
      ))}
      <p className="muted partner-link-disclosure">광고·제휴 링크입니다. {t.partners.disclosure} 수수료는 숙소 순위·예산 적합도 산식에 영향을 주지 않습니다.</p>
    </section>
  );
}

/** 글 블록 렌더러. 정적 HTML(scripts/article-pages.ts)과 같은 구조를 만든다 */
function Blocks({ article, lang, go }: { article: Article; lang: Lang; go: Go }) {
  return (
    <>
      {article.blocks.map((block, index) => {
        if (block.k === 'hotelCuration') return <HotelCuration key={index} lang={lang} go={go} />;
        if (block.k === 'h2') return <h2 key={index}>{block.text}</h2>;
        if (block.k === 'p') return <p key={index} dangerouslySetInnerHTML={{ __html: inlineHtml(block.text, lang) }} />;
        if (block.k === 'image') {
          return (
            <figure key={index} className="article-photo">
              <img src={block.src} alt={block.alt} loading="lazy" />
              <figcaption>
                {block.caption}{' '}
                <a href={block.creditUrl} target="_blank" rel="noopener noreferrer">
                  사진: {block.credit} / {block.license}
                </a>
              </figcaption>
            </figure>
          );
        }
        if (block.k === 'partner') {
          return (
            <section key={index} className="article-partner" aria-label={block.title}>
              <h3>{block.title}</h3>
              <p>{block.note}</p>
              <ul>
                {block.items.map((item) => (
                  <li key={item.href + item.label}>
                    <a href={item.href} target="_blank" rel="sponsored noopener noreferrer" className="partner-link-action">
                      {item.label}
                    </a>{' '}
                    <small>{item.hint}</small>
                  </li>
                ))}
              </ul>
              <p className="muted partner-link-disclosure">
                위 링크로 예약하면 이 사이트가 트립닷컴에서 수수료를 받을 수 있습니다. 예약 가격은 날짜·조건에 따라 달라지니 결제 전에 최종 금액을 확인하세요.
              </p>
            </section>
          );
        }
        if (block.k === 'ul' || block.k === 'ol') {
          const List = block.k;
          return (
            <List key={index}>
              {block.items.map((item, i) => (
                <li key={i} dangerouslySetInnerHTML={{ __html: inlineHtml(item, lang) }} />
              ))}
            </List>
          );
        }
        return (
          <div key={index}>
            <div className="table-wrap" tabIndex={0}>
              <table>
                {block.caption ? <caption>{block.caption}</caption> : null}
                <thead>
                  <tr>
                    {block.head.map((cell, i) => (
                      <th key={i} scope="col">
                        {cell}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row, r) => (
                    <tr key={r}>
                      {row.map((cell, c) =>
                        c === 0 ? (
                          <th key={c} scope="row">
                            {cell}
                          </th>
                        ) : (
                          <td key={c}>{cell}</td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {block.note ? <p className="hint">{block.note}</p> : null}
          </div>
        );
      })}
    </>
  );
}

/** 여행 경비 칼럼 목록(/articles) */
export function ArticlesHub({ go }: { go: Go }) {
  const { lang } = useI18n();
  const ui = ARTICLE_UI[lang];
  return (
    <article className="card prose articles-hub" data-testid="articles-hub">
      {lang !== 'ko' && (
        <p className="notice" role="note" lang={lang}>
          {ui.koreanOnlyNotice}
        </p>
      )}
      <h1 tabIndex={-1}>{ui.hubTitle}</h1>
      <p className="lead">{ui.hubLead}</p>
      {ui.hubHowTo.length > 0 && (
        <>
          <h2>{ui.hubHowToTitle}</h2>
          <ol>
            {ui.hubHowTo.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </>
      )}
      <h2>{ui.listTitle}</h2>
      <ul className="article-list">
        {ARTICLES.map((article) => (
          <li key={article.slug}>
            <h3>
              <InternalLink to={`${articlePath(article.slug)}?lang=${lang}`} go={go}>
                {article.title}
              </InternalLink>
            </h3>
            <p>{article.description}</p>
            <MetaLine article={article} lang={lang} />
          </li>
        ))}
      </ul>
      <p>
        <InternalLink to={`${localizedPagePath('/', lang)}?lang=${lang}`} go={go}>
          {ui.homeLink}
        </InternalLink>
      </p>
    </article>
  );
}

/** 칼럼 한 편(/articles/{slug}) */
export function ArticlePage({ go, article }: { go: Go; article: Article }) {
  const { lang } = useI18n();
  const ui = ARTICLE_UI[lang];
  const cities = article.cities.map((id) => cityById(id)).filter((city): city is NonNullable<typeof city> => Boolean(city));
  return (
    <article className="card prose article" data-testid="article" data-slug={article.slug}>
      {lang !== 'ko' && (
        <p className="notice" role="note" lang={lang}>
          {ui.koreanOnlyNotice}
        </p>
      )}
      <nav className="article-back">
        <InternalLink to={`${ARTICLE_HUB_PATH}?lang=${lang}`} go={go}>
          {ui.hubTitle}
        </InternalLink>
      </nav>
      <h1 tabIndex={-1}>{article.title}</h1>
      <p className="lead">{article.lead}</p>
      <MetaLine article={article} lang={lang} />
      <Blocks article={article} lang={lang} go={go} />
      <h2>{ui.faqTitle}</h2>
      <dl>
        {article.faq.map(([question, answer]) => (
          <div key={question}>
            <dt>{question}</dt>
            <dd>{answer}</dd>
          </div>
        ))}
      </dl>
      <h2>{ui.relatedTitle}</h2>
      <ul>
        <li>
          <InternalLink to={`${localizedPagePath('/', lang)}?lang=${lang}`} go={go}>
            {ui.homeLink}
          </InternalLink>
        </li>
        <li>
          <InternalLink to={`/compare?lang=${lang}`} go={go}>
            도시별 하루 경비 비교
          </InternalLink>
        </li>
        <li>
          <InternalLink to={`/guide/currency?lang=${lang}`} go={go}>
            환전·해외결제 가이드
          </InternalLink>
        </li>
        {cities.map((city) => (
          <li key={city.id}>
            <InternalLink to={`${guidePath(city.id)}?lang=${lang}`} go={go}>
              {city.nameKo} 여행 경비
            </InternalLink>
          </li>
        ))}
      </ul>
      <h2>{ui.sourcesTitle}</h2>
      <ul>
        {article.sources.map((source) => (
          <li key={source.url}>
            {/^https?:/.test(source.url) ? (
              <a href={source.url} target="_blank" rel="noopener noreferrer">
                {source.label}
                <span className="sr-only"> (새 창)</span>
              </a>
            ) : (
              <InternalLink to={source.url} go={go}>
                {source.label}
              </InternalLink>
            )}
          </li>
        ))}
      </ul>
      <p>
        <InternalLink to={`${ARTICLE_HUB_PATH}?lang=${lang}`} go={go}>
          {ui.backToHub}
        </InternalLink>
      </p>
    </article>
  );
}

/** 없는 글 주소는 목록으로 돌려보낸다(정적 HTML 은 서버가 404 를 준다) */
export const articleForRoute = (slug?: string) => (slug ? articleBySlug(slug) : undefined);

/** 주소의 글 조각을 풀어 글 또는 목록을 그린다 */
export function ArticleRoute({ go, slug }: { go: Go; slug?: string }) {
  const article = articleForRoute(slug);
  return article ? <ArticlePage go={go} article={article} /> : <ArticlesHub go={go} />;
}
