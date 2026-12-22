import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import PhoneFold from '../../components/PhoneFold'

const setup = () =>
  render(
    <PhoneFold title="Topic" icon={<i />} headingClassName="">
      <p>Details</p>
    </PhoneFold>,
  )

describe('PhoneFold', () => {
  it('starts closed on phones but always shows the body from md up', () => {
    setup()
    const button = screen.getByRole('button', { name: 'Topic' })
    expect(button).toHaveAttribute('aria-expanded', 'false')
    const body = document.getElementById(button.getAttribute('aria-controls')!)!
    expect(body).toHaveTextContent('Details')
    expect(body).toHaveClass('hidden', 'md:block')
  })

  it('opens and closes on tap', () => {
    setup()
    const button = screen.getByRole('button', { name: 'Topic' })
    const body = document.getElementById(button.getAttribute('aria-controls')!)!
    fireEvent.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'true')
    expect(body).not.toHaveClass('hidden')
    fireEvent.click(button)
    expect(body).toHaveClass('hidden')
  })
})
