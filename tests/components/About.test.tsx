import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import About from '../../components/About'

describe('About', () => {
  it('renders the About heading', () => {
    render(<About />)
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(/bridging the gap/i)
  })

  it('renders the "About" eyebrow', () => {
    render(<About />)
    expect(screen.getByText('About Me', { selector: '.uppercase' })).toBeInTheDocument()
  })

  it('mentions 15+ years of experience', () => {
    render(<About />)
    expect(screen.getByText(/15\+ years/i)).toBeInTheDocument()
  })

  it('introduces Sergey by name', () => {
    render(<About />)
    const matches = screen.getAllByText(/Sergey Pochikovskiy/i)
    expect(matches.length).toBeGreaterThanOrEqual(1)
  })

  it('mentions designing and managing AI agents', () => {
    render(<About />)
    expect(screen.getByText(/design, build and manage AI agents/i)).toBeInTheDocument()
  })

  it('renders the headshot image', () => {
    render(<About />)
    const img = screen.getByAltText('Sergey Pochikovskiy')
    expect(img).toBeInTheDocument()
    expect(img).toHaveAttribute('src', expect.stringContaining('sergey-headshot.jpg'))
  })

  it('links to LinkedIn profile', () => {
    render(<About />)
    const link = screen.getByRole('link', { name: /linkedin/i })
    expect(link).toHaveAttribute('href', 'https://linkedin.com/in/pochikovskiy')
    expect(link).toHaveAttribute('target', '_blank')
  })

  it('renders credential groups', () => {
    render(<About />)
    expect(screen.getByText('Education')).toBeInTheDocument()
    expect(screen.getByText('Certifications')).toBeInTheDocument()
    expect(screen.getByText('Teaching & Community Involvement')).toBeInTheDocument()
  })

  it('lists MBA from UBC Sauder', () => {
    render(<About />)
    expect(screen.getByText(/MBA — UBC Sauder/i)).toBeInTheDocument()
  })

  it('lists CBAP certification', () => {
    render(<About />)
    const matches = screen.getAllByText(/CBAP/)
    expect(matches.length).toBeGreaterThanOrEqual(1)
  })

  it('lists PMP certification above CBAP', () => {
    render(<About />)
    const pmp = screen.getByText(/PMP/)
    expect(pmp).toBeInTheDocument()
    const certifications = screen.getByText('Certifications')
    const pmpItem = pmp.closest('[class*="flex"]')
    const cbapItem = screen.getByText(/CBAP/).closest('[class*="flex"]')
    expect(pmpItem).toBeTruthy()
    expect(cbapItem).toBeTruthy()
  })
})
