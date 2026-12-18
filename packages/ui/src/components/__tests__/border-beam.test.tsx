import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BorderBeam } from '../border-beam'

describe('BorderBeam Component', () => {
  it('renders with default props and data-slot', () => {
    const { container } = render(<BorderBeam />)
    const beam = container.querySelector('[data-slot="border-beam"]') as HTMLElement

    expect(beam).toBeInTheDocument()
    expect(beam.style.getPropertyValue('--size')).toBe('200')
    expect(beam.style.getPropertyValue('--duration')).toBe('15s')
    expect(beam.style.getPropertyValue('--border-width')).toBe('1.5')
    expect(beam.style.getPropertyValue('--delay')).toBe('-0s')
    expect(beam.style.getPropertyValue('--direction')).toBe('normal')
    expect(beam.style.getPropertyValue('--anchor')).toBe('90%')
  })

  it('applies custom configuration props and styles', () => {
    const { container } = render(
      <BorderBeam
        size={350}
        duration={8}
        delay={2}
        borderWidth={3}
        anchor={50}
        colorFrom="#ff0055"
        colorTo="#00ffcc"
        reverse
        initialOffset={25}
      />,
    )
    const beam = container.querySelector('[data-slot="border-beam"]') as HTMLElement

    expect(beam).toBeInTheDocument()
    expect(beam.style.getPropertyValue('--size')).toBe('350')
    expect(beam.style.getPropertyValue('--duration')).toBe('8s')
    expect(beam.style.getPropertyValue('--delay')).toBe('-2s')
    expect(beam.style.getPropertyValue('--border-width')).toBe('3')
    expect(beam.style.getPropertyValue('--anchor')).toBe('50%')
    expect(beam.style.getPropertyValue('--color-from')).toBe('#ff0055')
    expect(beam.style.getPropertyValue('--color-to')).toBe('#00ffcc')
    expect(beam.style.getPropertyValue('--direction')).toBe('reverse')
    expect(beam.style.getPropertyValue('--initial-offset')).toBe('25%')
  })

  it('renders designated preset variants', () => {
    const { container, rerender } = render(<BorderBeam variant="glow" />)
    let beam = container.querySelector('[data-slot="border-beam"]') as HTMLElement
    expect(beam.className).toContain('[--color-from:#a855f7]')

    rerender(<BorderBeam variant="cyberpunk" />)
    beam = container.querySelector('[data-slot="border-beam"]') as HTMLElement
    expect(beam.className).toContain('[--color-from:#10b981]')

    rerender(<BorderBeam variant="rainbow" />)
    beam = container.querySelector('[data-slot="border-beam"]') as HTMLElement
    expect(beam.className).toContain('after:![background:linear-gradient')
  })

  it('supports asChild slot rendering', () => {
    render(
      <BorderBeam asChild>
        <span data-testid="custom-beam-span">Inner Beam</span>
      </BorderBeam>,
    )
    const element = screen.getByTestId('custom-beam-span')
    expect(element).toBeInTheDocument()
    expect(element.tagName).toBe('SPAN')
    expect(element).toHaveAttribute('data-slot', 'border-beam')
    expect(screen.getByText('Inner Beam')).toBeInTheDocument()
  })

  it('forwards ref correctly to the element', () => {
    const ref = React.createRef<HTMLDivElement>()
    render(<BorderBeam ref={ref} />)
    expect(ref.current).toBeInstanceOf(HTMLDivElement)
    expect(ref.current).toHaveAttribute('data-slot', 'border-beam')
  })

  it('merges custom className and style seamlessly', () => {
    const { container } = render(
      <BorderBeam
        className="custom-beam-class"
        style={{ zIndex: 50, opacity: 0.8 }}
      />,
    )
    const beam = container.querySelector('[data-slot="border-beam"]') as HTMLElement
    expect(beam.className).toContain('custom-beam-class')
    expect(beam.style.zIndex).toBe('50')
    expect(beam.style.opacity).toBe('0.8')
  })
})
