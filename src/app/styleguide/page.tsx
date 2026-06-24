import type { ReactNode } from "react";
import { Accordion } from "@/components/Accordion";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProductGrid, type Product } from "@/components/ProductCard";
import { SearchInput } from "@/components/SearchInput";

export const metadata = {
  title: "스타일 가이드 — 웹툰배경마켓",
};

function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mx-auto max-w-5xl px-lg py-xl">
      <h2 className="mb-lg text-display-md font-display text-ink">{title}</h2>
      {children}
    </section>
  );
}

const COLORS: { name: string; klass: string; dark?: boolean }[] = [
  { name: "primary", klass: "bg-primary", dark: true },
  { name: "primary-focus", klass: "bg-primary-focus", dark: true },
  { name: "primary-on-dark", klass: "bg-primary-on-dark", dark: true },
  { name: "ink", klass: "bg-ink", dark: true },
  { name: "ink-muted-80", klass: "bg-ink-muted-80", dark: true },
  { name: "ink-muted-48", klass: "bg-ink-muted-48", dark: true },
  { name: "canvas", klass: "bg-canvas border border-hairline" },
  { name: "canvas-parchment", klass: "bg-canvas-parchment" },
  { name: "surface-pearl", klass: "bg-surface-pearl border border-hairline" },
  { name: "surface-tile-1", klass: "bg-surface-tile-1", dark: true },
  { name: "surface-black", klass: "bg-surface-black", dark: true },
  { name: "hairline", klass: "bg-hairline" },
];

const TYPE: { name: string; klass: string }[] = [
  { name: "hero-display · 56", klass: "text-hero-display font-display" },
  { name: "display-lg · 40", klass: "text-display-lg font-display" },
  { name: "display-md · 34", klass: "text-display-md font-display" },
  { name: "lead · 28", klass: "text-lead" },
  { name: "tagline · 21", klass: "text-tagline font-display" },
  { name: "body-strong · 17", klass: "text-body-strong" },
  { name: "body · 17", klass: "text-body" },
  { name: "caption · 14", klass: "text-caption" },
  { name: "fine-print · 12", klass: "text-fine-print" },
];

const PRODUCTS: Product[] = [
  { name: "현대 카페 인테리어", price: "12,000원", format: "스케치업", rating: 4.8 },
  { name: "로판 저택 응접실", price: "14,800원", format: "블렌더", rating: 4.9 },
  {
    name: "학교 복도 — 즉시 배치형",
    price: "9,400원",
    format: "2D · PSD",
    rating: 4.6,
    isFree: true,
  },
];

const FAQ = [
  {
    title: "개인 사용권으로 어시스턴트가 작업해도 되나요?",
    content:
      "네. 개인 사용권은 1인 상업/비상업 사용을 보장하며, 작가의 작업물에 참여하는 어시스턴트 작업도 포함됩니다. 약관은 소급 적용되지 않습니다.",
  },
  {
    title: "어떤 파일 포맷을 지원하나요?",
    content:
      "상품마다 다르며, 스케치업·블렌더·클립스튜디오·2D(PSD) 호환 여부를 상세페이지 상단 배지에서 바로 확인할 수 있습니다.",
  },
  {
    title: "팀/스튜디오에서 함께 쓰려면?",
    content:
      "좌석 수 기준의 팀 라이선스를 제공합니다. 구매 시 라이선스 표에서 인원 범위를 선택하세요.",
  },
];

export default function StyleGuide() {
  return (
    <div className="flex min-h-full flex-col bg-canvas">
      <Header />

      <main className="flex-1">
        <div className="mx-auto max-w-5xl px-lg pt-xl">
          <h1 className="text-hero-display font-display text-ink">
            스타일 가이드
          </h1>
          <p className="mt-sm text-lead text-ink-muted-80">
            사이트 전역에서 재사용하는 공통 컴포넌트와 디자인 토큰.
          </p>
        </div>

        <Section title="컬러">
          <div className="grid grid-cols-2 gap-md sm:grid-cols-3 lg:grid-cols-4">
            {COLORS.map((c) => (
              <div key={c.name}>
                <div
                  className={`flex h-20 items-end rounded-lg p-sm ${c.klass} ${
                    c.dark ? "text-on-dark" : "text-ink"
                  }`}
                >
                  <span className="text-fine-print">{c.name}</span>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="타이포그래피">
          <div className="flex flex-col gap-md">
            {TYPE.map((t) => (
              <div
                key={t.name}
                className="flex flex-col gap-xxs border-b border-divider-soft pb-md"
              >
                <span className="text-caption text-ink-muted-48">{t.name}</span>
                <span className={`${t.klass} text-ink`}>
                  내 작업 툴에서 바로 쓰는 웹툰 배경
                </span>
              </div>
            ))}
          </div>
        </Section>

        <Section title="버튼">
          <div className="flex flex-wrap items-center gap-md">
            <Button variant="primary">구독하기</Button>
            <Button variant="secondary">더 알아보기</Button>
            <Button variant="dark">로그인</Button>
            <Button variant="large">스토어 가기</Button>
            <Button variant="primary" disabled>
              비활성
            </Button>
          </div>
          <p className="mt-sm text-caption text-ink-muted-48">
            누름 상태는 scale(0.95) — 직접 눌러보세요.
          </p>
        </Section>

        <Section title="배지">
          <div className="flex flex-wrap items-center gap-md">
            <Badge variant="format">스케치업</Badge>
            <Badge variant="format">블렌더</Badge>
            <Badge variant="format">2D · PSD</Badge>
            <Badge variant="free">무료</Badge>
            <Badge variant="accent">신규</Badge>
            <Badge variant="neutral">로판</Badge>
          </div>
        </Section>

        <Section title="검색 입력">
          <div className="max-w-[28rem]">
            <SearchInput />
          </div>
        </Section>

        <Section title="카드 / 상품 카드">
          <div className="mb-lg max-w-[28rem]">
            <Card>
              <h3 className="text-body-strong text-ink">기본 카드</h3>
              <p className="mt-xxs text-body text-ink-muted-80">
                흰 캔버스 · 1px 헤어라인 · radius 18px. 그림자는 이미지에만.
              </p>
            </Card>
          </div>
          <ProductGrid products={PRODUCTS} />
        </Section>

        <Section title="아코디언 (FAQ)">
          <Accordion items={FAQ} />
        </Section>
      </main>

      <Footer />
    </div>
  );
}
