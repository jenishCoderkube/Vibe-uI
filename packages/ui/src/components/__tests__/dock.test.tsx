import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Dock, DockIcon } from '../dock'

describe('Dock Component', () => {
  it('renders dock container and cloned DockIcon items', () => {
    const { container } = render(
      <Dock variant="glow" direction="bottom">
        <DockIcon aria-label="Home">H</DockIcon>
        <DockIcon aria-label="Search">S</DockIcon>
      </Dock>,
    )

    const dock = container.querySelector('[data-slot="dock"]')
    expect(dock).toBeInTheDocument()
    expect(dock).toHaveAttribute('data-variant', 'glow')
    expect(dock).toHaveClass('items-end')
    expect(screen.getByText('H')).toBeInTheDocument()
    expect(screen.getByText('S')).toBeInTheDocument()
  })

  it('handles mouse move/leave and aesthetic variants cleanly', () => {
    const ref = React.createRef<HTMLDivElement>()
    const { container } = render(
      <Dock ref={ref} variant="cyberpunk">
        <DockIcon>CLI</DockIcon>
      </Dock>,
    )

    const dock = ref.current!
    expect(dock).toHaveAttribute('data-variant', 'cyberpunk')
    expect(dock).toHaveClass('border-emerald-500/65')

    fireEvent.mouseMove(dock, { pageX: 120 })
    fireEvent.mouseLeave(dock)
    expect(
      container.querySelector('[data-slot="dock-icon"]'),
    ).toHaveAttribute('data-variant', 'cyberpunk')
  })
})
