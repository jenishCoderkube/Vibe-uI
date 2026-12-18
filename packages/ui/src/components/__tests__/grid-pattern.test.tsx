import React from 'react'
import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import { GridPattern } from '../grid-pattern'

describe('GridPattern Component', () => {
  it('renders SVG grid pattern and optional highlighted squares', () => {
    const { container } = render(
      <GridPattern
        width={40}
        height={40}
        squares={[
          [1, 2],
          [3, 4],
        ]}
      />,
    )

    const svg = container.querySelector('[data-slot="grid-pattern"]')
    expect(svg).toBeInTheDocument()
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg).toHaveAttribute('data-variant', 'default')

    // 1 base background rect + 2 square highlight rects
    expect(container.querySelectorAll('rect')).toHaveLength(3)
  })

  it('applies aesthetic preset variants', () => {
    const { container } = render(<GridPattern variant="glow" />)
    const svg = container.querySelector('[data-slot="grid-pattern"]')
    expect(svg).toHaveAttribute('data-variant', 'glow')
    expect(svg).toHaveClass('stroke-purple-500/35')
  })
})
