"use client";

import { useState } from "react";
import { Accordion } from "@/components/Accordion";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProductGrid, type Product } from "@/components/ProductCard";

// --- sample data (no data layer yet) ---
const BASE_PRICE = 12000;

const LICENSES = [
  {
    key: "personal",
    label: "개인 사용권",
    desc: "1인 상업/비상업, 프로젝트 무제한. 어시스턴트 작업 포함.",
    price: BASE_PRICE,
  },
  {
    key: "team",
    label: "팀 / 스튜디오",
    desc: "좌석 수 기준 다인 공동 사용.",
    price: BASE_PRICE * 3,
  },
  {
    key: "extended",
    label: "확장 라이선스",
    desc: "굿즈·외주 재판매 등 확장 범위.",
    price: BASE_PRICE * 5,
  },
] as const;

const FORMATS = ["스케치업", "블렌더", "클립스튜디오", "2D · PSD"];

const ANGLES = ["정면", "측면", "후면", "디테일"];

// "할 수 있는 것 / 없는 것"을 한눈에 (차별점 P1)
const LICENSE_MATRIX: { label: string; personal: boolean; team: boolean; extended: boolean }[] = [
  { label: "상업적 사용", personal: true, team: true, extended: true },
  { label: "프로젝트 수 무제한", personal: true, team: true, extended: true },
  { label: "어시스턴트 작업 포함", personal: true, team: true, extended: true },
  { label: "팀·다인 공동 사용", personal: false, team: true, extended: true },
  { label: "굿즈·재판매", personal: false, team: false, extended: true },
];

const REVIEWS = [
  { author: "연재중작가", rating: 5, body: "각도별 컷이 다 있어서 바로 배치했어요. 클립에서 변환도 깔끔합니다." },
  { author: "스튜디오P", rating: 5, body: "팀 라이선스 범위가 명확해서 어시들과 같이 쓰기 좋아요." },
  { author: "로판러", rating: 4, body: "퀄리티 좋아요. 조명 프리셋이 더 있으면 좋겠네요." },
];

const RELATED: Product[] = [
  { name: "현대 카페 — 야간", price: "12,000원", format: "스케치업", rating: 4.7 },
  { name: "카페 소품 세트", price: "5,000원", format: "블렌더", rating: 4.8 },
  { name: "거리 카페 외경", price: "13,500원", format: "2D · PSD", rating: 4.6 },
];

function won(n: number) {
  return `${n.toLocaleString("ko-KR")}원`;
}

function Check({ on }: { on: boolean }) {
  return on ? (
    <span className="text-primary" aria-label="포함">
      ✓
    </span>
  ) : (
    <span className="text-ink-muted-48" aria-label="미포함">
      –
    </span>
  );
}

