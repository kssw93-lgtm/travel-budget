import { lazy, Suspense, useCallback, useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { cities, cityById, dataDate } from '../data/catalog';
import { prefetchCitySamples } from '../data/samples';
import { I18nProvider, LANG_NAMES, LANGS, detectLang, fmt, messages, type Lang } from '../i18n';
import { AdSlot } from './AdSlot';
import { Calculator } from './Calculator';
import { About, Privacy, Terms } from './InfoPages';
import { routeOf } from './pages';
import { applyMeta } from './meta';
import { calculatorPath, calcMemory, readLang, withLang } from './urlState';
import { currentLoc, isPreview, pushLoc, replaceLoc, type Loc } from './router';
import { hasPublisherContent } from '../core/ad-policy';
import { STATIC_RATES } from '../core/rates/static';

/** 머리글 사이트 이름 */
const BRAND: Record<Lang, string> = { ko: '여행 경비 계산', en: 'Travel Budget', ja: '旅行費用計算', 'zh-TW': '旅遊預算計算' };

export type Go = (to: string) => void;

const HowItWorks = lazy(() => import('./HowItWorks').then((module) => ({ default: module.HowItWorks })));
const CostComparePage = lazy(() => import('./CostCompare').then((module) => ({ default: module.CostComparePage })));
const CityGuidePage = lazy(() => import('./CityGuide').then((module) => ({ default: module.CityGuidePage })));
const GuideIndex = lazy(() => import('./CityGuide').then((module) => ({ default: module.GuideIndex })));
const CurrencyGuidePage = lazy(() => import('./CurrencyGuide').then((module) => ({ default: module.CurrencyGuidePage })));
const ArticleRoute = lazy(() => import('./Articles').then((module) => ({ default: module.ArticleRoute })));


const current = (): Loc => currentLoc();

function useLocation(): [Loc, Go] {
  const [loc, setLoc] = useState<Loc>(current);
  useEffect(() => {
    const onPop = () => setLoc(current());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  const go = useCallback<Go>((to) => {
    pushLoc(to);
    setLoc(current());
  }, []);
  return [loc, go];
}

/** 광고 대상 페이지와 도구·탐색 페이지 사이에서는 새 문서로 이동해 페이지별 광고 정책을 적용한다. */
export function InternalLink({ to, go, children, ...rest }: { to: string; go: Go; children: ReactNode; className?: string; 'aria-current'?: 'page' }) {
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const target = new URL(to, window.location.href);
    if (!isPreview && hasPublisherContent(currentLoc().pathname) !== hasPublisherContent(target.pathname)) return;
    e.preventDefault();
    go(to);
  };
  return (
    <a href={to} onClick={onClick} {...rest}>
      {children}
    </a>
  );
}

export function App() {
  const [loc, go] = useLocation();
  const [lang, setLang] = useState<Lang>(() => readLang(currentLoc().search) ?? detectLang());
  const t = messages[lang];
  const route = routeOf(loc.pathname, cities.map((c) => c.id));
  const page = route.page;
  const guideCity = route.cityId ? cityById(route.cityId) : undefined;
  const first = useRef(true);
  const aboutSearch = page === 'calculator' && calcMemory.search ? withLang(calcMemory.search, lang) : `?lang=${lang}`;

  // 언어·페이지가 바뀌면 문서 언어와 SEO 메타를 갱신하고 언어 선택을 기억한다
  useEffect(() => {
    applyMeta(lang, route, guideCity);
    try {
      localStorage.setItem('lang', lang);
    } catch {
      /* 저장소를 못 쓰는 환경 */
    }
    if (page !== 'calculator') {
      const next = `${loc.pathname}${withLang(loc.search, lang)}${loc.hash}`;
      if (next !== `${loc.pathname}${loc.search}${loc.hash}`) replaceLoc(next);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, page, guideCity, loc.pathname, loc.search, loc.hash]);

  // 페이지 이동 시: 앵커가 있으면 그 위치로, 없으면 맨 위로 가고 본문 제목에 포커스(스크린리더 안내)
  useEffect(() => {
    if (first.current) {
      first.current = false;
      if (!loc.hash) return;
    }
    const target = loc.hash ? document.getElementById(decodeURIComponent(loc.hash.slice(1))) : null;
    if (target) {
      target.scrollIntoView();
      target.focus({ preventScroll: true });
    } else {
      window.scrollTo(0, 0);
      document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true });
    }
  }, [loc.pathname, loc.hash]);

  // 도시 가이드로 들어오면 화면 조각(CityGuide)과 가격 표본 청크를 나란히 받는다
  useEffect(() => {
    if (guideCity) prefetchCitySamples(guideCity);
  }, [guideCity]);

  const calcHref = `${calculatorPath('/', lang)}${calcMemory.search || `?lang=${lang}`}`;

  return (
    <I18nProvider lang={lang}>
      <a className="skip" href="#main">{t.nav.skip}</a>
      <header className="site-header">
        <div className="wrap bar">
          <InternalLink className="brand" to={calcHref} go={go}>
            <svg className="brand-mark" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="var(--brand)" /><path d="M7 17l18-8-6 15-3-6z" fill="var(--brand-ink)" /></svg>
            {BRAND[lang]}
          </InternalLink>
          <nav aria-label={t.nav.main}>
            <InternalLink to={calcHref} go={go} aria-current={page === 'calculator' ? 'page' : undefined}>{t.nav.calculator}</InternalLink>
            <InternalLink to={`/guides?lang=${lang}`} go={go} aria-current={page === 'guides' || page === 'guide' || page === 'compare' ? 'page' : undefined}>{t.nav.guides}</InternalLink>
            <InternalLink to={`/articles?lang=${lang}`} go={go} aria-current={page === 'articles' ? 'page' : undefined}>{t.nav.columns}</InternalLink>
            <InternalLink to={`/about${aboutSearch}`} go={go} aria-current={page === 'about' ? 'page' : undefined}>{t.footer.about}</InternalLink>
          </nav>
          <div className="lang" role="group" aria-label={t.nav.language}>
            {LANGS.map((l) => (
              <button key={l} type="button" lang={l} aria-pressed={lang === l} onClick={() => setLang(l)}>
                {LANG_NAMES[l]}
              </button>
            ))}
          </div>
        </div>
      </header>
      <div className="shell">
        <div className="ad-rail">
          <AdSlot name="rail-left" />
        </div>
        <main id="main" className="wrap" tabIndex={-1}>
          {isPreview && (
            <p className="notice preview-banner" role="note" data-testid="preview-banner">
              {fmt(t.preview.banner, { date: STATIC_RATES.asOf })}
            </p>
          )}
          <Suspense fallback={<p className="card" role="status">{t.home.loadingData}</p>}>
            {page === 'about' ? (
              <About />
            ) : page === 'privacy' ? (
              <Privacy />
            ) : page === 'terms' ? (
              <Terms />
            ) : page === 'guides' ? (
              <GuideIndex go={go} />
            ) : page === 'compare' ? (
              <CostComparePage go={go} />
            ) : page === 'method' ? (
              <HowItWorks go={go} />
            ) : page === 'currency' ? (
              <CurrencyGuidePage go={go} />
            ) : page === 'articles' ? (
              <ArticleRoute go={go} slug={route.slug} />
            ) : page === 'guide' && guideCity ? (
              <CityGuidePage city={guideCity} go={go} />
            ) : (
              <Calculator />
            )}
          </Suspense>
        </main>
        <div className="ad-rail">
          <AdSlot name="rail-right" />
        </div>
      </div>
      <footer className="site-footer">
        <div className="wrap">
          <p>{t.footer.disclaimer}</p>
          <p>
            {fmt(t.footer.data, { date: dataDate })} ·{' '}
            <InternalLink to={`/compare?lang=${lang}`} go={go}>{t.compare.navLabel}</InternalLink> ·{' '}
            <InternalLink to={`/how-it-works?lang=${lang}`} go={go}>{t.method.navLabel}</InternalLink> ·{' '}
            <InternalLink to={`/guide/currency?lang=${lang}`} go={go}>{t.cityGuide.currencyNav}</InternalLink> ·{' '}
            <InternalLink to={`/articles?lang=${lang}`} go={go}>{t.footer.columns}</InternalLink> ·{' '}
            <InternalLink to={`/about?lang=${lang}`} go={go}>{t.footer.about}</InternalLink> ·{' '}
            <InternalLink to={`/privacy?lang=${lang}`} go={go}>{t.footer.privacy}</InternalLink> ·{' '}
            <InternalLink to={`/terms?lang=${lang}`} go={go}>{t.footer.terms}</InternalLink>
          </p>
        </div>
      </footer>
    </I18nProvider>
  );
}
