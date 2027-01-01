import { render } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import GoogleAnalytics from '@/components/GoogleAnalytics'

vi.mock('next/script', () => ({
  default: ({ strategy, ...props }: { strategy?: string } & React.ComponentProps<'script'>) => (
    <script data-strategy={strategy} {...props} type="text/plain" />
  ),
}))

afterEach(() => vi.unstubAllEnvs())

describe('GoogleAnalytics', () => {
  it.each(['preview', 'development', ''])('loads nothing when the environment is "%s"', (env) => {
    vi.stubEnv('VERCEL_ENV', env)
    const { container } = render(<GoogleAnalytics />)
    expect(container).toBeEmptyDOMElement()
  })

  it('sets the privacy limits before loading Tag Manager on the live site', () => {
    vi.stubEnv('VERCEL_ENV', 'production')
    const { container } = render(<GoogleAnalytics />)
    const [setup, loader] = Array.from(container.querySelectorAll('script'))

    expect(loader).toHaveAttribute('src', 'https://www.googletagmanager.com/gtm.js?id=GTM-WP2HNL7Z')
    for (const limit of ["ad_storage: 'denied'", "ad_user_data: 'denied'", "ad_personalization: 'denied'", 'cookie_expires: 0']) {
      expect(setup.innerHTML).toContain(limit)
    }
    expect(setup.innerHTML.indexOf("'consent'")).toBeLessThan(setup.innerHTML.indexOf('gtm.start'))
  })
})
