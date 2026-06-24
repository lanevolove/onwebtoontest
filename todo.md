# TODO — 웹툰 배경 판매 플랫폼 (MVP)

> 기준 문서: [PRD.md](./PRD.md) · 작성일 2026-06-24
> 범위: **PRD Phase 1 (MVP)** 중심. Phase 2/3는 §11에 요약.
> 작업 단위: **페이지 / 컴포넌트** 기준. 체크박스 = 1개 작업 단위.

## 기술 스택 (전제)
- **프론트/풀스택:** Next.js (App Router, TypeScript)
- **스타일:** Tailwind CSS
- **DB/ORM:** PostgreSQL + Prisma
- **인증:** NextAuth (네이버/카카오/구글 소셜 로그인)
- **결제:** 포트원(아임포트) 또는 토스페이먼츠
- **파일/다운로드:** AWS S3 + 서명 URL (CloudFront 추후)

## 작업 순서 (의존성 기반)
```
0. 기반 셋업 → 1. DB 스키마 → 2. 공통 레이아웃/디자인 시스템
→ 3. 인증/회원 → 4. 상품(목록·상세) → 5. 장바구니
→ 6. 결제·다운로드 → 7. 마이페이지 → 8. 전환 장치(포인트·무료배포)
→ 9. 검색/필터 → 10. 운영/기타
```

---

## 0. 프로젝트 기반 셋업
- [x] Next.js(App Router, TS) 프로젝트 생성
- [x] Tailwind CSS 설정 + 기본 토큰(컬러/폰트/간격) 정의 — `globals.css` `@theme`, DESIGN-apple.md 기반
- [x] ESLint/Prettier, 폴더 구조 컨벤션(`/app`, `/components`, `/lib`, `/prisma`)
- [ ] 환경변수 관리(`.env`, DB·결제·OAuth 키)
- [ ] PostgreSQL 로컬 DB + Prisma 초기화
- [ ] 배포 파이프라인 기초(Vercel 등) + 헬스체크 페이지

## 1. 데이터 모델 (Prisma 스키마)
- [ ] `User` (구매자/판매자 role, 소셜 계정, 포인트 잔액)
- [ ] `Product` (제목, 설명, 가격, 썸네일, 상태)
- [ ] `ProductFormat` (스케치업/블렌더/클립/2D-PSD 호환 배지 — *차별점 P2*)
- [ ] `ProductImage` (각도별 미리보기 컷)
- [ ] `Category` / `Tag` (장르·유형)
- [ ] `License` (개인/팀-좌석/확장 — *차별점 P1*)
- [ ] `Cart` / `CartItem`
- [ ] `Order` / `OrderItem` (결제 상태, 라이선스 스냅샷)
- [ ] `Download` (구매내역 기반 재다운로드 권한)
- [ ] `Review` (평점·내용)
- [ ] `PointTransaction` (적립/사용 내역)
- [ ] 시드 데이터(샘플 상품 10~20개) 스크립트

## 2. 공통 레이아웃 / 디자인 시스템
- [x] `RootLayout` (폰트, 글로벌 스타일, 메타) — Inter 로드, lang=ko
- [x] `Header` (로고, 카테고리 네비, 검색바, 로그인/장바구니 아이콘) — 모바일 트레이 포함
- [x] `Footer` (회사정보, 약관/라이선스 링크, 고객센터)
- [x] `Button` (primary/secondary/ghost) — primary/secondary/dark/large 4종
- [x] `Badge` (포맷 배지, 할인/무료 배지) — format/free/accent/neutral
- [x] `ProductCard` (썸네일, 제목, 가격, 포맷 배지, 평점) — `ProductGrid` 포함
- [x] `Accordion` · `SearchInput` · `Card` · `icons` — `/styleguide`에 전체 모음
- [x] 메인 페이지 (`/`) — 공용 컴포넌트 조립, 데스크톱·모바일 검증 완료
- [ ] `Input` / `Select` / `Checkbox`
- [ ] `Modal` / `Toast` (알림)
- [ ] `Breadcrumb`
- [ ] `Pagination` / 무한스크롤
- [ ] 로딩/스켈레톤·빈 상태·에러 공통 컴포넌트

## 3. 인증 / 회원
- [ ] NextAuth 설정(네이버/카카오/구글 프로바이더)
- [ ] 로그인 페이지 `/login` + `SocialLoginButtons`
- [ ] 회원가입 플로우 + **가입 보상 포인트 지급** (*전환 장치*)
- [ ] 세션/미들웨어(보호 라우트 가드)
- [ ] 회원/판매자 role 분기
- [ ] 약관·개인정보·라이선스 동의 컴포넌트

## 4. 상품 — 목록 & 상세
### 4-1. 상품 목록 / 카테고리 `/products` — UI 완료, 데스크톱·모바일 검증
- [x] 목록 페이지 레이아웃(좌측 필터 + 우측 그리드) — 모바일 필터 토글
- [x] `FilterSidebar` (카테고리·**포맷**·가격·장르 태그) — 실제 필터링 동작
- [x] `SortDropdown` (인기/최신/가격순) — 동작
- [x] `ProductGrid` (`ProductCard` 반복 + 페이지네이션) — 페이지네이션은 정적 데모
- [ ] 목록 조회 API (데이터 레이어 연결 시 — 현재 샘플 데이터)
- [ ] `/category/[slug]` 라우트 (목록 재사용)

