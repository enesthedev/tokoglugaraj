# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Critical: Next.js version

This project uses **Next.js 16.2.9** with **React 19.2.4**. As AGENTS.md warns, this is not the Next.js in your training data — APIs and conventions have breaking changes. **Read the relevant guide under `node_modules/next/dist/docs/` (e.g. `01-app/`) before writing any Next.js code**, and heed deprecation notices.

## Commands

This project uses **Bun** (`bun.lock`). Use `bun install` to add dependencies.

- `bun run dev` — start the dev server (http://localhost:3000)
- `bun run build` — production build
- `bun run start` — serve the production build
- `bun run lint` — run ESLint

There is no test setup yet.

## Architecture

App Router project bootstrapped from create-next-app, with shadcn/ui layered on top.

- **Routing**: App Router under `app/`. `app/layout.tsx` is the root layout; routes are folders with `page.tsx`.
- **Path alias**: `@/*` maps to the repo root (e.g. `@/lib/utils`, `@/components/ui/...`).
- **Styling**: Tailwind CSS **v4** — configured entirely in CSS, there is **no `tailwind.config`**. All theme tokens, the `@theme inline` block, CSS variables, and light/dark palettes live in `app/globals.css`. Imports `shadcn/tailwind.css` and `tw-animate-css`. Colors use `oklch`; dark mode is the `.dark` class variant.
- **UI components**: shadcn/ui, configured in `components.json` (style `radix-nova`, base color `neutral`, RSC enabled, Lucide icons). Generated components go in `components/ui/`. Built on the `radix-ui` package primitives + `class-variance-authority`. Add components with the shadcn CLI rather than hand-rolling.
- **`cn()` helper** (`lib/utils.ts`): merges class names via `clsx` + `tailwind-merge` — use it for conditional/variant class composition.
- **Fonts**: Geist Sans, Geist Mono, and Inter are loaded via `next/font/google` in `app/layout.tsx` and exposed as the `--font-geist-sans`, `--font-geist-mono`, and `--font-sans` CSS variables.

## Conventions

- TypeScript `strict` mode is on.
- ESLint uses the flat-config `eslint-config-next` (core-web-vitals + typescript).

## Git conventions

- Work on the `main` branch (no feature branches for this project).
- Use **atomic commits**: one logical change per commit.
- Commit messages are in **English**, following Conventional Commits
  (`feat:`, `fix:`, `refactor:`, `style:`, `chore:`, `docs:` …).
