---
type: Context
title: Project Overview
description: Authoritative overview of Adanac Alpine Advisory website — tech stack, architecture, deployment, and constraints.
tags: [overview, context, project, tech-stack]
timestamp: "2027-01-01T00:00:00Z"
---

# Project Overview

> **`context-` file — authoritative.** Read this before any work on the codebase.

---

## Project Snapshot

Marketing website for Adanac Alpine Advisory Inc. — a solo IT consulting practice specializing in fintech digital transformation. Modern, clean, professional. Built with Next.js + Vercel.

- **Pages:** `/` (one-page home page), `/ai-savings` ([AI Time Savings Calculator](spec-ai-savings-calculator.md)), `/privacy`, `/terms`
- **For AI assistants:** `/llms.txt`, a plain-text summary of the site
- **Live site:** https://www.adanacalpine.ca (adanacalpine.ca redirects here; set in `lib/site.ts`)
- **Vercel address:** https://website-nu-one-11.vercel.app
- **Repo:** github.com/adanac-alpine/adanac-website

---

## Tech Stack

The single source of truth for versions — AGENTS.md and other docs stay version-free.

| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | Next.js (App Router, Turbopack builds) | 16.x |
| UI | React | 19.x |
| Styling | Tailwind CSS | 3.4.x |
| Animation | Framer Motion | 12.x |
| Testing | Vitest + React Testing Library | latest |
| Linting | ESLint (flat config, `eslint .`) | 9.x |
| Icons | Lucide React | latest |
| Error Monitoring | Sentry (`@sentry/nextjs`) | 10.x |
| Runtime | Node.js (CI + Vercel) | 22 LTS |
| Hosting | Vercel (free tier) | — |

---

## Architecture

### Component Structure

```
components/
├── brand/              # Brand system (AdanacMark, AdanacWordmark, TrianglePattern)
├── animation/          # Shared animation primitives (FadeIn, StaggerChildren, StaggerItem) + MotionProvider
├── Hero.tsx            # Full-viewport hero with CTA
├── About.tsx           # Bio + credentials grid
├── Services.tsx        # 3 platform service cards
├── SocialProof.tsx     # Grid of all engagements (VeriPark/Backbase/Salesforce), no tabs
├── Process.tsx         # 3-step delivery process
├── ToolsWorkflow.tsx   # Marquee tool logos
├── WhatIBring.tsx      # Value props grid
├── Scoutloop.tsx       # Personal project showcase
├── TechStack.tsx       # Platform brand logos grid — not shown on any page
├── Contact.tsx         # Formspree contact form
├── Navigation.tsx      # Fixed nav with scroll-reveal lockup
├── Footer.tsx          # Full-screen footer
├── PhoneFold.tsx       # Tap-to-open cards on phones (Services, WhatIBring)
├── GoogleAnalytics.tsx     # Google Tag Manager + Analytics, live site only
├── AiSavingsSections.tsx    # /ai-savings page sections
├── AiSavingsCalculator.tsx  # /ai-savings calculator
└── JsonLd.tsx          # Adds structured data to a page, invisible to visitors
```

### Home Page Section Order

```
Hero → About → Services → SocialProof → Process → ToolsWorkflow →
WhatIBring → Scoutloop → Contact → Footer
```

### Search Engines and AI Assistants

- **Structured data** (schema.org): `lib/structuredData.ts`, added to `/` and `/ai-savings` by `components/JsonLd.tsx`. State only what the pages say, and never name a client.
- **`/llms.txt`:** written in `lib/siteSummary.ts`. Update it when services or pages change.
- Package prices in both come from `lib/aiSavings.ts`, so they update by themselves.
- **Markdown for AI tools:** requests that send `Accept: text/markdown` get the `/llms.txt` text at `/`, and a short Markdown 404 at addresses that don't exist. Rules are in `next.config.js`; browsers never send that header.

### Analytics

- **Vercel Analytics:** no cookies.
- **Google Analytics** (`G-TJ8S256MVZ`), loaded through Tag Manager (`GTM-WP2HNL7Z`) by `components/GoogleAnalytics.tsx`. Live site only, so previews don't count as visits.
- **No consent banner, by choice.** To limit what is collected, cookies are deleted when the browser closes and advertising uses are denied. Denying analytics cookies as well would leave visits out of Google's standard reports.
- The privacy policy (Section 5) describes this setup. Update it when the setup or the Tag Manager container changes.
- A new tag in the container may also need its address added to the security policy in `next.config.js`.

### Brand System

| Token | Value | Use |
|-------|-------|-----|
| Navy | `#1a2332` | Primary text, dark backgrounds |
| Glacier | `#4a90d9` | Primary accent, links, buttons |
| Forest | `#2d6a4f` | Secondary accent, Scoutloop section |
| Off-white | `#f8f9fa` | Light section backgrounds |

### Color Classes (Tailwind)

- `bg-navy`, `text-navy` — dark backgrounds
- `bg-glacier`, `text-glacier` — accent blue
- `bg-forest`, `text-forest` — green accent
- `bg-off-white` — light backgrounds

---

## Testing

- **Framework:** Vitest + React Testing Library
- **Location:** `tests/components/` for components; `tests/` for page-level checks (section order, metadata, structured data, `/llms.txt`, security headers)
- **Command:** `npm run test -- --run` (prints the current count)

---

## Deployment

### Current

Vercel-GitHub integration active. Push to `main` → auto-deploy production. PR branches → preview deployments.

### Auto-deploy

Vercel-GitHub integration is active. Pushes to `main` auto-deploy to production. PR previews work on non-main branches.

---

## Key URLs

| Resource | URL |
|----------|-----|
| Production | https://www.adanacalpine.ca |
| Vercel Dashboard | https://vercel.com/segey-ps-projects/adanac-website |
| GitHub Repo | https://github.com/adanac-alpine/adanac-website |
| Formspree Endpoint | https://formspree.io/f/meajdzkz |

---

## Hard Rules

1. **Tests must pass before commit** — `npm run test -- --run`
2. **Build must pass before deploy** — `npm run build`
3. **Anonymize client names** — never name any current or former client in copy
4. **This file is locked** — do not modify without explicit approval
