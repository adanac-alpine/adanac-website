import { SITE_URL } from '@/lib/site'

// The "page not found" error for AI tools that ask for Markdown. next.config.js sends them here.
export const dynamic = 'force-static'

const body = `# Page not found

The page you asked for doesn't exist or has been moved. Try one of these instead:

- [Home](${SITE_URL}): services, background, credentials and past projects
- [AI assistant setup](${SITE_URL}/ai-savings): packages, time-savings calculator and common questions
- [Site summary for AI assistants](${SITE_URL}/llms.txt)
- [Sitemap](${SITE_URL}/sitemap.xml)
`

export function GET() {
  return new Response(body, {
    status: 404,
    headers: { 'Content-Type': 'text/markdown; charset=utf-8', Vary: 'Accept' },
  })
}
