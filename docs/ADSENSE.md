# AdSense 승인 준비 체크리스트

사이트에 들어간 것(코드로 끝난 일)과 AdSense 계정에서 확인할 일을 나눠 적습니다.
게시자 ID는 공개된 `ads.txt`와 같은 값으로 빌드에 연결됩니다.

## 사이트에 이미 반영된 것

- [x] **사이트 소개** `/about`, **개인정보처리방침** `/privacy`, **이용약관** `/terms`(한/영/일). 푸터에서 모든 페이지로 연결
  - 개인정보처리방침에 Google 광고 쿠키, 맞춤 광고 해제(adssettings.google.com), aboutads.info,
    EEA·영국·스위스 동의 안내, 시행일(2026-10-07, 위키미디어 사진 안내 추가) 포함
- [x] 정적 HTML(`about.html`, `privacy.html`, `terms.html`)도 자체 제목·설명·JSON-LD 와 전체 본문을 가짐(JS 실행 전 크롤러용)
- [x] `robots.txt` 항상 생성, `SITE_URL` 이 있으면 `sitemap.xml`·canonical·hreflang 생성
- [x] `ADSENSE_PUBLISHER_ID=pub-16자리` 를 주고 빌드하면 `ads.txt` 생성(형식이 틀리면 빌드 실패)
- [x] `public/_headers`: 해시가 붙은 `/assets/*` 1년 캐시, nosniff·Referrer-Policy·Permissions-Policy·X-Frame-Options
- [x] **AdSense 표준 스크립트**: 공개 `ads.txt`와 같은 게시자 ID의 `adsbygoogle.js`를 모든 공개 페이지 `<head>`에 넣음. 자동 광고는 사이트 승인 상태와 AdSense 설정에 따르며, 코드를 넣는 것만으로 승인이 보장되지는 않음
- [x] 보안 CSP는 HTML 응답마다 새 nonce를 생성해 앱·AdSense 스크립트에 붙임. AdSense의 `strict-dynamic` 호환 지침을 반영하며, 정적 헤더의 일반 CSP는 Worker가 페이지별 정책으로 덮어씀
- [x] 광고 슬롯은 비어 있으면 화면·레이아웃에서 숨김. 실제 콘텐츠가 채워진 레일만 데스크톱에서 본문 옆에 표시
- [x] 접근성(axe WCAG 2.1 AA)·모바일 320px 가로 스크롤 없음 테스트
- [x] 도시별 가이드 `/guide/<도시>` 와 목록 `/guides`: 실제 가격 자료로 만든 도시별 고유 콘텐츠, 정적 HTML·sitemap 포함
- [x] 방법론 페이지는 운영자 판단으로 제거(가격 출처는 결과 화면의 "가격 근거·출처·경고 보기"에 표시)
- [x] **사이트 소유권 확인 태그 자동 삽입**: `ADSENSE_PUBLISHER_ID` 를 주고 빌드하면 모든 페이지(계산기·소개·개인정보·약관·도시 가이드)
  `<head>` 에 `<meta name="google-adsense-account" content="ca-pub-…">` 가 들어감. 손으로 HTML 을 고칠 필요 없음.
- [x] **소개·개인정보처리방침 정적 HTML 에 전문 포함**: JS 를 실행하지 않는 크롤러·심사자도 화면과 같은 전체 문구와 문의처를 봄
- [x] **신청 전 점검 명령** `npm run adsense:check`: 빌드 결과에 sitemap·robots·문의 이메일·ads.txt·소유권 태그·광고 스크립트·
  광고 쿠키 안내·가이드 본문 분량·페이지 제목 중복·예시 값 잔존 여부를 확인하고, 빠진 것과 할 일을 알려 줌

## 신청 순서 한눈에

```
SITE_URL=https://내도메인 VITE_CONTACT_EMAIL=문의@내도메인 ADSENSE_PUBLISHER_ID=pub-0000000000000000 npm run build
npm run adsense:check     # 전부 ✅ 가 나와야 함 (위 pub-0… 는 예시 — 실제 ID 로)
```