export default function ProductDetail() {
  const [license, setLicense] = useState(0);
  const [angle, setAngle] = useState(0);

  const selected = LICENSES[license];
  const points = Math.round(selected.price * 0.05);

  return (
    <div className="flex min-h-full flex-col bg-canvas">
      <Header />

      <main className="flex-1">
        <div className="mx-auto max-w-5xl px-lg py-xl">
          {/* Breadcrumb */}
          <nav className="mb-lg text-caption text-ink-muted-48">
            배경 · 현대 · 카페
          </nav>

          <div className="grid grid-cols-1 gap-xl lg:grid-cols-2">
            {/* Gallery */}
            <div>
              <div className="aspect-[4/3] rounded-sm bg-surface-pearl shadow-product" />
              <div className="mt-md flex gap-sm">
                {ANGLES.map((a, i) => (
                  <button
                    key={a}
                    onClick={() => setAngle(i)}
                    aria-pressed={i === angle}
                    className={`flex aspect-[4/3] flex-1 items-end justify-center rounded-sm bg-surface-pearl p-xs text-fine-print text-ink-muted-48 transition-transform active:scale-95 ${
                      i === angle ? "ring-2 ring-primary" : "ring-1 ring-hairline"
                    }`}
                  >
                    {a}
                  </button>
                ))}
              </div>
            </div>

            {/* Info */}
            <div>
              <h1 className="text-display-md font-display text-ink">
                현대 카페 인테리어
              </h1>
              <div className="mt-xs flex items-center gap-sm text-caption text-ink-muted-48">
                <span>★ 4.8 (리뷰 {REVIEWS.length})</span>
                <span>·</span>
                <span>폼폼스튜디오</span>
              </div>

              {/* Format compatibility — differentiator P2, surfaced high */}
              <div className="mt-md flex flex-wrap gap-xs">
                {FORMATS.map((f) => (
                  <Badge key={f} variant="format">
                    {f}
                  </Badge>
                ))}
              </div>

              {/* Price reflects selected license */}
              <p className="mt-lg text-display-lg font-display text-ink">
                {won(selected.price)}
              </p>
              <p className="mt-xxs text-caption text-primary">
                구매 시 {points.toLocaleString("ko-KR")}P 적립
              </p>

              {/* License selector */}
              <div className="mt-lg flex flex-col gap-sm">
                {LICENSES.map((l, i) => (
                  <button
                    key={l.key}
                    onClick={() => setLicense(i)}
                    aria-pressed={i === license}
                    className={`rounded-lg border bg-canvas p-md text-left transition-transform active:scale-[0.99] ${
                      i === license
                        ? "border-primary ring-1 ring-primary"
                        : "border-hairline"
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-sm">
                      <span className="text-body-strong text-ink">{l.label}</span>
                      <span className="text-body text-ink">{won(l.price)}</span>
                    </div>
                    <p className="mt-xxs text-caption text-ink-muted-80">
                      {l.desc}
                    </p>
                  </button>
                ))}
              </div>

              <div className="mt-lg flex gap-sm">
                <Button variant="secondary" className="flex-1">
                  장바구니
                </Button>
                <Button variant="primary" className="flex-1">
                  바로 구매
                </Button>
              </div>

              <p className="mt-md text-caption text-ink-muted-48">
                구매 즉시 다운로드 · 구매내역에서 재다운로드 가능
              </p>
            </div>
          </div>

          {/* License matrix — differentiator P1 */}
          <section className="mt-section">
            <h2 className="mb-md text-display-md font-display text-ink">
              라이선스 정책
            </h2>
            <p className="mb-lg text-body text-ink-muted-80">
              할 수 있는 것과 없는 것을 표 한 장으로. 약관은 소급 적용되지
              않습니다.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-hairline">
                    <th className="py-sm text-caption-strong text-ink-muted-80">
                      범위
                    </th>
                    <th className="py-sm text-center text-caption-strong text-ink">
                      개인
                    </th>
                    <th className="py-sm text-center text-caption-strong text-ink">
                      팀
                    </th>
                    <th className="py-sm text-center text-caption-strong text-ink">
                      확장
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {LICENSE_MATRIX.map((row) => (
                    <tr key={row.label} className="border-b border-divider-soft">
                      <td className="py-sm text-body text-ink">{row.label}</td>
                      <td className="py-sm text-center text-body">
                        <Check on={row.personal} />
                      </td>
                      <td className="py-sm text-center text-body">
                        <Check on={row.team} />
                      </td>
                      <td className="py-sm text-center text-body">
                        <Check on={row.extended} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Reviews */}
          <section className="mt-section">
            <h2 className="mb-lg text-display-md font-display text-ink">
              리뷰 <span className="text-ink-muted-48">({REVIEWS.length})</span>
            </h2>
            <div className="flex flex-col gap-md">
              {REVIEWS.map((r) => (
                <Card key={r.author}>
                  <div className="flex items-center justify-between">
                    <span className="text-body-strong text-ink">{r.author}</span>
                    <span className="text-caption text-ink-muted-48">
                      {"★".repeat(r.rating)}
                      {"☆".repeat(5 - r.rating)}
                    </span>
                  </div>
                  <p className="mt-xs text-body text-ink-muted-80">{r.body}</p>
                </Card>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <section className="mt-section">
            <h2 className="mb-lg text-display-md font-display text-ink">
              자주 묻는 질문
            </h2>
            <Accordion
              items={[
                {
                  title: "개인 사용권으로 어시스턴트가 작업해도 되나요?",
                  content:
                    "네. 개인 사용권은 작가의 작업물에 참여하는 어시스턴트 작업을 포함합니다.",
                },
                {
                  title: "어떤 파일이 들어 있나요?",
                  content:
                    "스케치업·블렌더 원본과 클립스튜디오·2D(PSD) 변환본, 각도별 미리보기 컷이 포함됩니다.",
                },
                {
                  title: "환불이 되나요?",
                  content:
                    "디지털 상품 특성상 다운로드 전에는 환불 가능하며, 다운로드 후에는 결함이 있는 경우에 한해 처리됩니다.",
                },
              ]}
            />
          </section>

          {/* Related */}
          <section className="mt-section mb-xl">
            <h2 className="mb-lg text-display-md font-display text-ink">
              함께 보면 좋은 배경
            </h2>
            <ProductGrid products={RELATED} />
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
