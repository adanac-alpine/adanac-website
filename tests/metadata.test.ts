import { existsSync } from 'fs'
import path from 'path'
import { describe, it, expect, vi } from 'vitest'

vi.mock('next/font/google', () => ({ Inter: () => ({ className: 'inter' }) }))

import { metadata as home } from '../app/layout'
import { metadata as aiSavings } from '../app/ai-savings/page'
import { metadata as privacy } from '../app/privacy/page'
import { metadata as terms } from '../app/terms/page'
import sitemap from '../app/sitemap'

describe('search and link-preview metadata', () => {
  it('gives every page its own canonical address', () => {
    expect([home, aiSavings, privacy, terms].map((m) => m.alternates?.canonical)).toEqual([
      '/',
      '/ai-savings',
      '/privacy',
      '/terms',
    ])
  })

  it('uses the www address, which the bare domain redirects to', () => {
    expect(String(home.metadataBase)).toBe('https://www.adanacalpine.ca/')
    for (const { url } of sitemap()) expect(url).toMatch(/^https:\/\/www\.adanacalpine\.ca/)
  })

  it('makes no claim about when pages changed, since a build-time date would be wrong', () => {
    for (const page of sitemap()) expect(page).not.toHaveProperty('lastModified')
  })

  it('gives /ai-savings its own link preview, with images that exist', () => {
    expect(aiSavings.openGraph?.title).toMatch(/AI Assistant Setup/)
    for (const m of [home, aiSavings]) {
      const [image] = m.openGraph?.images as { url: string }[]
      expect(existsSync(path.join(__dirname, '../public', image.url))).toBe(true)
    }
  })
})
