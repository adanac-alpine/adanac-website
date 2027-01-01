// @vitest-environment node
import { createRequire } from 'module'
import { afterEach, describe, it, expect, vi } from 'vitest'

const require = createRequire(import.meta.url)
const config = require('../next.config.js')

async function cspFor(vercelEnv: string): Promise<string> {
  vi.stubEnv('VERCEL_ENV', vercelEnv)
  const path = require.resolve('../next.config.js')
  delete require.cache[path]
  const fresh = require(path)
  const resolved = typeof fresh === 'function' ? await fresh('phase-production-build', { defaultConfig: {} }) : fresh
  const [rule] = await resolved.headers()
  return rule.headers.find((h: { key: string }) => h.key === 'Content-Security-Policy').value
}

afterEach(() => vi.unstubAllEnvs())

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

  it('allows Google Analytics on the live site only', async () => {
    const live = await cspFor('production')
    expect(live).toMatch(/script-src [^;]*https:\/\/www\.googletagmanager\.com/)
    expect(live).toMatch(/connect-src [^;]*https:\/\/\*\.google-analytics\.com/)
    expect(await cspFor('preview')).not.toContain('google')
  })
})
