import { page } from './page';
import { withSecurityHeaders } from './security';

/**
 * 환율은 빌드 시점 고정표(src/core/rates/static.ts, data/rates/rates-current.json)로만 쓰고
 * 페이지 요청 때 외부 환율 API 를 부르지 않는다(개인정보처리방침: 환율을 위한 별도 요청 없음).
 * 그래서 Worker 는 정적 자산 서빙과 페이지 가공만 한다.
 */
interface Env {
  ASSETS: Fetcher;
}

export default {
  async fetch(request: Request, env: Env) {
    const response = await page(request, env.ASSETS);
    return withSecurityHeaders(response);
  },
} satisfies ExportedHandler<Env>;
