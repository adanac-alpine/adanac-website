import { render } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import Home from '../app/page'

vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn() }) }))

describe('home page', () => {
  it('ends with the contact form, after Scoutloop', () => {
    const { container } = render(<Home />)
    const sections = [...container.querySelectorAll('main > section')]
    expect(sections.at(-1)).toHaveAttribute('id', 'contact')
    expect(sections.at(-2)).toHaveTextContent(/scoutloop/i)
  })
})
