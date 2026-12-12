/**
 * 가격 표본(samples.json)을 나라별 동적 청크로 쪼개는 규칙.
 *
 * 도시 가이드·계산기는 한 도시(과 같은 나라 표본)만 쓰므로 3MB짜리 표본을 통째로 내려받을 이유가 없다.
 * 그래서 `samples.json`(전체, 빌드·테스트용)과 함께 `samples-<나라>.json` + `sample-chunks.json`(색인)을 만든다.
 * 화면은 `src/data/samples.ts` 가 색인을 보고 필요한 나라 청크만 동적으로 불러온다.
 *
 * 같은 나라 표본을 빌려 쓰는 규칙(cityRows)이 `sample.country === city.country` 로 비교하므로,
 * 청크도 **샘플의 country 값**으로 나눈다. 다만 마카오·바티칸처럼 도시는 다른 나라로 등록돼 있는 표본이
 * 조금 있어서(자기 도시 표본으로는 써야 함) 그런 도시는 `extra` 에 추가 청크를 적어 둔다.
 */
import { readdirSync, unlinkSync, writeFileSync } from 'node:fs';
import type { City, FoodRecommendation, PriceSample } from '../src/core/types';

export interface SampleChunkIndex {
  /** 샘플의 country 값 → 청크 파일 이름 조각(samples-<조각>.json) */
  chunks: Record<string, string>;
  /** 도시 id → 그 도시 자체 표본이 들어 있는 다른 나라 청크(있으면 함께 읽는다) */
  extra: Record<string, string[]>;
}

const slug = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'etc';

/** 나라별 청크 계획(파일 내용 + 색인). 같은 입력이면 항상 같은 결과를 낸다 */
export function sampleChunkPlan(samples: PriceSample[], cities: City[]): { files: Map<string, PriceSample[]>; index: SampleChunkIndex } {
  const countryEn = new Map<string, string>();
  for (const city of cities) if (city.countryEn && !countryEn.has(city.country)) countryEn.set(city.country, city.countryEn);
  const cityCountry = new Map(cities.map((city) => [city.id, city.country]));
  const cityCountryEn = new Map(cities.map((city) => [city.id, city.countryEn]));

  const byCountry = new Map<string, PriceSample[]>();
  for (const sample of samples) {
    const list = byCountry.get(sample.country);
    if (list) list.push(sample);
    else byCountry.set(sample.country, [sample]);
  }

  // 같은 영문명이 나오는 나라 이름이 둘 이상이면(한국/대한민국 등) 표본이 많은 쪽이 기본 이름을 갖는다
  const bases = new Map<string, string[]>();
  for (const country of [...byCountry.keys()].sort()) {
    const sampleCity = byCountry.get(country)!.find((s) => cityCountryEn.has(s.cityId));
    const base = slug(countryEn.get(country) ?? (sampleCity ? cityCountryEn.get(sampleCity.cityId)! : country));
    const list = bases.get(base) ?? (bases.set(base, []), bases.get(base)!);
    list.push(country);
  }
  const chunks: Record<string, string> = {};
  for (const [base, countries] of bases) {
    countries.sort((a, b) => byCountry.get(b)!.length - byCountry.get(a)!.length || a.localeCompare(b));
    countries.forEach((country, i) => {
      chunks[country] = i === 0 ? base : `${base}-${i + 1}`;
    });
  }

  const extra: Record<string, string[]> = {};
  for (const sample of samples) {
    const home = cityCountry.get(sample.cityId);
    if (!home || sample.country === home) continue;
    const chunk = chunks[sample.country]!;
    const list = extra[sample.cityId] ?? (extra[sample.cityId] = []);
    if (!list.includes(chunk)) list.push(chunk);
  }

  const files = new Map<string, PriceSample[]>();
  for (const [country, rows] of byCountry) files.set(chunks[country]!, rows);
  return { files, index: { chunks, extra } };
}

/** 음식 추천도 같은 나라 묶음으로 나눈다(도시 가이드·계산기 한 화면에 한 나라 것만 필요) */
export function foodChunkPlan(
  foods: FoodRecommendation[],
  cities: City[],
  chunks: Record<string, string>,
): Map<string, FoodRecommendation[]> {
  const cityCountry = new Map(cities.map((city) => [city.id, city.country]));
  const out = new Map<string, FoodRecommendation[]>();
  for (const food of foods) {
    const country = cityCountry.get(food.cityId) ?? '';
    const chunk = chunks[country] ?? slug(country);
    const list = out.get(chunk);
    if (list) list.push(food);
    else out.set(chunk, [food]);
  }
  return out;
}

/** outDir 에 청크 파일과 색인을 쓰고, 더 이상 필요 없는 옛 청크 파일을 지운다 */
export function writeSampleChunks(samples: PriceSample[], foods: FoodRecommendation[], cities: City[], outDir: string): SampleChunkIndex {
  const { files, index } = sampleChunkPlan(samples, cities);
  const foodFiles = foodChunkPlan(foods, cities, index.chunks);
  for (const file of readdirSync(outDir)) {
    const match = /^(samples|foods)-([a-z0-9-]+)\.json$/.exec(file);
    if (!match) continue;
    const keep = match[1] === 'samples' ? files.has(match[2]!) : foodFiles.has(match[2]!);
    if (!keep) unlinkSync(`${outDir}/${file}`);
  }
  for (const [chunk, rows] of files) writeFileSync(`${outDir}/samples-${chunk}.json`, `${JSON.stringify(rows, null, 2)}\n`);
  for (const [chunk, rows] of foodFiles) writeFileSync(`${outDir}/foods-${chunk}.json`, `${JSON.stringify(rows, null, 2)}\n`);
  writeFileSync(`${outDir}/sample-chunks.json`, `${JSON.stringify(index, null, 2)}\n`);
  return index;
}
