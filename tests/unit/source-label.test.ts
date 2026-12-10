import { describe, expect, it } from 'vitest';
import { hostOf, sourceLabel } from '../../src/i18n/source';

describe('가격 출처 이름 표시', () => {
  it('한국어 화면에서는 적어 둔 출처 이름을 그대로 쓴다', () => {
    expect(sourceLabel('ko', '서울교통공사', 'http://www.seoulmetro.co.kr/')).toBe('서울교통공사');
    expect(sourceLabel('ko', 'Tokyo Metro', 'https://www.tokyometro.jp/')).toBe('Tokyo Metro');
  });

  it('영어·일본어 화면에서는 한글 출처 이름 대신 출처 도메인을 보여 준다', () => {
    expect(sourceLabel('en', '도쿄메트로', 'https://www.tokyometro.jp/lang_en/')).toBe('tokyometro.jp');
    expect(sourceLabel('ja', '서울교통공사', 'http://www.seoulmetro.co.kr/kr/')).toBe('seoulmetro.co.kr');
  });

  it('출처 이름이 이미 라틴 문자이거나 주소가 없으면 이름을 유지한다', () => {
    expect(sourceLabel('ja', 'Tokyo Metro', 'https://www.tokyometro.jp/')).toBe('Tokyo Metro');
    expect(sourceLabel('en', '도쿄메트로', '')).toBe('도쿄메트로');
    expect(sourceLabel('en', undefined, 'https://example.com/')).toBe('');
  });

  it('도메인에서 www. 를 떼고 잘못된 주소는 null 로 둔다', () => {
    expect(hostOf('https://www.example.com/a?b=1')).toBe('example.com');
    expect(hostOf('not a url')).toBeNull();
    expect(hostOf(null)).toBeNull();
  });
});
