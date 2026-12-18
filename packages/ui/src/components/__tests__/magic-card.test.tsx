import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MagicCard } from '../magic-card'

describe('MagicCard Component', () => {
  it('renders children and aesthetic variant attributes', () => {
    const { container } = render(
      <MagicCard variant="glow">
        <h3>Quantum Analytics</h3>
      </MagicCard>,
    )

    expect(screen.getByText('Quantum Analytics')).toBeInTheDocument()
    const card = container.querySelector('[data-slot="magic-card"]')
    expect(card).toHaveAttribute('data-variant', 'glow')
    expect(card).toHaveAttribute('data-mode', 'gradient')
  })

  it('supports orb mode, pointer events, and ref forwarding', () => {
    const ref = React.createRef<HTMLDivElement>()
    render(
      <MagicCard ref={ref} mode="orb" variant="cyberpunk">
        <span>Orb Content</span>
      </MagicCard>,
    )

    const card = ref.current!
    expect(card).toHaveAttribute('data-mode', 'orb')
    expect(card).toHaveAttribute('data-variant', 'cyberpunk')
    fireEvent.pointerEnter(card)
    fireEvent.pointerMove(card, { clientX: 50, clientY: 50 })
    fireEvent.pointerLeave(card)
    expect(screen.getByText('Orb Content')).toBeInTheDocument()
  })
})
