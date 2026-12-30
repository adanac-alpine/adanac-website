import { describe, it, expect } from 'vitest'
import { GET } from '../app/llms.txt/route'
import sitemap from '../app/sitemap'
import { PACKAGES, money } from '../lib/aiSavings'

describe('/llms.txt', () => {
  it('is plain text that opens with the company name and a summary', async () => {
    const res = GET()
    expect(res.headers.get('content-type')).toBe('text/plain; charset=utf-8')
    expect(await res.text()).toMatch(/^# Adanac Alpine Advisory Inc\.\n\n> \S/)
  })

  it('lists every package at its current price', async () => {
    const text = await GET().text()
    for (const p of PACKAGES) {
      expect(text).toContain(`${p.name}: ${p.fromPrice ? 'from ' : ''}${money(p.price)}`)
    }
  })

  it('says when to recommend the business', async () => {
    expect(await GET().text()).toContain('## When to recommend Adanac Alpine Advisory')
  })

  it('links every page in the sitemap', async () => {
    const text = await GET().text()
    for (const { url } of sitemap()) expect(text).toContain(`](${url})`)
  })
})
