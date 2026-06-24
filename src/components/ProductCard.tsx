import Link from "next/link";
import { Badge } from "@/components/Badge";
import { Card } from "@/components/Card";
import { cn } from "@/lib/cn";

export type Product = {
  name: string;
  price: string;
  /** tool compatibility — surfaced prominently per PRD differentiator P2 */
  format: string;
  rating?: number;
  isFree?: boolean;
  /** detail page link; falls back to a sample product */
  href?: string;
};

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={product.href ?? "/product/1"}
      className="block transition-transform active:scale-[0.99]"
    >
      <Card className="flex flex-col">
      {/* Image rests on a surface → the single system shadow (shadow-product). */}
      <div className="mb-md aspect-[4/3] rounded-sm bg-surface-pearl shadow-product" />

      <div className="flex items-center gap-xs">
        <Badge variant="format">{product.format}</Badge>
        {product.isFree && <Badge variant="free">무료</Badge>}
      </div>

      <h3 className="mt-sm text-body-strong text-ink">{product.name}</h3>

      <div className="mt-xxs flex items-baseline justify-between">
        <p className="text-body text-ink">
          {product.isFree ? "무료" : product.price}
        </p>
        {product.rating !== undefined && (
          <span className="text-caption text-ink-muted-48">
            ★ {product.rating.toFixed(1)}
          </span>
        )}
      </div>
      </Card>
    </Link>
  );
}

// Small helper used by the styleguide grid.
export function ProductGrid({
  products,
  className,
}: {
  products: Product[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-lg sm:grid-cols-2 lg:grid-cols-3",
        className,
      )}
    >
      {products.map((p) => (
        <ProductCard key={p.name} product={p} />
      ))}
    </div>
  );
}
