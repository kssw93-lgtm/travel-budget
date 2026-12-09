import { readFileSync } from 'node:fs';
import * as XLSX from 'xlsx';
import { describe, expect, it } from 'vitest';
import { classify } from '../../src/core/classify';
import { cityStatus, estimateTrip } from '../../src/core/estimate';
import { cities, cityById, cityStatusFile, samples } from '../../src/data';

/**
 * 파일럿 도시의 현재 데이터 상태 고정 테스트.
 * 새 조사 엑셀로 `npm run data:convert` 를 실행하면 status.json 이 자동으로 다시 계산되고,
 * 상태가 달라졌다면 아래 고정값과 달라 실패한다 → 변화를 확인한 뒤 `npm run status:update` 로 갱신.
 */
describe('파일럿 도시 데이터 상태', () => {
  it('엑셀 조회일은 UTC 변환으로 하루 앞당겨지지 않고 셀 표시값을 보존한다', () => {
    const latest = JSON.parse(readFileSync('data/source/latest.json', 'utf8')) as { file: string };
    const workbook = XLSX.read(readFileSync(`data/source/${latest.file}`), { type: 'buffer', cellDates: true });
    const sheet = workbook.Sheets['가격 표본']!;
    const grid = XLSX.utils.sheet_to_json<unknown[]>(sheet, { header: 1, raw: true, defval: '' });
    const headerAt = grid.findIndex((row) => row[0] === 'ID');
    const headers = grid[headerAt] as string[];
    const idCol = headers.indexOf('ID');
    const checkedAtCol = headers.indexOf('조회일');
    const rowIndex = grid.findIndex((row, index) => index > headerAt && row[idCol] === 'TYO-TR-001');
    const range = XLSX.utils.decode_range(sheet['!ref']!);
    const visibleDate = sheet[XLSX.utils.encode_cell({ r: range.s.r + rowIndex, c: range.s.c + checkedAtCol })]?.w;

    expect(rowIndex).toBeGreaterThan(headerAt);
    expect(samples.find((sample) => sample.id === 'TYO-TR-001')?.checkedAt).toBe(visibleDate);
  });

  it('status.json 은 현재 가격 표본으로 다시 계산한 판정과 같다(변환 누락 방지)', () => {
    const live = Object.fromEntries(cities.map((c) => [c.id, cityStatus(c, samples)]));
    expect(cityStatusFile).toEqual(live);
  });

  it('파일럿 도시의 현재 부족 상태(독립 표본 수 외식/교통/관광 · 충족률 · 판정)', () => {
    const table = Object.fromEntries(
      cities.map((c) => {
        const s = cityStatusFile[c.id]!;
        const n = s.counts;
        const verdict = s.computable ? 'ready' : `hold: ${s.missing.join(', ')}`;
        return [c.id, `${n.food}/${n.transport}/${n.attraction} · ${Math.round(s.fillRate * 100)}% · ${verdict}`];
      }),
    );
    expect(table).toMatchInlineSnapshot(`
      {
        "aarhus": "3/1/3 · 100% · ready",
        "abu-dhabi": "3/1/3 · 100% · ready",
        "adelaide": "13/1/3 · 100% · ready",
        "almaty": "3/1/3 · 100% · ready",
        "amsterdam": "6/1/3 · 100% · ready",
        "antwerp": "3/1/3 · 100% · ready",
        "athens": "3/1/3 · 100% · ready",
        "auckland": "4/2/3 · 100% · ready",
        "austin": "22/1/3 · 100% · ready",
        "bali": "3/3/2 · 100% · ready",
        "bangkok": "4/3/11 · 100% · ready",
        "barcelona": "6/4/12 · 100% · ready",
        "basel": "9/1/3 · 100% · ready",
        "bath": "15/1/1 · 100% · ready",
        "beijing": "4/1/3 · 100% · ready",
        "berlin": "4/1/4 · 100% · ready",
        "bilbao": "16/1/2 · 100% · ready",
        "boracay": "4/4/4 · 100% · ready",
        "bordeaux": "5/1/3 · 100% · ready",
        "boston": "3/1/3 · 100% · ready",
        "bremen": "16/1/1 · 100% · ready",
        "brisbane": "3/1/3 · 100% · ready",
        "bruges": "3/1/3 · 100% · ready",
        "brussels": "3/1/3 · 100% · ready",
        "budapest": "4/1/4 · 100% · ready",
        "busan": "13/3/12 · 100% · ready",
        "cairns": "3/1/2 · 100% · ready",
        "cairo": "3/1/3 · 100% · ready",
        "calgary": "17/1/1 · 100% · ready",
        "canberra": "13/1/2 · 100% · ready",
        "cancun": "3/1/3 · 100% · ready",
        "cebu": "3/4/4 · 100% · ready",
        "chengdu": "3/1/2 · 100% · ready",
        "chiang-mai": "3/1/3 · 100% · ready",
        "chicago": "3/1/4 · 100% · ready",
        "christchurch": "3/1/2 · 100% · ready",
        "colmar": "27/1/3 · 100% · ready",
        "cologne": "16/1/3 · 100% · ready",
        "copenhagen": "3/1/3 · 100% · ready",
        "cordoba": "16/1/1 · 100% · ready",
        "cork": "3/1/2 · 100% · ready",
        "da-lat": "17/11/3 · 100% · ready",
        "da-nang": "5/3/12 · 100% · ready",
        "daegu": "4/1/3 · 100% · ready",
        "dresden": "16/2/3 · 100% · ready",
        "dubai": "3/4/3 · 100% · ready",
        "dublin": "3/1/3 · 100% · ready",
        "dubrovnik": "3/1/3 · 100% · ready",
        "dusseldorf": "3/1/1 · 100% · ready",
        "edinburgh": "3/1/4 · 100% · ready",
        "edmonton": "17/1/1 · 100% · ready",
        "florence": "4/6/3 · 100% · ready",
        "frankfurt": "3/1/3 · 100% · ready",
        "fukuoka": "10/3/5 · 100% · ready",
        "funchal": "11/1/1 · 100% · ready",
        "galway": "3/1/2 · 100% · ready",
        "gangneung": "3/2/5 · 100% · ready",
        "gdansk": "3/2/3 · 100% · ready",
        "geneva": "3/1/2 · 100% · ready",
        "ghent": "3/1/2 · 100% · ready",
        "glasgow": "15/1/2 · 100% · ready",
        "gold-coast": "3/1/3 · 100% · ready",
        "gothenburg": "3/1/1 · 100% · ready",
        "granada": "3/1/3 · 100% · ready",
        "graz": "4/1/1 · 100% · ready",
        "guam": "5/2/2 · 100% · ready",
        "gyeongju": "3/4/5 · 100% · ready",
        "hakodate": "4/1/4 · 100% · ready",
        "halifax": "17/1/2 · 100% · ready",
        "hamburg": "3/1/3 · 100% · ready",
        "hanoi": "5/3/3 · 100% · ready",
        "heidelberg": "16/1/2 · 100% · ready",
        "helsinki": "3/1/3 · 100% · ready",
        "hiroshima": "5/1/4 · 100% · ready",
        "ho-chi-minh-city": "5/3/3 · 100% · ready",
        "hobart": "13/1/1 · 100% · ready",
        "hong-kong": "6/3/3 · 100% · ready",
        "honolulu": "5/2/5 · 100% · ready",
        "incheon": "3/1/2 · 100% · ready",
        "innsbruck": "4/1/3 · 100% · ready",
        "interlaken": "3/1/7 · 100% · ready",
        "istanbul": "6/3/12 · 100% · ready",
        "jeju": "8/3/13 · 100% · ready",
        "jeonju": "3/2/3 · 100% · ready",
        "kanazawa": "5/1/4 · 100% · ready",
        "kaohsiung": "4/1/3 · 100% · ready",
        "kobe": "6/1/3 · 100% · ready",
        "kota-kinabalu": "3/4/3 · 100% · ready",
        "krakow": "3/1/3 · 100% · ready",
        "kuala-lumpur": "5/4/3 · 100% · ready",
        "kyoto": "6/3/3 · 100% · ready",
        "las-vegas": "3/1/2 · 100% · ready",
        "lausanne": "9/1/1 · 100% · ready",
        "leipzig": "3/1/1 · 100% · ready",
        "lisbon": "8/1/4 · 100% · ready",
        "liverpool": "15/1/2 · 100% · ready",
        "london": "12/3/14 · 100% · ready",
        "los-angeles": "3/1/3 · 100% · ready",
        "lucerne": "9/1/3 · 100% · ready",
        "lyon": "3/1/3 · 100% · ready",
        "macau": "4/3/3 · 100% · ready",
        "madrid": "3/9/3 · 100% · ready",
        "malmo": "3/1/1 · 100% · ready",
        "manchester": "15/1/3 · 100% · ready",
        "marseille": "3/1/3 · 100% · ready",
        "melbourne": "13/10/3 · 100% · ready",
        "mexico-city": "3/1/2 · 100% · ready",
        "milan": "3/1/3 · 100% · ready",
        "montpellier": "3/1/1 · 100% · ready",
        "montreal": "3/1/2 · 100% · ready",
        "munich": "3/1/5 · 100% · ready",
        "nagoya": "8/4/3 · 100% · ready",
        "nashville": "22/1/2 · 100% · ready",
        "new-orleans": "22/1/2 · 100% · ready",
        "new-york": "3/4/12 · 100% · ready",
        "nha-trang": "5/2/3 · 100% · ready",
        "nice": "3/8/3 · 100% · ready",
        "nuremberg": "16/1/3 · 100% · ready",
        "okinawa": "6/3/3 · 100% · ready",
        "osaka": "7/3/10 · 100% · ready",
        "ottawa": "17/1/2 · 100% · ready",
        "paris": "4/3/13 · 100% · ready",
        "pattaya": "14/5/3 · 100% · ready",
        "perth": "13/1/2 · 100% · ready",
        "philadelphia": "22/1/2 · 100% · ready",
        "phoenix": "22/1/1 · 100% · ready",
        "phu-quoc": "5/2/3 · 100% · ready",
        "phuket": "5/1/3 · 100% · ready",
        "portland": "22/1/2 · 100% · ready",
        "porto": "3/1/3 · 100% · ready",
        "prague": "4/1/5 · 100% · ready",
        "qingdao": "3/5/3 · 100% · ready",
        "quebec-city": "3/1/3 · 100% · ready",
        "queenstown": "7/1/3 · 100% · ready",
        "reykjavik": "3/1/3 · 100% · ready",
        "riga": "3/1/3 · 100% · ready",
        "rio-de-janeiro": "3/1/3 · 100% · ready",
        "rome": "9/3/13 · 100% · ready",
        "rovaniemi": "3/1/3 · 100% · ready",
        "saipan": "6/1/1 · 100% · ready",
        "salzburg": "4/1/3 · 100% · ready",
        "san-antonio": "22/1/2 · 100% · ready",
        "san-diego": "22/1/2 · 100% · ready",
        "san-francisco": "3/16/3 · 100% · ready",
        "san-sebastian": "16/1/1 · 100% · ready",
        "sao-paulo": "3/1/3 · 100% · ready",
        "sapporo": "4/3/5 · 100% · ready",
        "seattle": "3/1/2 · 100% · ready",
        "seoul": "14/3/13 · 100% · ready",
        "seville": "4/1/3 · 100% · ready",
        "shanghai": "3/3/12 · 100% · ready",
        "siem-reap": "5/1/3 · 100% · ready",
        "singapore": "4/3/12 · 100% · ready",
        "sokcho": "3/1/3 · 100% · ready",
        "stockholm": "3/1/3 · 100% · ready",
        "strasbourg": "3/1/3 · 100% · ready",
        "stuttgart": "16/1/1 · 100% · ready",
        "sydney": "4/4/3 · 100% · ready",
        "taichung": "7/5/3 · 100% · ready",
        "tainan": "7/1/4 · 100% · ready",
        "taipei": "3/3/12 · 100% · ready",
        "tallinn": "3/1/4 · 100% · ready",
        "tartu": "3/1/1 · 100% · ready",
        "tashkent": "3/1/2 · 100% · ready",
        "tbilisi": "3/1/3 · 100% · ready",
        "thessaloniki": "3/1/3 · 100% · ready",
        "tokyo": "10/3/10 · 100% · ready",
        "tongyeong": "3/21/3 · 100% · ready",
        "toronto": "3/1/2 · 100% · ready",
        "toulouse": "3/1/2 · 100% · ready",
        "tsushima": "67/1/3 · 100% · ready",
        "turin": "23/1/3 · 100% · ready",
        "turku": "6/1/1 · 100% · ready",
        "ulaanbaatar": "5/1/3 · 100% · ready",
        "valencia": "16/1/3 · 100% · ready",
        "vancouver": "8/2/2 · 100% · ready",
        "venice": "4/6/3 · 100% · ready",
        "verona": "3/1/2 · 100% · ready",
        "victoria": "17/1/2 · 100% · ready",
        "vienna": "4/2/4 · 100% · ready",
        "warsaw": "3/1/3 · 100% · ready",
        "washington-dc": "22/1/2 · 100% · ready",
        "wellington": "7/1/1 · 100% · ready",
        "winnipeg": "17/1/1 · 100% · ready",
        "yeosu": "3/1/3 · 100% · ready",
        "york": "15/1/1 · 100% · ready",
        "zagreb": "3/1/3 · 100% · ready",
        "zhangjiajie": "3/5/3 · 100% · ready",
        "zurich": "3/1/3 · 100% · ready",
      }
    `);
  });

  it('바스켓별 독립 표본·가격 행 수(용량·기간 변형이 독립 표본으로 부풀지 않았는지)', () => {
    const table = Object.fromEntries(
      cities.map((c) => {
        const s = cityStatusFile[c.id]!;
        const cell = (b: keyof typeof s.baskets) => `${b} ${s.baskets[b]}/${s.basketRows[b]}`;
        return [c.id, (['pass', 'ride', 'meal', 'snack', 'attraction', 'souvenir'] as const).map(cell).join(' · ')];
      }),
    );
    expect(table).toMatchInlineSnapshot(`
      {
        "aarhus": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "abu-dhabi": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "adelaide": "pass 0/0 · ride 1/1 · meal 13/13 · snack 2/2 · attraction 3/3 · souvenir 0/0",
        "almaty": "pass 0/0 · ride 1/1 · meal 3/3 · snack 2/2 · attraction 3/3 · souvenir 0/0",
        "amsterdam": "pass 1/1 · ride 0/0 · meal 6/6 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "antwerp": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "athens": "pass 1/1 · ride 0/0 · meal 3/3 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "auckland": "pass 0/0 · ride 2/2 · meal 4/4 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "austin": "pass 0/0 · ride 1/1 · meal 22/22 · snack 12/12 · attraction 3/3 · souvenir 0/0",
        "bali": "pass 0/0 · ride 3/3 · meal 3/3 · snack 3/3 · attraction 2/3 · souvenir 0/0",
        "bangkok": "pass 1/1 · ride 3/3 · meal 4/4 · snack 3/3 · attraction 11/11 · souvenir 4/4",
        "barcelona": "pass 1/1 · ride 4/4 · meal 6/6 · snack 5/5 · attraction 12/13 · souvenir 3/3",
        "basel": "pass 0/0 · ride 1/1 · meal 9/9 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "bath": "pass 0/0 · ride 1/1 · meal 15/16 · snack 7/7 · attraction 1/1 · souvenir 0/0",
        "beijing": "pass 0/0 · ride 1/1 · meal 4/4 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "berlin": "pass 1/1 · ride 0/0 · meal 4/4 · snack 3/3 · attraction 4/4 · souvenir 0/0",
        "bilbao": "pass 0/0 · ride 1/1 · meal 16/16 · snack 5/5 · attraction 2/2 · souvenir 0/0",
        "boracay": "pass 0/0 · ride 4/4 · meal 4/4 · snack 4/4 · attraction 4/4 · souvenir 0/0",
        "bordeaux": "pass 1/1 · ride 0/0 · meal 5/5 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "boston": "pass 0/0 · ride 1/1 · meal 3/3 · snack 12/12 · attraction 3/3 · souvenir 0/0",
        "bremen": "pass 1/1 · ride 0/0 · meal 16/16 · snack 3/3 · attraction 1/1 · souvenir 0/0",
        "brisbane": "pass 0/0 · ride 1/1 · meal 3/3 · snack 2/2 · attraction 3/3 · souvenir 0/0",
        "bruges": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "brussels": "pass 1/1 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "budapest": "pass 1/1 · ride 1/1 · meal 4/4 · snack 3/3 · attraction 4/4 · souvenir 0/0",
        "busan": "pass 1/1 · ride 3/4 · meal 13/13 · snack 9/9 · attraction 12/12 · souvenir 3/3",
        "cairns": "pass 0/0 · ride 1/1 · meal 3/3 · snack 2/2 · attraction 2/2 · souvenir 0/0",
        "cairo": "pass 0/0 · ride 1/1 · meal 3/3 · snack 2/2 · attraction 3/3 · souvenir 0/0",
        "calgary": "pass 0/0 · ride 1/1 · meal 17/17 · snack 3/3 · attraction 1/1 · souvenir 0/0",
        "canberra": "pass 0/0 · ride 1/1 · meal 13/13 · snack 2/2 · attraction 2/2 · souvenir 0/0",
        "cancun": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "cebu": "pass 0/0 · ride 4/4 · meal 3/3 · snack 4/4 · attraction 4/6 · souvenir 0/0",
        "chengdu": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 2/2 · souvenir 0/0",
        "chiang-mai": "pass 0/0 · ride 1/1 · meal 3/3 · snack 4/4 · attraction 3/3 · souvenir 0/0",
        "chicago": "pass 0/0 · ride 1/1 · meal 3/3 · snack 12/12 · attraction 4/4 · souvenir 0/0",
        "christchurch": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 2/2 · souvenir 0/0",
        "colmar": "pass 0/0 · ride 1/1 · meal 27/27 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "cologne": "pass 0/0 · ride 1/1 · meal 16/16 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "copenhagen": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "cordoba": "pass 0/0 · ride 1/1 · meal 16/16 · snack 5/5 · attraction 1/1 · souvenir 0/0",
        "cork": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 2/2 · souvenir 0/0",
        "da-lat": "pass 0/0 · ride 11/11 · meal 17/17 · snack 8/8 · attraction 3/3 · souvenir 0/0",
        "da-nang": "pass 0/0 · ride 3/3 · meal 5/5 · snack 3/3 · attraction 12/12 · souvenir 3/3",
        "daegu": "pass 0/0 · ride 1/1 · meal 4/4 · snack 16/16 · attraction 3/3 · souvenir 0/0",
        "dresden": "pass 2/2 · ride 0/0 · meal 16/16 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "dubai": "pass 0/0 · ride 4/4 · meal 3/3 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "dublin": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "dubrovnik": "pass 1/1 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "dusseldorf": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 1/1 · souvenir 0/0",
        "edinburgh": "pass 1/1 · ride 1/1 · meal 3/3 · snack 4/4 · attraction 4/4 · souvenir 0/0",
        "edmonton": "pass 0/0 · ride 1/1 · meal 17/17 · snack 3/3 · attraction 1/1 · souvenir 0/0",
        "florence": "pass 0/0 · ride 6/6 · meal 4/4 · snack 0/0 · attraction 3/3 · souvenir 0/0",
        "frankfurt": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "fukuoka": "pass 1/1 · ride 3/3 · meal 10/10 · snack 3/3 · attraction 5/5 · souvenir 0/0",
        "funchal": "pass 0/0 · ride 1/1 · meal 11/11 · snack 3/3 · attraction 1/1 · souvenir 0/0",
        "galway": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 2/2 · souvenir 0/0",
        "gangneung": "pass 0/0 · ride 2/2 · meal 3/3 · snack 4/4 · attraction 5/6 · souvenir 0/0",
        "gdansk": "pass 1/1 · ride 2/2 · meal 3/3 · snack 2/2 · attraction 3/3 · souvenir 0/0",
        "geneva": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 2/2 · souvenir 0/0",
        "ghent": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 2/2 · souvenir 0/0",
        "glasgow": "pass 0/0 · ride 1/1 · meal 15/16 · snack 7/7 · attraction 2/2 · souvenir 0/0",
        "gold-coast": "pass 0/0 · ride 1/1 · meal 3/3 · snack 2/2 · attraction 3/3 · souvenir 0/0",
        "gothenburg": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 1/1 · souvenir 0/0",
        "granada": "pass 0/0 · ride 1/1 · meal 3/3 · snack 5/5 · attraction 3/3 · souvenir 0/0",
        "graz": "pass 1/1 · ride 0/0 · meal 4/4 · snack 3/3 · attraction 1/1 · souvenir 0/0",
        "guam": "pass 2/2 · ride 2/2 · meal 5/5 · snack 1/1 · attraction 2/3 · souvenir 0/0",
        "gyeongju": "pass 0/0 · ride 4/4 · meal 3/3 · snack 3/3 · attraction 5/6 · souvenir 0/0",
        "hakodate": "pass 0/0 · ride 1/1 · meal 4/5 · snack 24/40 · attraction 4/4 · souvenir 0/0",
        "halifax": "pass 0/0 · ride 1/1 · meal 17/17 · snack 3/3 · attraction 2/2 · souvenir 0/0",
        "hamburg": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "hanoi": "pass 2/2 · ride 3/3 · meal 5/5 · snack 4/4 · attraction 3/3 · souvenir 0/0",
        "heidelberg": "pass 0/0 · ride 1/1 · meal 16/16 · snack 3/3 · attraction 2/2 · souvenir 0/0",
        "helsinki": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "hiroshima": "pass 0/0 · ride 1/1 · meal 5/5 · snack 24/40 · attraction 4/4 · souvenir 0/0",
        "ho-chi-minh-city": "pass 0/0 · ride 3/3 · meal 5/5 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "hobart": "pass 0/0 · ride 1/1 · meal 13/13 · snack 2/2 · attraction 1/1 · souvenir 0/0",
        "hong-kong": "pass 1/1 · ride 3/3 · meal 6/6 · snack 4/4 · attraction 3/3 · souvenir 0/0",
        "honolulu": "pass 2/2 · ride 1/1 · meal 5/5 · snack 3/3 · attraction 5/5 · souvenir 0/0",
        "incheon": "pass 0/0 · ride 1/1 · meal 3/3 · snack 16/16 · attraction 2/2 · souvenir 0/0",
        "innsbruck": "pass 0/0 · ride 1/1 · meal 4/4 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "interlaken": "pass 1/1 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 7/7 · souvenir 0/0",
        "istanbul": "pass 0/0 · ride 3/3 · meal 6/6 · snack 6/6 · attraction 12/12 · souvenir 3/3",
        "jeju": "pass 0/0 · ride 3/3 · meal 8/8 · snack 3/3 · attraction 13/13 · souvenir 6/6",
        "jeonju": "pass 1/1 · ride 2/2 · meal 3/3 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "kanazawa": "pass 0/0 · ride 1/1 · meal 5/5 · snack 24/40 · attraction 4/4 · souvenir 0/0",
        "kaohsiung": "pass 0/0 · ride 1/1 · meal 4/4 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "kobe": "pass 0/0 · ride 1/1 · meal 6/6 · snack 24/40 · attraction 3/3 · souvenir 0/0",
        "kota-kinabalu": "pass 0/0 · ride 4/4 · meal 3/3 · snack 4/4 · attraction 3/3 · souvenir 0/0",
        "krakow": "pass 1/1 · ride 1/1 · meal 3/3 · snack 2/2 · attraction 3/3 · souvenir 0/0",
        "kuala-lumpur": "pass 0/0 · ride 4/4 · meal 5/5 · snack 4/4 · attraction 3/3 · souvenir 0/0",
        "kyoto": "pass 1/1 · ride 3/3 · meal 6/6 · snack 24/40 · attraction 3/3 · souvenir 0/0",
        "las-vegas": "pass 1/1 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 2/2 · souvenir 0/0",
        "lausanne": "pass 1/1 · ride 0/0 · meal 9/9 · snack 3/3 · attraction 1/1 · souvenir 0/0",
        "leipzig": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 1/1 · souvenir 0/0",
        "lisbon": "pass 1/1 · ride 1/1 · meal 8/8 · snack 3/3 · attraction 4/4 · souvenir 0/0",
        "liverpool": "pass 0/0 · ride 1/1 · meal 15/16 · snack 7/7 · attraction 2/2 · souvenir 0/0",
        "london": "pass 2/2 · ride 3/3 · meal 12/13 · snack 3/3 · attraction 14/14 · souvenir 3/3",
        "los-angeles": "pass 1/1 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "lucerne": "pass 0/0 · ride 1/1 · meal 9/9 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "lyon": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "macau": "pass 0/0 · ride 3/3 · meal 4/4 · snack 0/0 · attraction 3/3 · souvenir 0/0",
        "madrid": "pass 0/0 · ride 9/9 · meal 3/3 · snack 5/5 · attraction 3/3 · souvenir 0/0",
        "malmo": "pass 1/1 · ride 0/0 · meal 3/3 · snack 3/3 · attraction 1/1 · souvenir 0/0",
        "manchester": "pass 0/0 · ride 1/1 · meal 15/16 · snack 7/7 · attraction 3/3 · souvenir 0/0",
        "marseille": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "melbourne": "pass 0/0 · ride 10/11 · meal 13/13 · snack 2/2 · attraction 3/3 · souvenir 0/0",
        "mexico-city": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 2/2 · souvenir 0/0",
        "milan": "pass 0/0 · ride 1/1 · meal 3/3 · snack 0/0 · attraction 3/3 · souvenir 0/0",
        "montpellier": "pass 1/1 · ride 0/0 · meal 3/3 · snack 3/3 · attraction 1/1 · souvenir 0/0",
        "montreal": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 2/2 · souvenir 0/0",
        "munich": "pass 1/1 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 5/5 · souvenir 0/0",
        "nagoya": "pass 4/4 · ride 2/2 · meal 8/8 · snack 24/40 · attraction 3/3 · souvenir 0/0",
        "nashville": "pass 1/1 · ride 0/0 · meal 22/22 · snack 12/12 · attraction 2/2 · souvenir 0/0",
        "new-orleans": "pass 0/0 · ride 1/1 · meal 22/22 · snack 12/12 · attraction 2/2 · souvenir 0/0",
        "new-york": "pass 0/0 · ride 4/4 · meal 3/3 · snack 6/6 · attraction 12/13 · souvenir 3/3",
        "nha-trang": "pass 0/0 · ride 2/2 · meal 5/5 · snack 8/8 · attraction 3/4 · souvenir 0/0",
        "nice": "pass 0/0 · ride 8/8 · meal 3/3 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "nuremberg": "pass 1/1 · ride 1/1 · meal 16/16 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "okinawa": "pass 2/3 · ride 3/3 · meal 6/6 · snack 3/3 · attraction 3/5 · souvenir 0/0",
        "osaka": "pass 1/2 · ride 3/3 · meal 7/7 · snack 13/13 · attraction 10/10 · souvenir 3/4",
        "ottawa": "pass 0/0 · ride 1/1 · meal 17/17 · snack 3/3 · attraction 2/2 · souvenir 0/0",
        "paris": "pass 1/1 · ride 3/3 · meal 4/4 · snack 3/3 · attraction 13/15 · souvenir 4/4",
        "pattaya": "pass 0/0 · ride 5/5 · meal 14/14 · snack 7/7 · attraction 3/3 · souvenir 0/0",
        "perth": "pass 0/0 · ride 1/1 · meal 13/13 · snack 2/2 · attraction 2/2 · souvenir 0/0",
        "philadelphia": "pass 0/0 · ride 1/1 · meal 22/22 · snack 12/12 · attraction 2/2 · souvenir 0/0",
        "phoenix": "pass 0/0 · ride 1/1 · meal 22/22 · snack 12/12 · attraction 1/1 · souvenir 0/0",
        "phu-quoc": "pass 0/0 · ride 2/2 · meal 5/5 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "phuket": "pass 0/0 · ride 1/1 · meal 5/5 · snack 7/7 · attraction 3/3 · souvenir 0/0",
        "portland": "pass 1/1 · ride 0/0 · meal 22/22 · snack 12/12 · attraction 2/2 · souvenir 0/0",
        "porto": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "prague": "pass 1/2 · ride 1/2 · meal 4/4 · snack 4/4 · attraction 5/7 · souvenir 0/0",
        "qingdao": "pass 0/0 · ride 5/5 · meal 3/3 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "quebec-city": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "queenstown": "pass 0/0 · ride 1/1 · meal 7/7 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "reykjavik": "pass 0/0 · ride 1/1 · meal 3/3 · snack 2/2 · attraction 3/3 · souvenir 0/0",
        "riga": "pass 1/1 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "rio-de-janeiro": "pass 0/0 · ride 1/1 · meal 3/3 · snack 0/0 · attraction 3/3 · souvenir 0/0",
        "rome": "pass 2/4 · ride 3/3 · meal 9/9 · snack 0/0 · attraction 13/13 · souvenir 3/3",
        "rovaniemi": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "saipan": "pass 1/1 · ride 1/1 · meal 6/6 · snack 3/3 · attraction 1/1 · souvenir 0/0",
        "salzburg": "pass 0/0 · ride 1/1 · meal 4/4 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "san-antonio": "pass 0/0 · ride 1/1 · meal 22/22 · snack 12/12 · attraction 2/2 · souvenir 0/0",
        "san-diego": "pass 0/0 · ride 1/1 · meal 22/22 · snack 12/12 · attraction 2/2 · souvenir 0/0",
        "san-francisco": "pass 0/0 · ride 16/16 · meal 3/3 · snack 12/12 · attraction 3/3 · souvenir 0/0",
        "san-sebastian": "pass 1/1 · ride 0/0 · meal 16/16 · snack 5/5 · attraction 1/1 · souvenir 0/0",
        "sao-paulo": "pass 0/0 · ride 1/1 · meal 3/3 · snack 0/0 · attraction 3/3 · souvenir 0/0",
        "sapporo": "pass 1/1 · ride 3/3 · meal 4/4 · snack 3/3 · attraction 5/5 · souvenir 0/0",
        "seattle": "pass 0/0 · ride 1/1 · meal 3/3 · snack 12/12 · attraction 2/2 · souvenir 0/0",
        "seoul": "pass 2/5 · ride 3/3 · meal 14/14 · snack 7/7 · attraction 13/13 · souvenir 6/6",
        "seville": "pass 0/0 · ride 1/1 · meal 4/4 · snack 5/5 · attraction 3/3 · souvenir 0/0",
        "shanghai": "pass 0/0 · ride 3/3 · meal 3/3 · snack 3/3 · attraction 12/12 · souvenir 3/3",
        "siem-reap": "pass 0/0 · ride 1/1 · meal 5/5 · snack 2/2 · attraction 3/3 · souvenir 0/0",
        "singapore": "pass 2/2 · ride 3/3 · meal 4/4 · snack 2/2 · attraction 12/14 · souvenir 3/3",
        "sokcho": "pass 0/0 · ride 1/1 · meal 3/3 · snack 16/16 · attraction 3/3 · souvenir 0/0",
        "stockholm": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "strasbourg": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "stuttgart": "pass 0/0 · ride 1/1 · meal 16/16 · snack 3/3 · attraction 1/1 · souvenir 0/0",
        "sydney": "pass 0/0 · ride 4/4 · meal 4/4 · snack 2/2 · attraction 3/3 · souvenir 0/0",
        "taichung": "pass 0/0 · ride 5/5 · meal 7/7 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "tainan": "pass 0/0 · ride 1/1 · meal 7/7 · snack 3/3 · attraction 4/4 · souvenir 0/0",
        "taipei": "pass 1/3 · ride 3/3 · meal 3/3 · snack 3/3 · attraction 12/14 · souvenir 3/4",
        "tallinn": "pass 1/2 · ride 0/0 · meal 3/3 · snack 3/3 · attraction 4/4 · souvenir 0/0",
        "tartu": "pass 1/1 · ride 0/0 · meal 3/3 · snack 3/3 · attraction 1/1 · souvenir 0/0",
        "tashkent": "pass 1/1 · ride 1/1 · meal 3/3 · snack 2/2 · attraction 2/2 · souvenir 0/0",
        "tbilisi": "pass 1/1 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "thessaloniki": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "tokyo": "pass 3/5 · ride 3/3 · meal 10/10 · snack 16/16 · attraction 10/10 · souvenir 3/4",
        "tongyeong": "pass 0/0 · ride 21/22 · meal 3/3 · snack 16/16 · attraction 3/3 · souvenir 0/0",
        "toronto": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 2/2 · souvenir 0/0",
        "toulouse": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 2/2 · souvenir 0/0",
        "tsushima": "pass 1/1 · ride 0/0 · meal 67/72 · snack 24/40 · attraction 3/3 · souvenir 0/0",
        "turin": "pass 0/0 · ride 1/1 · meal 23/23 · snack 0/0 · attraction 3/3 · souvenir 0/0",
        "turku": "pass 0/0 · ride 1/1 · meal 6/6 · snack 3/3 · attraction 1/1 · souvenir 0/0",
        "ulaanbaatar": "pass 0/0 · ride 1/1 · meal 5/5 · snack 5/5 · attraction 3/3 · souvenir 0/0",
        "valencia": "pass 0/0 · ride 1/1 · meal 16/16 · snack 5/5 · attraction 3/3 · souvenir 0/0",
        "vancouver": "pass 0/0 · ride 2/2 · meal 8/8 · snack 3/3 · attraction 2/2 · souvenir 0/0",
        "venice": "pass 0/0 · ride 6/6 · meal 4/4 · snack 0/0 · attraction 3/3 · souvenir 0/0",
        "verona": "pass 0/0 · ride 1/1 · meal 3/3 · snack 0/0 · attraction 2/2 · souvenir 0/0",
        "victoria": "pass 0/0 · ride 1/1 · meal 17/17 · snack 3/3 · attraction 2/2 · souvenir 0/0",
        "vienna": "pass 2/2 · ride 1/1 · meal 4/4 · snack 3/3 · attraction 4/5 · souvenir 0/0",
        "warsaw": "pass 0/0 · ride 1/1 · meal 3/3 · snack 2/2 · attraction 3/3 · souvenir 0/0",
        "washington-dc": "pass 0/0 · ride 1/1 · meal 22/22 · snack 12/12 · attraction 2/2 · souvenir 0/0",
        "wellington": "pass 0/0 · ride 1/1 · meal 7/7 · snack 3/3 · attraction 1/1 · souvenir 0/0",
        "winnipeg": "pass 0/0 · ride 1/1 · meal 17/17 · snack 3/3 · attraction 1/1 · souvenir 0/0",
        "yeosu": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "york": "pass 0/0 · ride 1/1 · meal 15/16 · snack 7/7 · attraction 1/1 · souvenir 0/0",
        "zagreb": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "zhangjiajie": "pass 0/0 · ride 5/5 · meal 3/3 · snack 3/3 · attraction 3/3 · souvenir 0/0",
        "zurich": "pass 0/0 · ride 1/1 · meal 3/3 · snack 3/3 · attraction 3/3 · souvenir 0/0",
      }
    `);
  });
});

