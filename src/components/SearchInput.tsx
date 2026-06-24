"use client";

import type { InputHTMLAttributes } from "react";
import { SearchIcon } from "@/components/icons";
import { cn } from "@/lib/cn";

// Pill-shaped search input — matches the CTA pill grammar (DESIGN-apple.md).
export function SearchInput({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label
      className={cn(
        "flex h-11 items-center gap-xs rounded-pill border border-hairline bg-canvas px-[20px] text-ink",
        className,
      )}
    >
      <SearchIcon className="shrink-0 text-ink-muted-48" width={16} height={16} />
      <input
        type="search"
        className="w-full bg-transparent text-body text-ink placeholder:text-ink-muted-48 focus:outline-none"
        placeholder="배경·소품 검색"
        {...props}
      />
    </label>
  );
}
