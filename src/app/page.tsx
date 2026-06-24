import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProductGrid, type Product } from "@/components/ProductCard";
import { SearchInput } from "@/components/SearchInput";

const POPULAR: Product[] = [
  { name: "현대 카페 인테리어", price: "12,000원", format: "스케치업", rating: 4.8 },
  { name: "로판 저택 응접실", price: "14,800원", format: "블렌더", rating: 4.9 },
  {
    name: "학교 복도 — 즉시 배치형",
    price: "9,400원",
    format: "2D · PSD",
    rating: 4.6,
  },
  { name: "도시 골목 야경", price: "13,500원", format: "스케치업", rating: 4.7 },
  { name: "한옥 사랑채", price: "11,000원", format: "블렌더", rating: 4.8 },
  {
    name: "오피스 회의실",
    price: "무료",
    format: "2D · PSD",
    rating: 4.5,
    isFree: true,
  },
];

const GENRES = ["현대물", "로맨스판타지", "무협", "판타지", "학원물", "SF"];

export default function Home() {
  return (
    <div className="flex min-h-full flex-col bg-canvas">
      <Header />

      <main className="flex-1">
        {/* Hero — light tile, photography-first */}
        <section className="bg-canvas px-lg py-section text-center text-ink">
          <h1 className="mx-auto max-w-[44rem] text-balance text-hero-display font-display">
            내 작업 툴에서 바로 쓰는 웹툰 배경
          </h1>
          <p className="mx-auto mt-md max-w-[36rem] text-lead text-ink-muted-80">
            프로 작가와 스튜디오를 위한 배경 에셋 마켓플레이스. 라이선스 걱정
            없이, 스케치업·블렌더·클립스튜디오에서 즉시.
          </p>
          <div className="mx-auto mt-lg max-w-[28rem]">
            <SearchInput />
          </div>
          <div className="mt-lg flex justify-center gap-sm">
            <Button variant="primary" href="/products">
              배경 둘러보기
            </Button>
            <Button variant="secondary" href="/product/1">
              라이선스 정책
            </Button>
          </div>
        </section>

        {/* Differentiator — dark tile (color change is the divider) */}
        <section
          id="license"
          className="bg-surface-tile-1 px-lg py-section text-center text-on-dark"
        >
          <h2 className="font-display text-display-lg">라이선스 걱정 없이.</h2>
          <p className="mx-auto mt-md max-w-[36rem] text-lead text-body-muted">
            개인·팀·확장 라이선스를 표 한 장으로 명확하게. 어시스턴트 작업 포함,
            소급 적용 없음.
          </p>
          <a
            href="#"
            className="mt-lg inline-block text-body text-primary-on-dark"
          >
            라이선스 정책 자세히 보기 →
          </a>
        </section>

        {/* Genre quick-find */}
        <section className="bg-canvas px-lg py-xl">
          <div className="mx-auto max-w-5xl">
            <h2 className="mb-md text-display-md font-display text-ink">
              장르별로 찾기
            </h2>
            <div className="flex flex-wrap gap-sm">
              {GENRES.map((g) => (
                <Badge key={g} variant="neutral">
                  {g}
                </Badge>
              ))}
            </div>
          </div>
        </section>

        {/* Popular backgrounds */}
        <section id="popular" className="bg-canvas-parchment px-lg py-section">
          <div className="mx-auto max-w-5xl">
            <div className="mb-lg flex items-baseline justify-between">
              <h2 className="text-display-md font-display text-ink">인기 배경</h2>
              <a href="/products" className="text-body text-primary">
                전체 보기 →
              </a>
            </div>
            <ProductGrid products={POPULAR} />
          </div>
        </section>

        {/* Free distribution — conversion funnel entry */}
        <section className="bg-surface-tile-1 px-lg py-section text-center text-on-dark">
          <h2 className="font-display text-display-lg">이번 주 무료 배경</h2>
          <p className="mx-auto mt-md max-w-[36rem] text-lead text-body-muted">
            가입하고 매주 무료 배경과 포인트를 받아보세요.
          </p>
          <div className="mt-lg flex justify-center">
            <Button variant="large" href="/products">
              무료로 시작하기
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
