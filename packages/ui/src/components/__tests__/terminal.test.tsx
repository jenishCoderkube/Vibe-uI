import React from 'react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, act } from '@testing-library/react'
import { Terminal, TerminalLine, TerminalCommand } from '../terminal'

describe('Terminal Component', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('renders terminal chrome, title, lines, and command text', () => {
    const { container } = render(
      <Terminal title="bash" variant="cyberpunk">
        <TerminalCommand speed={10}>$ npx vibe-ui-kit init</TerminalCommand>
        <TerminalLine>Initialized workspace</TerminalLine>
      </Terminal>,
    )

    const terminal = container.querySelector('[data-slot="terminal"]')
    expect(terminal).toBeInTheDocument()
    expect(terminal).toHaveAttribute('data-variant', 'cyberpunk')
    expect(terminal).toHaveClass('border-emerald-500/75')
    expect(screen.getByText('bash')).toBeInTheDocument()
    expect(screen.getByText('Initialized workspace')).toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(screen.getByText('$ npx vibe-ui-kit init')).toBeInTheDocument()
  })

  it('forwards ref to the root terminal element', () => {
    const ref = React.createRef<HTMLDivElement>()
    render(
      <Terminal ref={ref} variant="retro">
        <TerminalLine>Ready</TerminalLine>
      </Terminal>,
    )
    expect(ref.current).toBeInstanceOf(HTMLDivElement)
    expect(ref.current).toHaveAttribute('data-variant', 'retro')
  })
})
