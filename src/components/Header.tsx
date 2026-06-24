"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/Button";
import { BagIcon, CloseIcon, MenuIcon, SearchIcon } from "@/components/icons";
import { cn } from "@/lib/cn";

// All category routes point to the catalog for now (filtered pages come later).
const NAV = [
  { label: "배경", href: "/products" },
  { label: "소품", href: "/products" },
  { label: "브러시", href: "/products" },
  { label: "패키지", href: "/products" },
  { label: "무료배포", href: "/products" },
];

// Two-row nav per DESIGN-apple.md: slim black global-nav + frosted sub-nav.
export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      {/* Global nav — ultra-thin black bar */}
      <div className="flex h-11 items-center justify-between bg-surface-black px-lg text-on-dark">
        <Link href="/" className="text-nav-link font-display tracking-tight">
          웹툰배경마켓
        </Link>

        <nav className="hidden items-center gap-lg md:flex">
          {NAV.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-nav-link text-on-dark/80 transition-opacity hover:opacity-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-md">
          <Link href="/products" aria-label="검색" className="cursor-pointer">
            <SearchIcon width={16} height={16} />
          </Link>
          <Link href="/cart" aria-label="장바구니" className="cursor-pointer">
            <BagIcon width={16} height={16} />
          </Link>
          <button
            aria-label="메뉴"
            className="cursor-pointer md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <CloseIcon width={18} height={18} />
            ) : (
              <MenuIcon width={18} height={18} />
            )}
          </button>
        </div>
      </div>

      {/* Frosted sub-nav */}
      <div className="flex h-[52px] items-center justify-between border-b border-hairline bg-canvas-parchment/80 px-lg backdrop-blur-md backdrop-saturate-150">
        <span className="text-tagline font-display text-ink">배경 스토어</span>
        <div className="hidden items-center gap-lg md:flex">
          <Link href="/products" className="text-caption text-ink-muted-80">
            전체
          </Link>
          <Link href="/products" className="text-caption text-ink-muted-80">
            현대물
          </Link>
          <Link href="/products" className="text-caption text-ink-muted-80">
            로판
          </Link>
          <Button variant="primary" className="text-caption px-[16px] py-[6px]">
            구독하기
          </Button>
        </div>
      </div>

      {/* Mobile tray */}
      <div
        className={cn(
          "overflow-hidden bg-canvas transition-[max-height] duration-300 md:hidden",
          open ? "max-h-96 border-b border-hairline" : "max-h-0",
        )}
      >
        <nav className="flex flex-col px-lg py-sm">
          {NAV.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-divider-soft py-sm text-body text-ink last:border-0"
            >
              {item.label}
            </Link>
          ))}
          <Button variant="primary" className="mt-sm w-full">
            구독하기
          </Button>
        </nav>
      </div>
    </header>
  );
}
