import React from 'react'
import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import { Meteors } from '../meteors'

describe('Meteors Component', () => {
  it('renders specified count of meteor streaks and variant styling', () => {
    const { container } = render(<Meteors number={12} variant="glow" />)
    const wrapper = container.querySelector('[data-slot="meteors"]')
    expect(wrapper).toBeInTheDocument()
    expect(wrapper).toHaveAttribute('data-variant', 'glow')
    expect(wrapper).toHaveAttribute('aria-hidden', 'true')
    expect(wrapper?.children).toHaveLength(12)
  })
})
