'use client'

import * as React from 'react'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'
import { Label } from './label'
import { Separator } from './separator'

const fieldSetVariants = tv({
  base: 'group/field-set flex flex-col gap-6 has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3',
  variants: {
    variant: {
      default: '',
      glass:
        'rounded-xl border border-border/70 bg-card/60 backdrop-blur-md p-5 shadow-sm',
      glow: 'rounded-xl border border-primary/30 bg-card/80 p-5 shadow-[0_0_20px_rgba(168,85,247,0.12)]',
      retro:
        'rounded-none border-2 border-foreground bg-background p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]',
      cyberpunk:
        'rounded-none border border-emerald-500/60 bg-black/90 p-5 font-mono text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.15)]',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export interface FieldSetProps
  extends
    React.FieldsetHTMLAttributes<HTMLFieldSetElement>,
    VariantProps<typeof fieldSetVariants> {}

const FieldSet = React.forwardRef<HTMLFieldSetElement, FieldSetProps>(
  ({ className, variant = 'default', ...props }, ref) => (
    <fieldset
      ref={ref}
      data-slot="field-set"
      data-variant={variant}
      className={cn(fieldSetVariants({ variant }), className)}
      {...props}
    />
  ),
)
FieldSet.displayName = 'FieldSet'

export interface FieldLegendProps extends React.HTMLAttributes<HTMLLegendElement> {
  variant?: 'legend' | 'label'
}

const FieldLegend = React.forwardRef<HTMLLegendElement, FieldLegendProps>(
  ({ className, variant = 'legend', ...props }, ref) => (
    <legend
      ref={ref}
      data-slot="field-legend"
      data-variant={variant}
      className={cn(
        'mb-3 font-medium text-foreground group-data-[variant=cyberpunk]/field-set:text-emerald-400 data-[variant=legend]:text-base data-[variant=label]:text-sm',
        className,
      )}
      {...props}
    />
  ),
)
FieldLegend.displayName = 'FieldLegend'

export interface FieldGroupProps extends React.HTMLAttributes<HTMLDivElement> {}

const FieldGroup = React.forwardRef<HTMLDivElement, FieldGroupProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      data-slot="field-group"
      className={cn(
        'group/field-group @container/field-group flex w-full flex-col gap-6 data-[slot=checkbox-group]:gap-3 [&>[data-slot=field-group]]:gap-4',
        className,
      )}
      {...props}
    />
  ),
)
FieldGroup.displayName = 'FieldGroup'

const fieldVariants = tv({
  base: 'group/field flex w-full gap-2.5 data-[invalid=true]:text-destructive',
  variants: {
    orientation: {
      vertical: 'flex-col [&>*]:w-full [&>.sr-only]:w-auto',
      horizontal:
        'flex-row items-center [&>[data-slot=field-label]]:flex-auto has-[>[data-slot=field-content]]:items-start has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px',
      responsive:
        'flex-col @md/field-group:flex-row @md/field-group:items-center [&>*]:w-full @md/field-group:[&>*]:w-auto [&>.sr-only]:w-auto @md/field-group:[&>[data-slot=field-label]]:flex-auto @md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px',
    },
  },
  defaultVariants: {
    orientation: 'vertical',
  },
})

export interface FieldProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof fieldVariants> {
  invalid?: boolean
}

const Field = React.forwardRef<HTMLDivElement, FieldProps>(
  ({ className, orientation = 'vertical', invalid, ...props }, ref) => (
    <div
      ref={ref}
      role="group"
      data-slot="field"
      data-orientation={orientation}
      data-invalid={invalid ? 'true' : undefined}
      className={cn(fieldVariants({ orientation }), className)}
      {...props}
    />
  ),
)
Field.displayName = 'Field'

const FieldContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="field-content"
    className={cn(
      'group/field-content flex flex-1 flex-col gap-1.5 leading-snug',
      className,
    )}
    {...props}
  />
))
FieldContent.displayName = 'FieldContent'

const FieldLabel = React.forwardRef<
  React.ElementRef<typeof Label>,
  React.ComponentPropsWithoutRef<typeof Label>
>(({ className, ...props }, ref) => (
  <Label
    ref={ref}
    data-slot="field-label"
    className={cn(
      'group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-50 group-data-[variant=cyberpunk]/field-set:text-emerald-400',
      'has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:rounded-md has-[>[data-slot=field]]:border [&>*]:data-[slot=field]:p-4',
      'has-data-[state=checked]:border-primary has-data-[state=checked]:bg-primary/5 dark:has-data-[state=checked]:bg-primary/10',
      className,
    )}
    {...props}
  />
))
FieldLabel.displayName = 'FieldLabel'

const FieldTitle = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="field-title"
    className={cn(
      'flex w-fit items-center gap-2 text-sm leading-snug font-medium group-data-[disabled=true]/field:opacity-50',
      className,
    )}
    {...props}
  />
))
FieldTitle.displayName = 'FieldTitle'

const FieldDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    data-slot="field-description"
    className={cn(
      'text-xs sm:text-sm leading-normal font-normal text-muted-foreground group-has-[[data-orientation=horizontal]]/field:text-balance',
      'last:mt-0 nth-last-2:-mt-1 [[data-variant=legend]+&]:-mt-1.5',
      '[&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary',
      className,
    )}
    {...props}
  />
))
FieldDescription.displayName = 'FieldDescription'

export interface FieldSeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode
}

const FieldSeparator = React.forwardRef<HTMLDivElement, FieldSeparatorProps>(
  ({ children, className, ...props }, ref) => (
    <div
      ref={ref}
      data-slot="field-separator"
      data-content={!!children}
      className={cn('relative -my-1 h-5 text-xs sm:text-sm', className)}
      {...props}
    >
      <Separator className="absolute inset-0 top-1/2" />
      {children && (
        <span
          className="relative mx-auto block w-fit bg-background px-2 text-muted-foreground"
          data-slot="field-separator-content"
        >
          {children}
        </span>
      )}
    </div>
  ),
)
FieldSeparator.displayName = 'FieldSeparator'

export interface FieldErrorProps extends React.HTMLAttributes<HTMLDivElement> {
  errors?: Array<{ message?: string } | undefined>
}

const FieldError = React.forwardRef<HTMLDivElement, FieldErrorProps>(
  ({ className, children, errors, ...props }, ref) => {
    const content = React.useMemo(() => {
      if (children) {
        return children
      }

      if (!errors?.length) {
        return null
      }

      const uniqueErrors = [
        ...new Map(errors.map((error) => [error?.message, error])).values(),
      ]

      if (uniqueErrors.length === 1) {
        return uniqueErrors[0]?.message
      }

      return (
        <ul className="ml-4 flex list-disc flex-col gap-1">
          {uniqueErrors.map(
            (error, index) =>
              error?.message && <li key={index}>{error.message}</li>,
          )}
        </ul>
      )
    }, [children, errors])

    if (!content) {
      return null
    }

    return (
      <div
        ref={ref}
        role="alert"
        data-slot="field-error"
        className={cn('text-xs sm:text-sm font-medium text-destructive', className)}
        {...props}
      >
        {content}
      </div>
    )
  },
)
FieldError.displayName = 'FieldError'

export {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldContent,
  FieldTitle,
  fieldVariants,
  fieldSetVariants,
}
