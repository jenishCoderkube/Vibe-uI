import React from 'react'
import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import { Particles } from '../particles'

describe('Particles Component', () => {
  it('renders canvas container cleanly and applies variant attribute', () => {
    const ref = React.createRef<HTMLDivElement>()
    const { container } = render(
      <Particles ref={ref} variant="cyberpunk" quantity={40} />,
    )

    const wrapper = ref.current!
    expect(wrapper).toBeInTheDocument()
    expect(wrapper).toHaveAttribute('data-slot', 'particles')
    expect(wrapper).toHaveAttribute('data-variant', 'cyberpunk')
    expect(wrapper).toHaveAttribute('aria-hidden', 'true')
    expect(container.querySelector('canvas')).toBeInTheDocument()
  })
})
