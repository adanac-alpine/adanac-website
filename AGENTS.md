# Adanac Alpine Advisory Website — Agent Guide

**Read this before touching any code.** Project-specific entry point for AI-assisted work.
Global workspace rules live in `Projects/AGENTS.md` — this file adds project context on top of those.

---

## Project snapshot

Marketing website for Adanac Alpine Advisory Inc. — fintech digital transformation consulting. A one-page home page plus `/ai-savings` (savings calculator), `/privacy` and `/terms`. Next.js (App Router) + Tailwind CSS, deployed to Vercel. Current versions: `specs/context-project-overview.md`.

- **Live site:** https://www.adanacalpine.ca (adanacalpine.ca redirects here; set in `lib/site.ts`)
- **Vercel address:** https://website-nu-one-11.vercel.app
- **Repo:** github.com/adanac-alpine/adanac-website

---

## Key references

| File | Read When |
|------|-----------|
| `specs/index.md` | Starting any task — find the right spec fast |
| `specs/context-project-overview.md` | Starting any task — tech stack, architecture, constraints |
| `specs/context-docs-standard.md` | Creating or updating any spec or doc |
| `specs/spec-website-design.md` | UI/UX changes, section modifications |
| `project-rules.md` | Test/build/deploy commands |

---

## Workflow rules

1. **Spec first.** Read `specs/index.md` and the relevant `spec-` file before writing code.
   `context-*` files are authoritative on decisions and constraints. If one disagrees with the code on
   a fact (sections, versions, counts), don't change the site to match it: tell the user and propose a
   correction to the file.
2. **Test before commit.** Run `npm run test -- --run`, `npm run build` and `npm run lint` before every commit.
3. **Push a branch and open a PR.** Branches get a Vercel preview; merging to `main` deploys to production. Use `vercel --prod --yes` only for urgent hotfixes.
4. **End every task with a summary:**
   - **What shipped** — concise bullets of changes
   - **Next steps** — what the user must do (if anything)
5. **Anonymize client names.** Never name any current or former client in copy or in this repo, except a first name in a testimonial the client approved in writing.
6. **This file is locked.** Do not modify without explicit approval. Add detail to `specs/` instead.

---

## Hard rules

- **Ship through a PR** — merging to `main` deploys to production. Use `vercel --prod --yes` only for urgent hotfixes.
- **No structural changes without approval** — component reordering, new sections, new dependencies
- **Tests must pass before commit** — `npm run test -- --run`
- **Build must pass before deploy** — `npm run build`
- **Protected files:** AGENTS.md, project-rules.md — no changes without approval

---

## Testing rules

- Run `npm run test -- --run` before every commit.
- When a test fails, find out which side is wrong. If the change broke the site, fix the code; if the site was changed on purpose, update the test. Don't weaken or delete a test just to make it pass.
- Naming: `tests/components/[Component].test.tsx`
- All tests must pass. `npm run test -- --run` prints the current count.
