import { render } from '@testing-library/react'
import { existsSync } from 'fs'
import path from 'path'
import { describe, it, expect } from 'vitest'
import JsonLd from '../components/JsonLd'
import { PACKAGES } from '../lib/aiSavings'
import { SITE_URL } from '../lib/site'
import { aiSetupStructuredData, homeStructuredData } from '../lib/structuredData'

type Node = Record<string, any>
const home = homeStructuredData['@graph'] as Node[]
const byType = (type: string) => home.find((n) => n['@type'] === type)!

describe('structured data', () => {
  it('describes the company and its founder, linked to each other', () => {
    expect(byType('Organization').legalName).toBe('Adanac Alpine Advisory Inc.')
    expect(byType('Organization').founder['@id']).toBe(byType('Person')['@id'])
    expect(byType('Person').worksFor['@id']).toBe(byType('Organization')['@id'])
  })

  it('points to images that exist on this site', () => {
    for (const url of [byType('Organization').logo, byType('Person').image]) {
      expect(url.startsWith(SITE_URL)).toBe(true)
      expect(existsSync(path.join(__dirname, '../public', url.slice(SITE_URL.length)))).toBe(true)
    }
  })

  it('lists every setup package at the price shown on the page', () => {
    const offers = aiSetupStructuredData.offers as Node[]
    expect(offers.map((o) => o.name)).toEqual(PACKAGES.map((p) => p.name))
    offers.forEach((o, i) => {
      const spec = o.priceSpecification
      expect(spec.priceCurrency).toBe('CAD')
      expect(spec.valueAddedTaxIncluded).toBe(false)
      // "from" packages state a minimum, not an exact price.
      expect(PACKAGES[i].fromPrice ? spec.minPrice : spec.price).toBe(PACKAGES[i].price)
      if (PACKAGES[i].fromPrice) expect(spec.price).toBeUndefined()
    })
  })

  it('cannot be broken out of by text containing a closing script tag', () => {
    const { container } = render(<JsonLd data={{ name: '</script><b>x</b>' }} />)
    const script = container.querySelector('script[type="application/ld+json"]')!
    expect(script.innerHTML).not.toContain('<')
    expect(JSON.parse(script.innerHTML).name).toBe('</script><b>x</b>')
  })
})
