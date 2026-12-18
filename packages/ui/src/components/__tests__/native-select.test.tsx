import React from 'react'
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import {
  NativeSelect,
  NativeSelectOption,
  NativeSelectOptGroup,
} from '../native-select'

describe('NativeSelect Component', () => {
  it('renders options, optgroups, and handles value selection', () => {
    const onChange = vi.fn()
    render(
      <NativeSelect aria-label="Framework" defaultValue="next" onChange={onChange}>
        <NativeSelectOptGroup label="React">
          <NativeSelectOption value="next">Next.js</NativeSelectOption>
          <NativeSelectOption value="vite">Vite</NativeSelectOption>
        </NativeSelectOptGroup>
      </NativeSelect>,
    )

    const select = screen.getByLabelText('Framework') as HTMLSelectElement
    expect(select.value).toBe('next')
    fireEvent.change(select, { target: { value: 'vite' } })
    expect(onChange).toHaveBeenCalledTimes(1)
    expect(select.value).toBe('vite')
  })

  it('applies aesthetic variants, size, error state, and forwards ref', () => {
    const ref = React.createRef<HTMLSelectElement>()
    render(
      <NativeSelect ref={ref} variant="cyberpunk" size="sm" error>
        <NativeSelectOption value="a">Node A</NativeSelectOption>
      </NativeSelect>,
    )

    expect(ref.current).toBeInstanceOf(HTMLSelectElement)
    expect(ref.current).toHaveAttribute('data-variant', 'cyberpunk')
    expect(ref.current).toHaveAttribute('data-size', 'sm')
    expect(ref.current).toHaveAttribute('aria-invalid', 'true')
    expect(ref.current).toHaveClass('border-destructive')
  })
})
