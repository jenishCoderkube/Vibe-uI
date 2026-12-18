import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { OrbitingCircles } from '../orbiting-circles'

describe('OrbitingCircles Component', () => {
  it('renders orbit track SVG and distributes children around the circle', () => {
    const { container } = render(
      <OrbitingCircles radius={100} iconSize={40} reverse>
        <span>Node A</span>
        <span>Node B</span>
      </OrbitingCircles>,
    )

    expect(screen.getByText('Node A')).toBeInTheDocument()
    expect(screen.getByText('Node B')).toBeInTheDocument()

    const track = container.querySelector('[data-slot="orbiting-circles-path"]')
    expect(track).toBeInTheDocument()
    expect(track?.querySelector('circle')).toHaveAttribute('r', '100')

    const items = container.querySelectorAll('[data-slot="orbiting-circle"]')
    expect(items).toHaveLength(2)
    expect(items[0]).toHaveClass('animate-orbit')
    expect(items[0]).toHaveClass('[animation-direction:reverse]')
  })

  it('omits track SVG when path is false', () => {
    const { container } = render(
      <OrbitingCircles path={false}>
        <span>Single Node</span>
      </OrbitingCircles>,
    )
    expect(
      container.querySelector('[data-slot="orbiting-circles-path"]'),
    ).not.toBeInTheDocument()
  })
})
