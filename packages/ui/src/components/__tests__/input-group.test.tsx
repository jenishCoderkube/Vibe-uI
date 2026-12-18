import React from 'react'
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupInput,
  InputGroupTextarea,
} from '../input-group'

describe('InputGroup Component', () => {
  it('renders grouped input with prefix text and action button', () => {
    const onSubmit = vi.fn()
    render(
      <InputGroup>
        <InputGroupAddon align="inline-start">
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput aria-label="Website" placeholder="example.com" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton onClick={onSubmit}>Go</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>,
    )

    expect(screen.getByText('https://')).toBeInTheDocument()
    const input = screen.getByPlaceholderText('example.com')
    expect(input).toBeInTheDocument()
    expect(input.className).not.toContain('dark:focus-visible:border-white')
    expect(input.className).not.toContain('dark:focus-visible:ring-1')
    expect(input).toHaveClass('focus-visible:ring-0', 'border-0')
    fireEvent.click(screen.getByRole('button', { name: 'Go' }))
    expect(onSubmit).toHaveBeenCalledTimes(1)
  })

  it('keeps InputGroupTextarea free of inner focus borders or rings', () => {
    render(
      <InputGroup>
        <InputGroupTextarea placeholder="Write prompt..." />
      </InputGroup>,
    )

    const textarea = screen.getByPlaceholderText('Write prompt...')
    expect(textarea.className).not.toContain('dark:focus-visible:border-white')
    expect(textarea.className).not.toContain('dark:focus-visible:ring-1')
    expect(textarea).toHaveClass('focus-visible:ring-0', 'border-0')
  })

  it('applies aesthetic variants and focuses input when clicking non-button addon', () => {
    const { container } = render(
      <InputGroup variant="cyberpunk">
        <InputGroupAddon>
          <InputGroupText>@</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput placeholder="handle" />
      </InputGroup>,
    )

    const group = container.querySelector('[data-slot="input-group"]')
    expect(group).toHaveAttribute('data-variant', 'cyberpunk')
    expect(group).toHaveClass('font-mono')

    const input = screen.getByPlaceholderText('handle')
    fireEvent.click(screen.getByText('@'))
    expect(document.activeElement).toBe(input)
  })
})
