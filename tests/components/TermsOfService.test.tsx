import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import TermsOfService from '@/app/terms/page'

function sectionText(heading: string) {
  return screen.getByRole('heading', { name: heading }).closest('section')?.textContent ?? ''
}

describe('TermsOfService', () => {
  it('test_terms_websiteUse_allowsSearchEnginesAndAiAssistants', () => {
    render(<TermsOfService />)
    expect(sectionText('3. Website Use')).toContain(
      'Search engines and AI assistants may read, index, summarize, and cite our public pages.'
    )
  })

  it('test_terms_websiteUse_stillProhibitsBulkCopyingAndRepublishing', () => {
    render(<TermsOfService />)
    const prohibited = screen.getAllByRole('listitem').map((item) => item.textContent)
    expect(prohibited).toContain('Use automated systems to copy content in bulk or republish it')
    expect(prohibited.join(' ')).not.toMatch(/scrape|extract/i)
  })

  it('test_terms_intellectualProperty_defersToWebsiteUsePermission', () => {
    render(<TermsOfService />)
    expect(sectionText('4. Intellectual Property')).toContain(
      'You may not reproduce or distribute content without written permission, except as Section 3 allows.'
    )
  })
})
