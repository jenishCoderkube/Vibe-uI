import React from 'react'
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { ShimmerButton } from '../shimmer-button'

describe('ShimmerButton Component', () => {
  it('renders button text, click handler, and aesthetic variants', () => {
    const onClick = vi.fn()
    render(
      <ShimmerButton variant="cyberpunk" onClick={onClick}>
        Launch Console
      </ShimmerButton>,
    )

    const button = screen.getByRole('button', { name: 'Launch Console' })
    expect(button).toHaveAttribute('data-slot', 'shimmer-button')
    expect(button).toHaveAttribute('data-variant', 'cyberpunk')
    expect(button).toHaveClass('border-emerald-500/80')

    fireEvent.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('forwards ref and supports disabled state', () => {
    const ref = React.createRef<HTMLButtonElement>()
    render(
      <ShimmerButton ref={ref} variant="retro" disabled>
        Disabled
      </ShimmerButton>,
    )

    expect(ref.current).toBeInstanceOf(HTMLButtonElement)
    expect(ref.current).toBeDisabled()
    expect(ref.current).toHaveAttribute('data-variant', 'retro')
  })
})
