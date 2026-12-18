import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { AnimatedBeam } from '../animated-beam'
import { Dock, DockIcon } from '../dock'
import { AnimatedList } from '../animated-list'
import { OrbitingCircles } from '../orbiting-circles'
import { Terminal, TerminalLine, TerminalCommand } from '../terminal'
import { DotPattern } from '../dot-pattern'
import { GridPattern } from '../grid-pattern'

describe('Magic UI Parity Components', () => {
  it('renders AnimatedBeam SVG with variant slot', () => {
    function BeamHost() {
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
            variant="cyberpunk"
          />
        </div>
      )
    }
    render(<BeamHost />)
    const svg = document.querySelector('[data-slot="animated-beam"]')
    expect(svg).toHaveAttribute('data-variant', 'cyberpunk')
  })

  it('renders Dock and DockIcon items cleanly', () => {
    render(
      <Dock variant="glow">
        <DockIcon>Home</DockIcon>
        <DockIcon>Search</DockIcon>
      </Dock>,
    )
    expect(document.querySelector('[data-slot="dock"]')).toHaveAttribute(
      'data-variant',
      'glow',
    )
    expect(screen.getByText('Home')).toBeInTheDocument()
    expect(screen.getByText('Search')).toBeInTheDocument()
  })

  it('renders AnimatedList initial item', () => {
    render(
      <AnimatedList delay={500}>
        <div key="1">Notification 1</div>
        <div key="2">Notification 2</div>
      </AnimatedList>,
    )
    expect(document.querySelector('[data-slot="animated-list"]')).toBeInTheDocument()
    expect(screen.getByText('Notification 1')).toBeInTheDocument()
  })

  it('renders OrbitingCircles paths and orbiting nodes', () => {
    render(
      <div className="relative h-64 w-64">
        <OrbitingCircles radius={80}>
          <span>Node A</span>
          <span>Node B</span>
        </OrbitingCircles>
      </div>,
    )
    expect(
      document.querySelectorAll('[data-slot="orbiting-circle"]').length,
    ).toBe(2)
    expect(
      document.querySelector('[data-slot="orbiting-circles-path"]'),
    ).toBeInTheDocument()
  })

  it('renders Terminal with title, lines, and command', () => {
    render(
      <Terminal variant="retro" title="vibe-cli">
        <TerminalCommand>$ npx vibe-ui-kit init</TerminalCommand>
        <TerminalLine delay={100}>✓ Ready</TerminalLine>
      </Terminal>,
    )
    expect(document.querySelector('[data-slot="terminal"]')).toHaveAttribute(
      'data-variant',
      'retro',
    )
    expect(screen.getByText('vibe-cli')).toBeInTheDocument()
    expect(screen.getByText('✓ Ready')).toBeInTheDocument()
  })

  it('renders DotPattern and GridPattern SVGs', () => {
    render(
      <div>
        <DotPattern variant="glass" glow />
        <GridPattern variant="cyberpunk" squares={[[1, 2]]} />
      </div>,
    )
    expect(document.querySelector('[data-slot="dot-pattern"]')).toHaveAttribute(
      'data-variant',
      'glass',
    )
    expect(document.querySelector('[data-slot="grid-pattern"]')).toHaveAttribute(
      'data-variant',
      'cyberpunk',
    )
  })
})
