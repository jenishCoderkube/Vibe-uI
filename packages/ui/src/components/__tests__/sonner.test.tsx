import React from 'react'
import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, act, fireEvent } from '@testing-library/react'
import { Toaster, toast } from '../sonner'

describe('Sonner Toaster', () => {
  beforeEach(() => {
    toast.dismiss()
  })

  it('displays and dismisses imperative toasts with preset variants', () => {
    render(<Toaster variant="glass" />)

    act(() => {
      toast.success('Preset saved', {
        description: 'Ready to run vibe-ui-kit init',
      })
    })

    expect(screen.getByText('Preset saved')).toBeInTheDocument()
    expect(
      screen.getByText('Ready to run vibe-ui-kit init'),
    ).toBeInTheDocument()
    expect(document.querySelector('[data-slot="toaster"]')).toHaveAttribute(
      'data-variant',
      'glass',
    )

    fireEvent.click(screen.getByRole('button', { name: 'Dismiss notification' }))
    expect(screen.queryByText('Preset saved')).not.toBeInTheDocument()
  })
})
