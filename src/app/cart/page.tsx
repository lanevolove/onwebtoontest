"use client";

import { useMemo, useState } from "react";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { CloseIcon } from "@/components/icons";

type CartItem = {
  id: number;
  name: string;
  format: string;
  license: string;
  amount: number;
};

const INITIAL: CartItem[] = [
  {
    id: 1,
    name: "현대 카페 인테리어",
    format: "스케치업",
    license: "개인 사용권",
    amount: 12000,
  },
  {
    id: 2,
    name: "로판 저택 응접실",
    format: "블렌더",
    license: "팀 / 스튜디오",
    amount: 44400,
  },
  {
    id: 3,
    name: "학교 복도 — 즉시 배치형",
    format: "2D · PSD",
    license: "개인 사용권",
    amount: 9400,
  },
];

const POINTS_AVAILABLE = 3000;

function won(n: number) {
  return `${n.toLocaleString("ko-KR")}원`;
}

export default function Cart() {
  const [items, setItems] = useState<CartItem[]>(INITIAL);
  const [usePoints, setUsePoints] = useState(false);

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.amount, 0),
    [items],
  );
  const pointsApplied = usePoints ? Math.min(POINTS_AVAILABLE, subtotal) : 0;
  const total = subtotal - pointsApplied;
  const earn = Math.round(total * 0.05);

  const remove = (id: number) =>
    setItems((prev) => prev.filter((i) => i.id !== id));

  return (
    <div className="flex min-h-full flex-col bg-canvas">
      <Header />

      <main className="flex-1">
        <div className="mx-auto max-w-5xl px-lg py-xl">
          <h1 className="text-display-md font-display text-ink">장바구니</h1>

          {items.length === 0 ? (
            <div className="mt-section rounded-lg border border-hairline bg-surface-pearl px-lg py-section text-center">
              <p className="text-body text-ink-muted-80">
                장바구니가 비어 있습니다.
              </p>
              <div className="mt-lg flex justify-center">
                <Button variant="primary" href="/products">
                  배경 둘러보기
                </Button>
              </div>
            </div>
          ) : (
            <div className="mt-lg grid grid-cols-1 gap-xl lg:grid-cols-[1fr_20rem]">
              {/* Item list */}
              <div className="border-t border-hairline">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-md border-b border-divider-soft py-md"
                  >
                    <div className="size-24 shrink-0 rounded-sm bg-surface-pearl shadow-product" />
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-sm">
                        <h3 className="text-body-strong text-ink">
                          {item.name}
                        </h3>
                        <button
                          aria-label="삭제"
                          onClick={() => remove(item.id)}
                          className="shrink-0 text-ink-muted-48 transition-transform active:scale-90"
                        >
                          <CloseIcon width={18} height={18} />
                        </button>
                      </div>
                      <div className="mt-xs flex flex-wrap items-center gap-xs">
                        <Badge variant="format">{item.format}</Badge>
                        <span className="text-caption text-ink-muted-48">
                          {item.license}
                        </span>
                      </div>
                      <p className="mt-auto pt-sm text-body text-ink">
                        {won(item.amount)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Summary */}
              <aside className="lg:sticky lg:top-24 lg:self-start">
                <div className="rounded-lg border border-hairline bg-canvas p-lg">
                  <h2 className="text-body-strong text-ink">결제 요약</h2>

                  <dl className="mt-md flex flex-col gap-sm">
                    <div className="flex justify-between text-body text-ink-muted-80">
                      <dt>상품 금액</dt>
                      <dd className="text-ink">{won(subtotal)}</dd>
                    </div>

                    <label className="flex cursor-pointer items-center justify-between text-body text-ink-muted-80">
                      <span className="flex items-center gap-xs">
                        <input
                          type="checkbox"
                          checked={usePoints}
                          onChange={(e) => setUsePoints(e.target.checked)}
                          className="size-4 accent-primary"
                        />
                        포인트 사용
                      </span>
                      <span className="text-ink-muted-48">
                        보유 {POINTS_AVAILABLE.toLocaleString("ko-KR")}P
                      </span>
                    </label>

                    {pointsApplied > 0 && (
                      <div className="flex justify-between text-body text-primary">
                        <dt>포인트 할인</dt>
                        <dd>- {won(pointsApplied)}</dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-md flex items-baseline justify-between border-t border-hairline pt-md">
                    <span className="text-body-strong text-ink">결제 금액</span>
                    <span className="text-display-md font-display text-ink">
                      {won(total)}
                    </span>
                  </div>
                  <p className="mt-xxs text-right text-caption text-primary">
                    구매 시 {earn.toLocaleString("ko-KR")}P 적립
                  </p>

                  <div className="mt-lg">
                    <Button
                      variant="primary"
                      href="/checkout"
                      className="w-full"
                    >
                      결제하기
                    </Button>
                  </div>
                  <div className="mt-sm">
                    <Button
                      variant="secondary"
                      href="/products"
                      className="w-full"
                    >
                      계속 둘러보기
                    </Button>
                  </div>
                </div>
              </aside>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
