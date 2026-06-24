import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

// Format badges are a core differentiator (DESIGN-apple pearl-capsule grammar).
// "format" = tool compatibility (스케치업/블렌더/클립스튜디오/2D); others are status.
type Variant = "format" | "free" | "accent" | "neutral";

const variants: Record<Variant, string> = {
  format: "bg-surface-pearl text-ink-muted-80",
  free: "bg-primary text-on-primary",
  accent: "border border-primary text-primary",
  neutral: "bg-canvas-parchment text-ink-muted-80",
};

export function Badge({
  children,
  variant = "format",
  className,
}: {
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-pill px-[14px] py-[6px] text-caption font-sans",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
