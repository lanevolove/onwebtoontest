import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

// Generic surface card — the store-utility-card chassis from DESIGN-apple.md:
// white canvas, 1px hairline, lg radius, no shadow (shadow is for imagery only).
export function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-lg border border-hairline bg-canvas p-lg",
        className,
      )}
    >
      {children}
    </div>
  );
}
