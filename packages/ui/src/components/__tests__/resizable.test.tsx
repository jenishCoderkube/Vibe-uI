import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from '../resizable'

describe('Resizable', () => {
  it('renders panel group, panels, and handle with preset variants', () => {
    render(
      <ResizablePanelGroup orientation="horizontal" variant="glow">
        <ResizablePanel defaultSize={50}>Left Pane</ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={50}>Right Pane</ResizablePanel>
      </ResizablePanelGroup>,
    )

    expect(screen.getByText('Left Pane')).toBeInTheDocument()
    expect(screen.getByText('Right Pane')).toBeInTheDocument()
    const group = document.querySelector('[data-slot="resizable-panel-group"]')
    expect(group).toHaveAttribute('data-variant', 'glow')
    expect(
      document.querySelector('[data-slot="resizable-handle"]'),
    ).toBeInTheDocument()
  })
})
