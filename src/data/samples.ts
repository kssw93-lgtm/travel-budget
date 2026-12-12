import index from './generated/sample-chunks.json';
import type { City, FoodRecommendation, PriceSample } from '../core/types';

/**
 * 가격 표본을 나라별 동적 청크로 나눠 읽는다.
 *
 * `samples.json`(전체 3MB)은 빌드·테스트·정적 HTML 생성에서만 쓰고, 브라우저는
 * 필요한 나라 청크(`samples-<나라>.json`, 보통 20~360KB)만 받는다.
 * 색인(`sample-chunks.json`)은 scripts/sample-chunks.ts 가 data:convert 때 만든다.
 */
interface ChunkIndex {
  /** 샘플의 country 값 → 청크 이름 */
  chunks: Record<string, string>;
  /** 도시 id → 자기 도시 표본이 섞여 있는 다른 나라 청크 */
  extra: Record<string, string[]>;
}

const INDEX = index as ChunkIndex;
const loaders = import.meta.glob('./generated/samples-*.json') as Record<string, () => Promise<{ default: PriceSample[] }>>;
const foodLoaders = import.meta.glob('./generated/foods-*.json') as Record<string, () => Promise<{ default: FoodRecommendation[] }>>;
const cache = new Map<string, Promise<unknown>>();

function loadChunk<T>(id: string, kind: 'samples' | 'foods'): Promise<T[]> {
  const key = `${kind}:${id}`;
  const cached = cache.get(key);
  if (cached) return cached as Promise<T[]>;
  const load = (kind === 'samples' ? loaders : foodLoaders)[`./generated/${kind}-${id}.json`] as
    | (() => Promise<{ default: T[] }>)
    | undefined;
  const pending = load ? load().then((module) => module.default) : Promise.reject(new Error(`${kind} 청크를 찾지 못했습니다: ${id}`));
  // 실패한 요청은 캐시하지 않는다(다시 시도할 수 있게)
  pending.catch(() => cache.delete(key));
  cache.set(key, pending);
  return pending;
}

/** 이 도시 계산에 필요한 청크 이름(자기 나라 + 자기 표본이 섞인 다른 나라) */
export function cityChunkIds(city: City): string[] {
  const main = INDEX.chunks[city.country];
  const extra = INDEX.extra[city.id] ?? [];
  return [...new Set([...(main ? [main] : []), ...extra])];
}

/** 한 도시(와 같은 나라)의 가격 표본. 도시 가이드·계산기가 쓰는 최소 단위 */
export async function loadCitySamples(city: City): Promise<PriceSample[]> {
  const parts = await Promise.all(cityChunkIds(city).map((id) => loadChunk<PriceSample>(id, 'samples')));
  return parts.flat();
}

/** 이 도시가 들어 있는 나라의 음식 추천(다른 도시 것은 쓰지 않는다) */
export async function loadCityFoods(city: City): Promise<FoodRecommendation[]> {
  const id = INDEX.chunks[city.country];
  if (!id) return [];
  const rows = await loadChunk<FoodRecommendation>(id, 'foods');
  return rows.filter((food) => food.cityId === city.id);
}

/** 모든 나라의 표본(도시 비교표처럼 전 도시가 필요한 화면용) */
export async function loadAllSamples(): Promise<PriceSample[]> {
  const ids = [...new Set(Object.values(INDEX.chunks))];
  const parts = await Promise.all(ids.map((id) => loadChunk<PriceSample>(id, 'samples')));
  return parts.flat();
}

/** 청크를 미리 받아 둔다(도시 가이드로 이동할 때 화면 조각과 나란히 받도록) */
export function prefetchCitySamples(city: City): void {
  for (const id of cityChunkIds(city)) void loadChunk<PriceSample>(id, 'samples').catch(() => undefined);
}
