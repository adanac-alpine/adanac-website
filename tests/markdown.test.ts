// @vitest-environment node
import { createRequire } from 'module'
import { describe, it, expect } from 'vitest'
import { GET as getHome } from '../app/index.md/route'
import { GET as getNotFound } from '../app/not-found.md/route'
import { GET as getLlmsTxt } from '../app/llms.txt/route'

const config = createRequire(import.meta.url)('../next.config.js')

describe('Markdown for AI tools', () => {
  it('serves the home page as Markdown with the same text as /llms.txt', async () => {
    const res = getHome()
    expect(res.status).toBe(200)
    expect(res.headers.get('content-type')).toBe('text/markdown; charset=utf-8')
    expect(res.headers.get('vary')).toBe('Accept')
    expect(await res.text()).toBe(await getLlmsTxt().text())
  })

  it('keeps the 404 status and points to the main pages', async () => {
    const res = getNotFound()
    expect(res.status).toBe(404)
    expect(res.headers.get('content-type')).toBe('text/markdown; charset=utf-8')
    expect(await res.text()).toContain('/llms.txt)')
  })

  it('sends only requests that ask for Markdown to the Markdown versions', async () => {
    const resolved = typeof config === 'function' ? await config('phase-production-build', { defaultConfig: {} }) : config
    const { beforeFiles, fallback } = await resolved.rewrites()
    const rules = [
      beforeFiles.find((r: { source: string }) => r.source === '/'),
      fallback.find((r: { destination: string }) => r.destination === '/not-found.md'),
    ]
    const chromeAccept = 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8'

    for (const rule of rules) {
      const [{ type, key, value }] = rule.has
      expect([type, key]).toEqual(['header', 'accept'])
      const matches = (accept: string) => new RegExp(`^${value}$`).test(accept)
      expect(matches('text/markdown')).toBe(true)
      expect(matches('text/markdown, text/html, */*')).toBe(true)
      expect(matches(chromeAccept)).toBe(false)
    }
  })
})
