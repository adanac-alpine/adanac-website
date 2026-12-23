---
type: Context
title: Website Overview
description: Website content, assets, and design spec for Adanac Alpine Advisory landing page build.
Category: Operations
Decision_Status: N/A
Status: Active (Dec 2026)
tags: [website, content, assets, design]
timestamp: "2026-12-22T00:00:00Z"
---

# Adanac Alpine Advisory Website

Marketing website for Adanac Alpine Advisory: https://www.adanacalpine.ca. Next.js + Tailwind CSS, deployed to Vercel. Current versions are in the [project overview](specs/context-project-overview.md).

## Quick Start

```bash
npm install
npm run dev        # localhost:3000
```

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm test` | Run test suite (Vitest) |
| `npm run test:watch` | Tests in watch mode |

## Testing

Vitest + React Testing Library. Component tests live in `tests/components/`; page-level checks live in `tests/`.

```bash
npm test           # single run
npm run test:watch # watch mode
```

**Coverage:** every home page section, the `/ai-savings` page and calculator, page metadata and security headers.

## CI/CD

GitHub Actions workflow (`.github/workflows/deploy.yml`) runs CI only: lint → typecheck → build → tests on every push/PR to `main`.

Production deploys are handled by the native Vercel-GitHub integration (project linked to `adanac-alpine/adanac-website`, productionBranch `main`). Push to `main` → Vercel auto-deploys. Use `vercel --prod --yes` only for urgent hotfixes.

## Project Structure

```
├── app/                    # Next.js app router
│   ├── page.tsx            # Home page (all sections)
│   ├── layout.tsx          # Root layout
│   ├── ai-savings/         # AI time savings calculator page
│   ├── privacy/            # Privacy policy
│   └── terms/              # Terms of service
├── components/             # React components (full list in the project overview)
├── lib/                    # Site address, calculator data and maths
├── specs/                  # Specs and project documentation
├── tests/                  # Test suite (Vitest)
│   └── components/         # Component tests
├── public/                 # Static assets
├── vitest.config.ts        # Test config
└── tailwind.config.js      # Theme (navy, glacier, forest)
```

## Documents

| Document | Description | Status |
|----------|-------------|--------|
| [Project Overview](specs/context-project-overview.md) | Tech stack, architecture, deployment, constraints | Authoritative |
| [Design Spec](specs/spec-website-design.md) | Home page design, sections, technical requirements | Final |
| [Content Brief](content-brief.md) | All copy, bios, and descriptions for the build | Draft |

All specs are listed in the [spec index](specs/index.md).
