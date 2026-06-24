"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProductGrid, type Product } from "@/components/ProductCard";
import { SearchInput } from "@/components/SearchInput";

type Row = Product & {
  amount: number; // numeric price for sort/filter (0 = free)
  category: string;
  genre: string;
};

const FORMATS = ["스케치업", "블렌더", "클립스튜디오", "2D · PSD"];
const CATEGORIES = ["현대", "판타지", "동양", "자연", "SF"];
const GENRES = ["현대물", "로맨스판타지", "무협", "판타지", "학원물", "SF"];
const PRICE_RANGES = [
  { key: "all", label: "전체" },
  { key: "free", label: "무료" },
  { key: "under1", label: "1만원 이하" },
  { key: "1to3", label: "1~3만원" },
] as const;

const SORTS = [
  { key: "popular", label: "인기순" },
  { key: "newest", label: "최신순" },
  { key: "priceAsc", label: "가격 낮은순" },
  { key: "priceDesc", label: "가격 높은순" },
] as const;

function row(
  name: string,
  amount: number,
  format: string,
  category: string,
  genre: string,
  rating: number,
): Row {
  return {
    name,
    amount,
    price: amount === 0 ? "무료" : `${amount.toLocaleString("ko-KR")}원`,
    isFree: amount === 0,
    format,
    category,
    genre,
    rating,
  };
}

const DATA: Row[] = [
  row("현대 카페 인테리어", 12000, "스케치업", "현대", "현대물", 4.8),
  row("로판 저택 응접실", 14800, "블렌더", "판타지", "로맨스판타지", 4.9),
  row("학교 복도 — 즉시 배치형", 9400, "2D · PSD", "현대", "학원물", 4.6),
  row("도시 골목 야경", 13500, "스케치업", "현대", "현대물", 4.7),
  row("한옥 사랑채", 11000, "블렌더", "동양", "무협", 4.8),
  row("오피스 회의실", 0, "2D · PSD", "현대", "현대물", 4.5),
  row("던전 입구", 15000, "블렌더", "판타지", "판타지", 4.7),
  row("무협 객잔", 12500, "스케치업", "동양", "무협", 4.6),
  row("우주선 브릿지", 16000, "블렌더", "SF", "SF", 4.4),
  row("숲속 오두막", 8500, "클립스튜디오", "자연", "판타지", 4.3),
  row("편의점 야간", 9900, "2D · PSD", "현대", "현대물", 4.7),
  row("궁궐 정전", 0, "스케치업", "동양", "무협", 4.5),
];

function toggle(arr: string[], v: string) {
  return arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];
}

function FilterGroup({
  title,
  options,
  selected,
  onToggle,
}: {
  title: string;
  options: string[];
  selected: string[];
  onToggle: (v: string) => void;
}) {
  return (
    <div className="border-b border-divider-soft py-md">
      <h3 className="mb-sm text-caption-strong text-ink">{title}</h3>
      <div className="flex flex-col gap-xs">
        {options.map((o) => (
          <label
            key={o}
            className="flex cursor-pointer items-center gap-xs text-caption text-ink-muted-80"
          >
            <input
              type="checkbox"
              checked={selected.includes(o)}
              onChange={() => onToggle(o)}
              className="size-4 accent-primary"
            />
            {o}
          </label>
        ))}
      </div>
    </div>
  );
}

export default function Products() {
  const [formats, setFormats] = useState<string[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [genres, setGenres] = useState<string[]>([]);
  const [price, setPrice] = useState<string>("all");
  const [sort, setSort] = useState<string>("popular");
  const [showFilters, setShowFilters] = useState(false);

  const results = useMemo(() => {
    let r = DATA.filter((p) => {
      if (formats.length && !formats.includes(p.format)) return false;
      if (categories.length && !categories.includes(p.category)) return false;
      if (genres.length && !genres.includes(p.genre)) return false;
      if (price === "free" && p.amount !== 0) return false;
      if (price === "under1" && (p.amount === 0 || p.amount > 10000)) return false;
      if (price === "1to3" && (p.amount < 10000 || p.amount > 30000)) return false;
      return true;
    });
    if (sort === "popular") r = [...r].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    if (sort === "priceAsc") r = [...r].sort((a, b) => a.amount - b.amount);
    if (sort === "priceDesc") r = [...r].sort((a, b) => b.amount - a.amount);
    return r;
  }, [formats, categories, genres, price, sort]);

  return (
    <div className="flex min-h-full flex-col bg-canvas">
      <Header />

      <main className="flex-1">
        <div className="mx-auto max-w-5xl px-lg py-xl">
          <h1 className="text-display-md font-display text-ink">배경</h1>
          <p className="mt-xxs text-caption text-ink-muted-48">
            총 {results.length}개 상품
          </p>

          {/* Controls */}
          <div className="mt-lg flex items-center justify-between gap-sm">
            <Button
              variant="dark"
              className="lg:hidden"
              onClick={() => setShowFilters((v) => !v)}
            >
              {showFilters ? "필터 닫기" : "필터"}
            </Button>
            <div className="hidden lg:block" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-pill border border-hairline bg-canvas px-md py-xs text-caption text-ink"
            >
              {SORTS.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-lg flex flex-col gap-xl lg:flex-row">
            {/* Filter sidebar */}
            <aside
              className={`shrink-0 lg:block lg:w-60 ${
                showFilters ? "block" : "hidden"
              }`}
            >
              <div className="mb-md">
                <SearchInput />
              </div>
              <FilterGroup
                title="호환 포맷"
                options={FORMATS}
                selected={formats}
                onToggle={(v) => setFormats((s) => toggle(s, v))}
              />
              <FilterGroup
                title="카테고리"
                options={CATEGORIES}
                selected={categories}
                onToggle={(v) => setCategories((s) => toggle(s, v))}
              />
              <FilterGroup
                title="장르"
                options={GENRES}
                selected={genres}
                onToggle={(v) => setGenres((s) => toggle(s, v))}
              />
              <div className="py-md">
                <h3 className="mb-sm text-caption-strong text-ink">가격</h3>
                <div className="flex flex-col gap-xs">
                  {PRICE_RANGES.map((p) => (
                    <label
                      key={p.key}
                      className="flex cursor-pointer items-center gap-xs text-caption text-ink-muted-80"
                    >
                      <input
                        type="radio"
                        name="price"
                        checked={price === p.key}
                        onChange={() => setPrice(p.key)}
                        className="size-4 accent-primary"
                      />
                      {p.label}
                    </label>
                  ))}
                </div>
              </div>
            </aside>

            {/* Grid */}
            <div className="flex-1">
              {results.length > 0 ? (
                <ProductGrid products={results} />
              ) : (
                <div className="rounded-lg border border-hairline bg-surface-pearl p-section text-center text-body text-ink-muted-48">
                  조건에 맞는 상품이 없습니다.
                </div>
              )}

              {/* Pagination (정적 데모) */}
              {results.length > 0 && (
                <div className="mt-section flex items-center justify-center gap-xs">
                  {["‹", "1", "2", "3", "›"].map((p, i) => (
                    <button
                      key={i}
                      className={`flex size-9 items-center justify-center rounded-sm text-caption transition-transform active:scale-95 ${
                        p === "1"
                          ? "bg-ink text-on-dark"
                          : "border border-hairline text-ink-muted-80"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