## 운영자가 해야 할 일

1. **도메인 연결**: 자체 도메인(서브도메인 아닌 루트 권장)을 Cloudflare 에 연결
2. **빌드 환경변수** (Cloudflare 빌드 설정 또는 CI)
   - `SITE_URL=https://도메인` → sitemap·canonical
   - (선택) `VITE_CONTACT_EMAIL=연락처@도메인` → 소개·개인정보처리방침의 문의처. AdSense 필수 요건이 아니며, 없으면 문의 절 자체를 숨긴다
     ("준비 중" 같은 미완성 문구는 보이지 않음). 가격 오류 제보를 받고 싶을 때만 설정
   - `ADSENSE_PUBLISHER_ID=pub-…` → ads.txt (AdSense 계정 생성 후)
3. **Google Search Console** 에 사이트 등록, `sitemap.xml` 제출
4. **AdSense 사이트 검토** → 공개된 `ads.txt`·소유권 메타 태그·스크립트가 계정의 게시자 ID와 일치하는지 확인하고, AdSense에서 사이트 검토를 요청
5. **동의 관리(CMP)**: EEA·영국·스위스 방문자에게 광고를 보이려면 Google 인증 CMP 필요.
   AdSense 의 "개인정보 보호 및 메시지" 에서 Google 제공 CMP 를 켜는 것이 가장 간단합니다
6. 자동 광고의 실제 표시 상태는 AdSense 계정에서 관리합니다. 이 사이트는 빈 광고 박스를 표시하지 않습니다.

## "가치 없는 콘텐츠" 거절을 막기 위해 반영한 것 (2026-10-07)

- 빈 광고 자리: 광고가 없을 때는 슬롯과 레일을 숨겨 본문 옆의 공백을 만들지 않음
- 문의 이메일 선택화: 없으면 "정식 운영 시작 시 기재" 같은 준비 중 문구 대신 문의 절을 아예 숨김
- 첫 화면 정적 본문: 계산기 소개·가격 예시·도시 가이드 목록(도시별 한 끼·1인 1일 경비)을 JS 없이도 읽히게. 실제 화면에서도 계산기를 첫 순서로 두고, 입력 전 도시별 3박 4일 비교로 이동할 수 있게 연결
- 도시 가이드에 고유 정보 추가: "이용권, 하루 몇 번 타야 이득일까"(이용권 가격 ÷ 1회 요금으로 계산한 손익분기), 도시 메모(숙박세·카드 보증금·세금 표시)를 정적 HTML 에도 포함

## 심사 전 확인할 사항

- 기술 점검은 사이트 소유권·광고 코드·정책 페이지·정적 본문 상태만 확인합니다. 이 체크가 콘텐츠의 독창성이나 실제 사용자 가치, 승인 여부를 보증하지는 않습니다.
- Google은 사이트 검토에서 정책 준수와 사용자에게 충분한 가치가 있는 콘텐츠 및 사용성을 확인한다고 안내합니다. 도시 수나 색인 페이지 수만 늘리는 것으로 승인이 보장된다고 볼 수 없습니다.
- 코드 반영 후 AdSense 계정의 사이트 상태가 `준비됨(Ready)`인지 확인하고, 필요한 경우 해당 계정에서 검토를 요청하세요. 현재 코드는 `ads.txt`의 게시자 ID와 일치해야 합니다.
- Trip.com 제휴 링크와 배너는 AdSense 사이트 검토가 끝날 때까지 임시로 비활성화했습니다. 추적 URL은 `src/data/partner-links.ts`에 보존하며, 검토 후 `TRIP_AFFILIATE_LINKS_ENABLED`를 켜면 다시 표시됩니다. 재활성화할 때 제휴 고지와 `rel="sponsored"`를 유지합니다.
