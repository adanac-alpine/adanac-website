---
type: Business Case
title: Website Design Spec
description: Landing page website spec for Adanac Alpine Advisory — Next.js + Vercel, deployed as adanac-website project.
Dependencies: []
Test_Suite: [tests/components/]
Status: Final (Jul 2026)
resource: https://website-nu-one-11.vercel.app
tags: [website, design, landing-page, nextjs, vercel]
timestamp: "2026-12-30T00:00:00Z"
---

# Website Design Spec

## Executive Summary

One-page home page for Adanac Alpine Advisory Inc. — a solo IT consulting practice specializing in fintech digital transformation. Modern, clean, professional. Built with Next.js + Vercel. The separate `/ai-savings` page has [its own spec](spec-ai-savings-calculator.md).

---

## Overview

| Field | Value |
|-------|-------|
| Domain | `adanacalpine.ca` (registered, DNS configured) |
| Tech Stack | Next.js (App Router) + Tailwind CSS — versions in the [project overview](context-project-overview.md) |
| Hosting | Vercel (free tier) |
| Analytics | Vercel Analytics, Google Analytics — see [Analytics](context-project-overview.md#analytics) |
| Type | Single-page scroll (10 sections) |
| Vercel Project | `adanac-website` |
| Production URL | https://www.adanacalpine.ca |

---

## Design Direction

### Theme

Light, clean, modern — similar to Aequilibrium's approachability with Modes' professional polish. Not dark/moody. Approachable but authoritative.

### Color Palette

| Token | Hex | Use |
|-------|-----|-----|
| Navy | `#1a2332` | Primary text, dark backgrounds |
| Glacier Blue | `#4a90d9` | Primary accent, links, buttons |
| White | `#ffffff` | Backgrounds, text on dark |
| Light Gray | `#f8f9fa` | Section backgrounds, subtle fills |
| Green Accent | `#2d6a4f` | Secondary accent, highlights, Scoutloop section |

### Typography

- **Font:** Inter (Google Fonts)
- **Weights:** 300 (wordmark "ADVISORY"), 400 (body), 500 (emphasis), 600 (subheadings), 700 (headings), 800 (hero)
- **Headings:** Inter 700, navy `#1a2332`
- **Body:** Inter 400, dark gray `#333333`
- **Links:** Glacier Blue `#4a90d9`

### Visual Elements

- Subtle mountain imagery in hero background (abstract/geometric, not photo-heavy)
- Clean card-based service sections
- Generous whitespace
- Subtle shadows and rounded corners on cards
- Smooth scroll between sections

---

## Navigation

**Fixed top nav** with smooth scroll to sections (AI for Small Business opens `/ai-savings`):

```
[Logo/Name]    About    Services    How I Work    AI for Small Business    Contact
```

- Sticky on scroll
- Blur backdrop on scroll
- Mobile: hamburger menu
- Scroll-reveal brand lockup appears after hero

---

## Sections

### 1. Hero

**Layout:** Full viewport height, centered content, subtle mountain background

**Lockup:** 72px mark above an 18px wordmark (no divider), kept compact so the headline and CTAs
sit above the fold on a 13" laptop.

**Content:**
- **Headline:** Launch your digital banking platform.
- **Subtitle:** Implementation consulting for credit unions, banks, and FinTechs.
- **CTA Button:** Get in touch → scrolls to Contact section
- **Secondary:** Learn more → scrolls to About section

---

### 2. About Me

**Layout:** Two-column on desktop, stacked on mobile

**Content:**
- **Headshot:** Professional photo above the name and bio
- **Name:** Sergey Pochikovskiy (introduced in first line of copy)
- **LinkedIn:** Icon + link under the name
- **Bio:** 15+ years in financial services
- **Credentials card:** Education, Certifications, Teaching & Community

---

### 3. Services

**Layout:** Three platform cards. On phones (<768px) each card shows only its icon and heading, and opens on tap
(`components/PhoneFold.tsx`); from 768px up everything is visible.

- VeriChannel Migration
- Backbase Business Analysis
- Salesforce Financial Services Cloud

---

### 4. SocialProof (Track Record)

**Layout:** 3-column grid of all engagements (VeriPark / Backbase / Salesforce)

Every project is visible at once; each card's badge names its platform. Cards stagger in and
are not interactive (no hover lift), since they aren't links.

---

### 5. Process

**Layout:** 3-step horizontal flow

- Discovery → Implementation → Launch & Support

---

### 6. ToolsWorkflow

**Layout:** Marquee scrolling tool logos

Two rows of tool logos scrolling in opposite directions.

---

### 7. WhatIBring

**Layout:** 4-card grid. Folds on phones like Services.

- Multi-Vendor Governance, Hands-On Involvement, Coaching & Team Building, Bilingual

---

### 8. Scoutloop

Sits above Contact, so the page ends with the form.

**Layout:** Full-width section with green accent

Personal project showcase with tech stack logos.

---

### 9. Contact

**Layout:** Centered form (Formspree)

- Name, Email, Message, Submit
- Success/error states

---

### 10. Footer

**Layout:** Full-screen navy background (min-h-screen mobile, min-h-[60vh] desktop)

- Brand lockup
- Navigate links
- Contact info (email, LinkedIn)
- Copyright + legal links

---

## Technical Requirements

### Performance

- Static generation (SSG) — no server-side rendering needed
- Target: 100 Lighthouse score
- Optimized images (Next.js Image component)
- Minimal JavaScript bundle

### SEO

- Meta title: "Adanac Alpine Advisory — Digital Banking Business Analysis & Consulting"
- Meta description and canonical addresses: set per page; base address `lib/site.ts` (www)
- Open Graph images: `og-image-v4.png` (home), `og-ai-savings.png` (/ai-savings)
- Sitemap.xml (no change dates: a build-time date would be wrong)
- Robots.txt
- Structured data (schema.org JSON-LD): company and founder on home, service and package prices on /ai-savings. Built in `lib/structuredData.ts`; state only what the pages say
- `/llms.txt`: plain-text summary for AI assistants, written in `lib/siteSummary.ts`. Update it when services or pages change; prices update by themselves
- Markdown for AI tools: a request with `Accept: text/markdown` gets the `/llms.txt` text at `/`, and a short Markdown error (still a 404) at an address that doesn't exist. Rules in `next.config.js`, content in `app/index.md/route.ts` and `app/not-found.md/route.ts`. Browsers never send that header, so visitors see the normal pages

### Responsive

- Mobile-first design
- Breakpoints: 640px (sm), 768px (md), 1024px (lg), 1280px (xl)
- Touch-friendly navigation
- Readable on all screen sizes

### Accessibility

- Semantic HTML
- ARIA labels where needed
- Keyboard navigation
- Sufficient color contrast (WCAG AA): small text and buttons use `glacier-600`/`700` on light, `glacier-300` on navy; never plain `glacier`
- Hero text is visible from first paint (no opacity-0 entrance)
- Alt text on images

### Security

- Security headers are set in `next.config.js` for every page and covered by `tests/securityHeaders.test.ts`
- The content security policy lists every outside service the site may contact (Formspree, Sentry). Add new services there or browsers will block them

### Contact Form

- Client-side validation
- Formspree (no backend)
- Anti-spam: honeypot field
- Success/error states

---

## See Also

- [Project Overview](context-project-overview.md) — tech stack and deployment details
- [AI Time Savings Calculator](spec-ai-savings-calculator.md) — the separate `/ai-savings` page

---

## Implementation Status

| Area | Status | Notes |
|------|--------|-------|
| Spec | ✅ Done | This document |
| Content | ✅ Done | All copy finalized |
| Brand System | ✅ Done | TrianglePattern, AdanacMark, AdanacWordmark |
| Hero | ✅ Done | With CTA + Learn more |
| About Me | ✅ Done | Name, headshot, LinkedIn, bio + credentials grid |
| Services | ✅ Done | 3 platform cards |
| SocialProof | ✅ Done | Grid of all engagements |
| Process | ✅ Done | 3-step flow |
| ToolsWorkflow | ✅ Done | Marquee logos |
| WhatIBring | ✅ Done | 4-card grid |
| TechStack | ❌ Deprecated | Not shown on any page; `components/TechStack.tsx` is kept |
| Scoutloop | ✅ Done | Personal project |
| Contact | ✅ Done | Formspree form |
| Footer | ✅ Done | Full-screen navy |
| Navigation | ✅ Done | Fixed nav + scroll-reveal |
| Testing | ✅ Done | All tests pass |
| SEO | ✅ Done | Sitemap, OG, meta |
| Sentry | ✅ Done | Error monitoring |
| Deploy | ✅ Done | Vercel auto-deploy on push to main |
| Domain | ✅ Done | adanacalpine.ca registered, www → Vercel |
