import React from 'react'
import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import { ShineBorder } from '../shine-border'

describe('ShineBorder Component', () => {
  it('renders decorative border overlay with custom colors and duration', () => {
    const { container } = render(
      <ShineBorder
        variant="glow"
        borderWidth={2}
        duration={8}
        shineColor={['#a855f7', '#ec4899']}
      />,
    )

    const el = container.querySelector('[data-slot="shine-border"]') as HTMLElement
    expect(el).toBeInTheDocument()
    expect(el).toHaveAttribute('aria-hidden', 'true')
    expect(el).toHaveAttribute('data-variant', 'glow')
    expect(el).toHaveClass('motion-safe:animate-shine-border')
    expect(el.style.getPropertyValue('--border-width')).toBe('2px')
    expect(el.style.getPropertyValue('--duration')).toBe('8s')
  })

  it('forwards ref to the border element', () => {
    const ref = React.createRef<HTMLDivElement>()
    render(<ShineBorder ref={ref} variant="retro" />)
    expect(ref.current).toBeInstanceOf(HTMLDivElement)
    expect(ref.current).toHaveAttribute('data-variant', 'retro')
  })
})
