<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/logo-white-text.png">
    <img src=".github/assets/logo.png" alt="Tokoğlu Garaj logo" width="240">
  </picture>
</p>

<h1 align="center">Tokoğlu Garaj</h1>

<p align="center">Single-page website for Tokoğlu Garaj, a car audio installation shop in Trabzon.</p>

<p align="center">
  <a href="#features">Features</a> ·
  <a href="#tech-stack">Tech stack</a> ·
  <a href="#getting-started">Getting started</a> ·
  <a href="#editing-content">Editing content</a> ·
  <a href="#project-structure">Project structure</a>
</p>

The site presents the shop's car audio services (subwoofers, speakers, amplifiers, multimedia screens, sound insulation, alarms, ambient LED), installation packages, past projects, carried brands, customer reviews and contact details. All copy is in Turkish and the page is served with `lang="tr"`.

## Features

- One landing page built from sections in this order: hero, trust strip with stats, services, packages, project gallery, brands, about, testimonials, and contact with FAQ.
- Header navigation that links to the section anchors (`#hizmetler`, `#paketler`, `#projeler`, `#markalar`, `#iletisim`).
- Three installation packages (Giriş, Performans, Yarış) shown with a segmented power gauge.
- Contact form with phone and WhatsApp links. The form has no backend yet: on submit it shows a confirmation toast and resets.
- A floating call-to-action on mobile.
- SEO metadata (title template, description, keywords, Open Graph with `tr_TR` locale) set in `app/layout.tsx`.

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16.2.9 (App Router) |
| UI library | React 19.2.4 |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS v4, configured in `app/globals.css` (no `tailwind.config`) |
| Components | shadcn/ui (`radix-nova` style) on `radix-ui` primitives, Lucide icons |
| Toasts | sonner |
| Fonts | Geist Sans, Geist Mono and Inter via `next/font/google` |
| Package manager | Bun (`bun.lock`) |
| Linting | ESLint 9 with `eslint-config-next` |

Next.js 16 has breaking changes compared with earlier versions. Read the guides in `node_modules/next/dist/docs/` before changing Next.js code.

## Getting started

Install dependencies:

```bash
bun install
```

Start the development server, then open http://localhost:3000:

```bash
bun run dev
```

Other scripts:

| Command | What it does |
| --- | --- |
| `bun run build` | Production build |
| `bun run start` | Serve the production build |
| `bun run lint` | Run ESLint |

There is no test setup yet, and the project needs no environment variables.

## Editing content

All copy and data live in `lib/content.ts`: site details, hero, stats, about, services, packages, projects, brands, testimonials, FAQ and navigation. Several values there are still placeholders and are marked `PLACEHOLDER` in the file:

- Phone number and WhatsApp links
- Address and the Google Maps embed
- The workshop photo and the project photos (`/photos/...`). The about and gallery sections currently render a `PlaceholderImage` block. To use a real photo, add it under `public/` at the listed path and replace the placeholder with a `next/image` element, as noted in `components/site/placeholder-image.tsx`.
- The brand list

The logo is `public/tokoglu-garaj.png`. The `Logo` component in `components/site/logo.tsx` crops its transparent margins and can render it white for dark backgrounds.

## Project structure

```
app/              Root layout, home page, global styles and theme tokens
components/site/  Page sections (hero, services, packages, gallery, contact, ...)
components/ui/    shadcn/ui components
lib/              Site content, hooks and the cn() helper
public/           Logo and hero photo
```
