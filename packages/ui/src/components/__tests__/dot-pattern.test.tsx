import React from 'react'
import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import { DotPattern } from '../dot-pattern'

describe('DotPattern Component', () => {
  it('renders an aria-hidden SVG dot grid with pattern definition', () => {
    const { container } = render(<DotPattern width={24} height={24} cr={2} />)
    const svg = container.querySelector('[data-slot="dot-pattern"]')
    expect(svg).toBeInTheDocument()
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg).toHaveAttribute('data-variant', 'default')

    const pattern = container.querySelector('pattern')
    expect(pattern).toHaveAttribute('width', '24')
    expect(pattern).toHaveAttribute('height', '24')

    const circle = container.querySelector('circle')
    expect(circle).toHaveAttribute('r', '2')
  })

  it('applies aesthetic preset variants and glow animation class', () => {
    const { container } = render(<DotPattern variant="cyberpunk" glow />)
    const svg = container.querySelector('[data-slot="dot-pattern"]')
    expect(svg).toHaveAttribute('data-variant', 'cyberpunk')
    expect(svg).toHaveClass('fill-emerald-500/55')
    expect(container.querySelector('circle')).toHaveClass('animate-pulse')
  })
})