describe('v0.3 신규 공식 표본이 실제 분류 규칙으로 부족 항목을 채웠는지', () => {
  const byId = (id: string) => classify(samples.find((s) => s.id === id)!);

  it('신규 4건은 예상한 바스켓에 들어간다(규칙 완화 없이)', () => {
    expect(byId('DAD-AT-004')).toMatchObject({ usable: true, basket: 'attraction' });
    expect(byId('PAR-AT-006')).toMatchObject({ usable: true, basket: 'attraction' });
    expect(byId('TPE-TR-007')).toMatchObject({ usable: true, basket: 'ride' });
    expect(byId('LON-TR-005')).toMatchObject({ usable: true, basket: 'ride' });
  });

  it('관광 탑승 분리·같은 명소 옵션 묶기 규칙은 그대로 적용된다', () => {
    expect(byId('LON-TR-004').basket).toBe('attraction'); // 케이블카
    expect(byId('TPE-TR-006').basket).toBe('attraction'); // 곤돌라
    const eiffel = ['PAR-AT-001', 'PAR-AT-002', 'PAR-AT-003'].map((id) => byId(id).productKey);
    expect(new Set(eiffel).size).toBe(1);
    expect(byId('DAD-AT-002').productKey).toBe(byId('DAD-AT-003').productKey); // 오행산 입장권·엘리베이터
  });

  it('다낭 관광·파리 관광·타이베이 교통·런던 교통이 독립 표본 3건 이상으로 계산 가능', () => {
    expect(cityStatusFile['da-nang']!.baskets.attraction).toBeGreaterThanOrEqual(3);
    expect(cityStatusFile.paris!.baskets.attraction).toBeGreaterThanOrEqual(3);
    expect(cityStatusFile.taipei!.baskets.ride).toBe(3);
    expect(cityStatusFile.london!.baskets.ride).toBe(3);
    // 판정 자체는 다른 바스켓(v0.4 에서 보류된 식사·기념품)에 따라 달라지므로 상태 파일 스냅숏이 고정한다
    expect(cityStatusFile.london!.computable).toBe(true);
  });

  it('파리 개선문은 €16–22 범위를 유지하고 변동 가격으로 경고된다', () => {
    const arc = samples.find((s) => s.id === 'PAR-AT-006')!;
    expect([arc.min, arc.max, arc.currency]).toEqual([16, 22, 'EUR']);
    const e = estimateTrip({ cityId: 'paris', visitDate: '2026-11-04', nights: 3, adults: 2, children: 0, style: 'standard', attractionIds: ['PAR-AT-006'] }, cityById('paris')!, samples);
    expect(e.warnings.find((w) => w.code === 'variablePricing' && w.category === 'attraction')?.ids).toContain('PAR-AT-006');
  });
});

