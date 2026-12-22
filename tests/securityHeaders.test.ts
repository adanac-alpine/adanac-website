// @vitest-environment node
import { createRequire } from 'module'
import { describe, it, expect } from 'vitest'

const config = createRequire(import.meta.url)('../next.config.js')

describe('security headers', () => {
  it('sends them on every page and allows the services the site depends on', async () => {
    const resolved = typeof config === 'function' ? await config('phase-production-build', { defaultConfig: {} }) : config
    const [rule] = await resolved.headers()
    const headers = Object.fromEntries(rule.headers.map((h: { key: string; value: string }) => [h.key, h.value]))
    const csp = headers['Content-Security-Policy']

    expect(rule.source).toBe('/(.*)')
    expect(csp).toContain("frame-ancestors 'none'")
    expect(csp).toMatch(/connect-src [^;]*https:\/\/formspree\.io/)
    expect(csp).toMatch(/connect-src [^;]*sentry\.io/)
    expect(csp).not.toContain('unsafe-eval')
    expect(headers['X-Content-Type-Options']).toBe('nosniff')
  })
})