### 4-2. 상품 상세 `/product/[id]` (전환 핵심 페이지) — UI 완료, 데스크톱·모바일 검증
- [x] 상세 레이아웃(좌: 미리보기 / 우: 구매정보)
- [x] `ImageGallery` (메인 + **각도별 썸네일** — *차별점 P2*)
- [x] `ProductInfo` (제목, 가격, 평점)
- [x] `FormatBadges` (호환 포맷 — *상단 강조*)
- [x] `LicenseTable` (개인/팀/확장 "할 수 있는 것·없는 것" 표 — *차별점 P1*)
- [x] `LicenseSelector` (라이선스 선택 → 가격 변동)
- [x] `AddToCart` / `BuyNow` 버튼
- [x] `PointPreview` (이 구매 시 적립 포인트 표시 — *전환 장치*)
- [x] `ReviewSection` (평점 요약 + 리뷰 목록 + 작성) — 목록·요약 표시(작성 폼은 추후)
- [x] `RelatedProducts` (같은 판매자/씬 패키지 크로스셀)
- [ ] 상세 조회 API (데이터 레이어 연결 시 — 현재 샘플 데이터)

## 5. 장바구니 `/cart` — UI 완료, 데스크톱·모바일 검증
- [x] `CartList` / `CartItemRow` (썸네일, 라이선스, 가격, 삭제) — 삭제 동작
- [x] `CartSummary` (합계, 포인트 사용, 결제하기) — 포인트 할인 실시간 반영, 적립 미리보기
- [x] 빈 장바구니 상태 — 동작 확인
- [ ] 장바구니 추가/수정/삭제 API + 영속화 (데이터/상태 레이어 연결 시 — 현재 로컬 상태)

## 6. 결제 & 다운로드
### 6-1. 결제 `/checkout`
- [ ] 주문서 레이아웃(주문 항목 + 결제 수단)
- [ ] `OrderItemSummary`
- [ ] `PointApply` (보유 포인트 사용)
- [ ] `PaymentMethod` (포트원/토스 위젯 연동)
- [ ] 결제 요청 → 검증(webhook) → 주문 확정 API
- [ ] 주문 완료 페이지 `/checkout/complete`

### 6-2. 다운로드
- [ ] S3 서명 URL 발급 API(구매 권한 검증)
- [ ] `DownloadButton` (구매 항목)
- [ ] 디지털 상품 환불 정책 안내 컴포넌트

## 7. 마이페이지 `/mypage`
- [ ] 마이페이지 레이아웃(좌측 메뉴)
- [ ] `PurchaseHistory` (주문 목록 + **재다운로드**)
- [ ] `MyLicenses` (보유 라이선스 관리 — *차별점 P1*)
- [ ] `PointHistory` (적립/사용 내역)
- [ ] `ProfileSettings` (프로필·계정)
- [ ] `MyReviews` (작성 리뷰 관리)

## 8. 전환 장치 (PRD §10)
- [ ] `PointTransaction` 적립 로직(구매액 % 적립)
- [ ] 포인트 사용 로직(결제 차감)
- [ ] 무료배포 코너 페이지 `/free` + `FreeAssetCard`
- [ ] 무료 다운로드 → 가입 유도 플로우
- [ ] 가입 보상 포인트 발급
- [ ] (선택) 첫구매 할인/캐시백 룰

## 9. 검색 & 필터
- [ ] `SearchBar` (헤더, 자동완성 기초)
- [ ] 검색 결과 페이지 `/search`
- [ ] 태그/포맷 기반 필터 쿼리
- [ ] 최근 검색어 저장(로컬)

## 10. 운영 / 기타
- [ ] 정적 페이지(이용약관, **라이선스 정책 표**, 개인정보)
- [ ] 1:1 문의 / FAQ / 공지
- [ ] 저작권 신고 폼
- [ ] 404 / 500 에러 페이지
- [ ] 기초 SEO(메타·OG·sitemap)
- [ ] 기초 분석 이벤트(가입→첫구매, 재구매 추적 — *KPI*)

---

## 11. 이후 단계 (Phase 2 / 3 — 요약)
- [ ] **구독제** (정액 무제한 다운로드, 구독 관리) — *Phase 2*
- [ ] **패키지/번들** 상품 — *Phase 2*
- [ ] **장르 특화 큐레이션** 페이지 — *Phase 2*
- [ ] **팀 라이선스 관리**(좌석 배정) — *Phase 2*
- [ ] **고급 검색**(각도별·정교한 태그) — *Phase 2*
- [ ] **멀티벤더 입점·정산** 대시보드 — *Phase 3*
- [ ] **다국어**(글로벌) — *Phase 3*
- [ ] **작업 툴 연동/플러그인** — *Phase 3*

---

## 권장 마일스톤
1. **M1 — 보이는 카탈로그:** 0~2 + 4(목록·상세) → 시드 상품 노출까지
2. **M2 — 결제 가능:** 3(인증) + 5(장바구니) + 6(결제·다운로드)
3. **M3 — 재방문 유도:** 7(마이페이지) + 8(포인트·무료배포)
4. **M4 — 완성도:** 9(검색) + 10(운영/SEO/분석)
