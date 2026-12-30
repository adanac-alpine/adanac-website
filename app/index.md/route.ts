import { siteSummary } from '@/lib/siteSummary'

// The home page for AI tools that ask for Markdown. next.config.js sends them here.
export const dynamic = 'force-static'

export function GET() {
  return new Response(siteSummary, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8', Vary: 'Accept' },
  })
}
