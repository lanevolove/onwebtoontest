"use client";

import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

// Button grammar from DESIGN-apple.md: pill CTAs (primary/secondary),
// compact dark utility rect, and the larger store-hero pill.
type Variant = "primary" | "secondary" | "dark" | "large";

const variants: Record<Variant, string> = {
  primary:
    "rounded-pill bg-primary text-on-primary text-body px-[22px] py-[11px]",
  secondary:
    "rounded-pill border border-primary text-primary text-body px-[22px] py-[11px]",
  dark: "rounded-sm bg-ink text-on-dark text-caption px-[15px] py-[8px]",
  large:
    "rounded-pill bg-primary text-on-primary text-button-large px-[28px] py-[14px]",
};

type ButtonProps = {
  variant?: Variant;
  children: ReactNode;
  className?: string;
  href?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
  variant = "primary",
  children,
  className,
  href,
  ...props
}: ButtonProps) {
  // The system-wide press micro-interaction is scale(0.95); no hover documented.
  const classes = cn(
    "inline-flex items-center justify-center font-sans transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-primary-focus disabled:opacity-40 disabled:active:scale-100 cursor-pointer",
    variants[variant],
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
