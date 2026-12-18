import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Tree, Folder, File, CollapseButton, type TreeViewElement } from '../file-tree'

const ELEMENTS: TreeViewElement[] = [
  {
    id: 'src',
    name: 'src',
    children: [
      { id: 'app.tsx', name: 'app.tsx' },
      { id: 'index.ts', name: 'index.ts' },
    ],
  },
]

describe('FileTree Component', () => {
  it('renders folders and files and toggles folder expansion', () => {
    const { container } = render(
      <Tree variant="cyberpunk" initialSelectedId="app.tsx" elements={ELEMENTS}>
        <Folder element="src" value="src">
          <File value="app.tsx">
            <span>app.tsx</span>
          </File>
        </Folder>
        <CollapseButton elements={ELEMENTS} />
      </Tree>,
    )

    const root = container.querySelector('[data-slot="file-tree"]')
    expect(root).toHaveAttribute('data-variant', 'cyberpunk')
    expect(root).toHaveClass('border-emerald-500/70')

    expect(screen.getByText('src')).toBeInTheDocument()
    const fileBtn = screen.getByRole('button', { name: 'app.tsx' })
    expect(fileBtn).toHaveAttribute('data-selected', 'true')

    fireEvent.click(screen.getByRole('button', { name: /collapse all/i }))
    expect(screen.getByRole('button', { name: /expand all/i })).toBeInTheDocument()
  })

  it('supports declarative elements prop without children', () => {
    render(<Tree elements={ELEMENTS} initialExpandedItems={['src']} />)
    expect(screen.getByText('src')).toBeInTheDocument()
    expect(screen.getByText('app.tsx')).toBeInTheDocument()
    expect(screen.getByText('index.ts')).toBeInTheDocument()
  })
})
