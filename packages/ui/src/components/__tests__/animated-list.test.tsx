import React from 'react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, act } from '@testing-library/react'
import { AnimatedList } from '../animated-list'

describe('AnimatedList Component', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('renders initial item and progressively reveals stacked items', () => {
    render(
      <AnimatedList delay={500}>
        <div key="1">First event</div>
        <div key="2">Second event</div>
        <div key="3">Third event</div>
      </AnimatedList>,
    )

    expect(screen.getByText('First event')).toBeInTheDocument()
    expect(screen.queryByText('Second event')).not.toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(500)
    })

    expect(screen.getByText('Second event')).toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(500)
    })

    expect(screen.getByText('Third event')).toBeInTheDocument()
  })

  it('sets data-slot="animated-list" on the container', () => {
    const { container } = render(
      <AnimatedList>
        <div key="a">Item A</div>
      </AnimatedList>,
    )
    expect(
      container.querySelector('[data-slot="animated-list"]'),
    ).toBeInTheDocument()
  })
})
