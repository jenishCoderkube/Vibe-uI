import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Iphone } from '../iphone'

describe('Iphone Component', () => {
  it('renders device chassis, custom screen content, and unique mask IDs', () => {
    const { container } = render(
      <div>
        <Iphone variant="glass">
          <div>Mobile Wallet</div>
        </Iphone>
        <Iphone variant="retro" />
      </div>,
    )

    expect(screen.getByText('Mobile Wallet')).toBeInTheDocument()
    const phones = container.querySelectorAll('[data-slot="iphone"]')
    expect(phones).toHaveLength(2)
    expect(phones[0]).toHaveAttribute('data-variant', 'glass')
    expect(phones[1]).toHaveAttribute('data-variant', 'retro')

    const masks = container.querySelectorAll('mask')
    expect(masks).toHaveLength(2)
    expect(masks[0].id).not.toBe(masks[1].id)
  })

  it('renders screenshot image when src is passed', () => {
    render(<Iphone src="/mobile.png" />)
    const img = screen.getByRole('img', { name: 'iPhone preview' })
    expect(img).toHaveAttribute('src', '/mobile.png')
  })
})
