import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { ToggleGroup, ToggleGroupItem } from '../toggle-group'

describe('ToggleGroup', () => {
  it('supports single-selection mode and data-slot attributes', () => {
    render(
      <ToggleGroup type="single" defaultValue="left" variant="retro">
        <ToggleGroupItem value="left">Left</ToggleGroupItem>
        <ToggleGroupItem value="center">Center</ToggleGroupItem>
        <ToggleGroupItem value="right">Right</ToggleGroupItem>
      </ToggleGroup>,
    )

    const group = screen.getByRole('group')
    expect(group).toHaveAttribute('data-slot', 'toggle-group')
    expect(group).toHaveAttribute('data-variant', 'retro')

    const leftBtn = screen.getByRole('button', { name: 'Left' })
    const centerBtn = screen.getByRole('button', { name: 'Center' })
    expect(leftBtn).toHaveAttribute('data-state', 'on')
    expect(centerBtn).toHaveAttribute('data-state', 'off')

    fireEvent.click(centerBtn)
    expect(centerBtn).toHaveAttribute('data-state', 'on')
    expect(leftBtn).toHaveAttribute('data-state', 'off')
  })

  it('supports multiple-selection mode', () => {
    render(
      <ToggleGroup type="multiple" defaultValue={['bold']}>
        <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
        <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
      </ToggleGroup>,
    )
    const boldBtn = screen.getByRole('button', { name: 'Bold' })
    const italicBtn = screen.getByRole('button', { name: 'Italic' })
    fireEvent.click(italicBtn)
    expect(boldBtn).toHaveAttribute('aria-pressed', 'true')
    expect(italicBtn).toHaveAttribute('aria-pressed', 'true')
  })
})
