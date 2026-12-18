import React from 'react'
import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import { AnimatedBeam } from '../animated-beam'

function BeamHarness({
  variant = 'default',
  reverse = false,
}: {
  variant?: 'default' | 'glass' | 'glow' | 'retro' | 'cyberpunk'
  reverse?: boolean
}) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const fromRef = React.useRef<HTMLDivElement>(null)
  const toRef = React.useRef<HTMLDivElement>(null)

  return (
    <div ref={containerRef}>
      <div ref={fromRef}>Source</div>
      <div ref={toRef}>Target</div>
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={fromRef}
        toRef={toRef}
        variant={variant}
        reverse={reverse}
      />
    </div>
  )
}

describe('AnimatedBeam Component', () => {
  it('renders SVG beam with default attributes and gradient stops', () => {
    const { container } = render(<BeamHarness />)
    const svg = container.querySelector('[data-slot="animated-beam"]')
    expect(svg).toBeInTheDocument()
    expect(svg).toHaveAttribute('data-variant', 'default')
    expect(container.querySelectorAll('linearGradient')).toHaveLength(1)
  })

  it('supports aesthetic preset variants and reverse mode', () => {
    const { container } = render(<BeamHarness variant="cyberpunk" reverse />)
    const svg = container.querySelector('[data-slot="animated-beam"]')
    expect(svg).toHaveAttribute('data-variant', 'cyberpunk')
  })
})
