import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Safari } from '../safari'

describe('Safari Component', () => {
  it('renders browser chrome, URL, custom viewport children, and unique mask IDs', () => {
    const { container } = render(
      <div>
        <Safari url="vibe-ui.dev" variant="glow">
          <div>App Content</div>
        </Safari>
        <Safari url="docs.vibe-ui.dev" mode="simple" variant="cyberpunk" />
      </div>,
    )

    expect(screen.getByText('vibe-ui.dev')).toBeInTheDocument()
    expect(screen.getByText('docs.vibe-ui.dev')).toBeInTheDocument()
    expect(screen.getByText('App Content')).toBeInTheDocument()

    const masks = container.querySelectorAll('mask')
    expect(masks).toHaveLength(2)
    expect(masks[0].id).not.toBe(masks[1].id)

    const frames = container.querySelectorAll('[data-slot="safari"]')
    expect(frames[0]).toHaveAttribute('data-variant', 'glow')
    expect(frames[1]).toHaveAttribute('data-mode', 'simple')
    expect(frames[1]).toHaveAttribute('data-variant', 'cyberpunk')
  })

  it('renders image preview when imageSrc is provided', () => {
    render(<Safari imageSrc="/preview.png" url="app.local" />)
    const img = screen.getByRole('img', { name: 'app.local' })
    expect(img).toHaveAttribute('src', '/preview.png')
  })
})
