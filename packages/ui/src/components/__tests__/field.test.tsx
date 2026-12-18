import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldSet,
  FieldLegend,
  FieldSeparator,
} from '../field'
import { Input } from '../input'

describe('Field Component', () => {
  it('renders FieldGroup, Field, FieldLabel, Input, and FieldDescription', () => {
    render(
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="email">Email Address</FieldLabel>
          <Input id="email" type="email" />
          <FieldDescription>We will never share your email.</FieldDescription>
        </Field>
      </FieldGroup>,
    )

    expect(screen.getByLabelText('Email Address')).toBeInTheDocument()
    expect(
      screen.getByText('We will never share your email.'),
    ).toBeInTheDocument()
  })

  it('deduplicates and displays FieldError messages', () => {
    render(
      <Field invalid>
        <FieldLabel htmlFor="username">Username</FieldLabel>
        <Input id="username" aria-invalid="true" />
        <FieldError
          errors={[
            { message: 'Too short' },
            { message: 'Too short' },
            { message: 'Must be alphanumeric' },
          ]}
        />
      </Field>,
    )

    const alert = screen.getByRole('alert')
    expect(alert).toBeInTheDocument()
    expect(screen.getAllByText('Too short')).toHaveLength(1)
    expect(screen.getByText('Must be alphanumeric')).toBeInTheDocument()
  })

  it('renders FieldSet with aesthetic variants and FieldSeparator', () => {
    const { container } = render(
      <FieldSet variant="retro">
        <FieldLegend>Profile</FieldLegend>
        <FieldSeparator>OR</FieldSeparator>
      </FieldSet>,
    )

    const fieldset = container.querySelector('[data-slot="field-set"]')
    expect(fieldset).toHaveAttribute('data-variant', 'retro')
    expect(fieldset).toHaveClass('rounded-none', 'group/field-set')
    expect(screen.getByText('OR')).toBeInTheDocument()
  })

  it('propagates cyberpunk text inheritance styling to FieldLegend and FieldLabel', () => {
    const { container } = render(
      <FieldSet variant="cyberpunk">
        <FieldLegend>NODE_SPEC</FieldLegend>
        <Field>
          <FieldLabel htmlFor="node-id">NODE_ID</FieldLabel>
          <Input id="node-id" />
        </Field>
      </FieldSet>,
    )

    expect(
      container.querySelector('[data-slot="field-legend"]'),
    ).toHaveClass('group-data-[variant=cyberpunk]/field-set:text-emerald-400')
    expect(
      container.querySelector('[data-slot="field-label"]'),
    ).toHaveClass('group-data-[variant=cyberpunk]/field-set:text-emerald-400')
  })
})
