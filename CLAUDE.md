# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## ⚠️ Next.js version — read first
This project runs **Next.js 16** (see `package.json`). It has breaking changes from earlier versions you may know — APIs, conventions, and file structure may differ from training data. Before writing Next.js code, read the relevant guide in `node_modules/next/dist/docs/` and heed deprecation notices. (See `AGENTS.md`.)

## Commands
- `npm run dev` — dev server (Turbopack) at http://localhost:3000
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — ESLint (flat config in `eslint.config.mjs`)

There is no test runner configured yet. If you add one, document the single-test invocation here.

## What this project is
A **webtoon background (배경) asset marketplace** for professional webtoon artists and studios. This is an early-stage build: the Next.js app is freshly scaffolded and most features in the plan are **not yet implemented**.

The product plan is the source of truth — read these before making product/architecture decisions:
- **`PRD.md`** — market research, positioning, target, business model, licensing policy, KPIs.
- **`todo.md`** — the build plan broken into page/component-level tasks, ordered by dependency, grouped into milestones M1–M4.

Two product decisions that should shape most UI/data work (from PRD):
1. **Creator-friendly licensing** — license terms (personal / team-by-seat / extended) are a core differentiator and must be surfaced clearly on product pages (`LicenseTable`, `MyLicenses`). Personal license explicitly includes assistant use; no retroactive term changes.
2. **"Works in my tool" immediacy** — format compatibility badges (SketchUp / Blender / Clip Studio / 2D-PSD) belong at the top of product detail. North-star KPI is **repurchase rate / subscription retention**, so build for return visits (points, re-download, free-asset funnel).

## Architecture & conventions
- **App Router** under `src/app/` (TypeScript, React 19). Server Components by default; add `'use client'` only where interactivity requires it.
- **Tailwind CSS v4** — configured via `@tailwindcss/postcss` (`postcss.config.mjs`); global styles and theme tokens live in `src/app/globals.css` (no `tailwind.config.js`).
- **Import alias** `@/*` → `src/*`.
- **Design tokens** live in `src/app/globals.css` (`@theme`), derived 1:1 from `DESIGN-apple.md`. Reference token utilities (`bg-primary`, `text-body`, `p-section`, `rounded-pill`, `shadow-product`) — never inline hex/px for themed values.
- ⚠️ **Spacing-token collision:** the named spacing keys `xs/sm/md/lg/xl` shadow Tailwind's t-shirt size scale, so width utilities like `max-w-md`/`w-lg` resolve to those *pixel* values, NOT the rem container scale. For content max-widths use `max-w-2xl`..`max-w-7xl` or arbitrary values (`max-w-[28rem]`).
- **Reusable components** live in `src/components/` (`Header`, `Footer`, `Button`, `Badge`, `Card`, `ProductCard`/`ProductGrid`, `Accordion`, `SearchInput`, `icons`). Compose pages from these — see `/styleguide` for the full set. Add a new shared component only when no existing one fits.
- Planned, **not yet installed** (per `todo.md`): Prisma + PostgreSQL (data layer), NextAuth (Naver/Kakao/Google social login), 포트원/토스 (payments), AWS S3 signed URLs (asset downloads). When adding these, follow the dependency order in `todo.md` (DB schema → auth → products → cart → checkout/download).