describe('검수 지적 사항', () => {
  const london = () => cityById('london')!;
  const run = (cityId: string, visitDate: string, attractionIds: string[] = []) =>
    estimateTrip({ cityId, visitDate, nights: 3, adults: 1, children: 0, style: 'standard', attractionIds }, cityById(cityId)!, samples);

  it('런던 Santander Cycles(LON-TR-005)는 TfL 버스·지하철 일일 상한에 잘리지 않는다', () => {
    expect(classify(samples.find((s) => s.id === 'LON-TR-005')!)).toMatchObject({ basket: 'ride', capExempt: true });
    expect(classify(samples.find((s) => s.id === 'LON-TR-002')!).capExempt).toBe(false);
    expect(classify(samples.find((s) => s.id === 'LON-TR-003')!).capExempt).toBe(false);
    expect(classify(samples.find((s) => s.id === 'LON-TR-001')!).dailyCap).toBe(true);
    const e = estimateTrip({ cityId: 'london', visitDate: '2026-11-04', nights: 3, adults: 1, children: 0, style: 'comfort' }, london(), samples);
    expect(e.warnings.find((w) => w.code === 'capExempt')?.ids).toEqual(['LON-TR-005']);
    // 여유형 하루 4회: 대중교통은 상한 £8.9 에 잘리고, 자전거 4회(£6.6)는 그대로 → 1인 하루 상한은 £8.9 를 넘지 않음
    const perDay = e.categories.transport.total!.max / 4;
    expect(perDay).toBeLessThanOrEqual(8.9 + 1e-9);
    expect(e.warnings.find((w) => w.code === 'dailyCapApplied')?.ids).toEqual(['LON-TR-001']);
  });

  it('파리 개선문(PAR-AT-006) 월·요일 규칙은 자동 적용하지 않는다 — 방문일과 무관하게 €16–22 범위와 변동 경고', () => {
    // 4~9월 수요일 / 4~9월 목요일 / 11월: 규칙을 적용했다면 서로 달라야 하지만, 범위만 쓰므로 같아야 한다
    const julWed = run('paris', '2026-07-01', ['PAR-AT-006']);
    const julThu = run('paris', '2026-07-02', ['PAR-AT-006']);
    const nov = run('paris', '2026-11-05', ['PAR-AT-006']);
    expect(julWed.categories.attraction.total).toEqual(julThu.categories.attraction.total);
    expect(julWed.categories.attraction.total).toEqual(nov.categories.attraction.total);
    for (const e of [julWed, julThu, nov]) {
      expect(e.warnings.find((w) => w.code === 'variablePricing' && w.category === 'attraction')?.ids).toContain('PAR-AT-006');
      expect(e.warnings.some((w) => w.code === 'dateResolved' && w.ids?.includes('PAR-AT-006'))).toBe(false);
    }
  });

  it('변환기는 조사표의 요약 시트("도시 초안"·"다음 조사 큐")를 읽지 않는다', () => {
    const src = readFileSync('scripts/convert-xlsx.ts', 'utf8');
    expect(src).not.toMatch(/readTable\(wb, '(도시 초안|다음 조사 큐)'/);
  });

  it('다낭 참조각박물관(DAD-AT-004)은 다낭시 공식 관광 페이지의 현행 요금으로 재확인된다', () => {
    const s = samples.find((x) => x.id === 'DAD-AT-004')!;
    expect([s.min, s.max, s.review]).toEqual([60000, 60000, undefined]);
    expect(s.sourceUrl).toBe('https://danangfantasticity.com/en/overview-da-nang-museum-of-cham-sculpture');
    expect(s.checkedAt).toBe('2026-11-17');
    const e = run('da-nang', '2026-11-04', ['DAD-AT-004']);
    expect(e.warnings.find((w) => w.code === 'revalidation' && w.category === 'attraction')?.ids ?? []).not.toContain('DAD-AT-004');
    expect(readFileSync('data/research-queue.md', 'utf8')).not.toMatch(/DAD-AT-004 .*검수: 원문 미확인/);
  });

  it('콜로세움 통합권(ROM-AT-101)은 €18 공식 요금으로 갱신되고 재검증 큐에서 빠진다', () => {
    const s = samples.find((x) => x.id === 'ROM-AT-101')!;
    expect([s.min, s.max, s.checkedAt, s.status, s.review]).toEqual([18, 18, '2026-11-17', '확정 공식 재확인', undefined]);
    expect(s.sourceName).toBe('Parco archeologico del Colosseo');
    expect(readFileSync('data/research-queue.md', 'utf8')).not.toMatch(/ROM-AT-101 .*재검증/);
  });

  it('공식 가격을 현재 확인할 수 없어 제외한 표본은 계산에서 빠지고 재검증 경고도 띄우지 않는다', () => {
    for (const id of ['SIN-FD-902','SIN-FD-903','SIN-SV-901','LON-FD-951','LON-FD-952','LON-FD-953','SIN-FD-911','ROM-FD-201']) {
      const s = samples.find((x) => x.id === id)!;
      expect(s.modelUse, id).toBe('no');
      expect(s.review, id).toBeUndefined();
    }
  });

  it('다낭 기념품은 조사표의 "다음 조사 큐"(0건)가 아니라 가격 원장으로 계산한다', () => {
    const dad = cityStatusFile['da-nang']!;
    expect(dad.baskets.souvenir).toBe(3);
    expect(cityStatus(cityById('da-nang')!, samples).baskets.souvenir).toBe(3);
  });
});
