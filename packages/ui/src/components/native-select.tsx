'use client'

import * as React from 'react'
import { ChevronDownIcon } from 'lucide-react'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'

const nativeSelectVariants = tv({
  base: 'w-full min-w-0 appearance-none px-3 pr-9 text-sm transition-all duration-200 outline-none selection:bg-primary selection:text-primary-foreground disabled:pointer-events-none disabled:cursor-not-allowed',
  variants: {
    variant: {
      default:
        'rounded-md border border-input bg-background shadow-xs focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 dark:bg-input/30 dark:hover:bg-input/50',
      glass:
        'rounded-md border border-white/25 dark:border-white/15 bg-white/10 dark:bg-black/25 backdrop-blur-md shadow-sm focus-visible:border-sky-400/60 focus-visible:ring-[3px] focus-visible:ring-sky-400/20',
      glow: 'rounded-md border border-primary/35 bg-primary/[0.03] shadow-[0_0_12px_rgba(168,85,247,0.12)] focus-visible:border-primary focus-visible:ring-[3px] focus-visible:ring-primary/25',
      retro:
        'rounded-none border-2 border-foreground bg-background text-foreground shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,1)] focus-visible:translate-x-[1px] focus-visible:translate-y-[1px] focus-visible:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] dark:focus-visible:shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]',
      cyberpunk:
        'rounded-none border border-emerald-500/75 bg-black text-emerald-400 font-mono shadow-[0_0_12px_rgba(16,185,129,0.2)] focus-visible:border-emerald-400 focus-visible:ring-[3px] focus-visible:ring-emerald-400/30',
    },
    size: {
      default: 'h-10 py-2',
      sm: 'h-8 py-1 text-xs',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'default',
  },
})

export interface NativeSelectProps
  extends
    Omit<React.ComponentPropsWithoutRef<'select'>, 'size'>,
    VariantProps<typeof nativeSelectVariants> {
  error?: boolean
}

const NativeSelect = React.forwardRef<HTMLSelectElement, NativeSelectProps>(
  ({ className, variant = 'default', size = 'default', error, ...props }, ref) => {
    const isInvalid = error || props['aria-invalid']

    return (
      <div
        className="group/native-select relative w-fit min-w-0 has-[select:disabled]:opacity-50"
        data-slot="native-select-wrapper"
        data-variant={variant}
      >
        <select
          ref={ref}
          data-slot="native-select"
          data-variant={variant}
          data-size={size}
          aria-invalid={error ? true : props['aria-invalid']}
          className={cn(
            nativeSelectVariants({ variant, size }),
            isInvalid &&
              'border-destructive focus-visible:border-destructive focus-visible:ring-destructive/25',
            className,
          )}
          {...props}
        />
        <ChevronDownIcon
          className={cn(
            'pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground opacity-70 select-none',
            variant === 'cyberpunk' && 'text-emerald-400 opacity-90',
            variant === 'retro' && 'text-foreground opacity-100',
          )}
          aria-hidden="true"
          data-slot="native-select-icon"
        />
      </div>
    )
  },
)
NativeSelect.displayName = 'NativeSelect'

const NativeSelectOption = React.forwardRef<
  HTMLOptionElement,
  React.ComponentPropsWithoutRef<'option'>
>(({ className, ...props }, ref) => (
  <option
    ref={ref}
    data-slot="native-select-option"
    className={cn('bg-[Canvas] text-[CanvasText]', className)}
    {...props}
  />
))
NativeSelectOption.displayName = 'NativeSelectOption'

const NativeSelectOptGroup = React.forwardRef<
  HTMLOptGroupElement,
  React.ComponentPropsWithoutRef<'optgroup'>
>(({ className, ...props }, ref) => (
  <optgroup
    ref={ref}
    data-slot="native-select-optgroup"
    className={cn('bg-[Canvas] text-[CanvasText]', className)}
    {...props}
  />
))
NativeSelectOptGroup.displayName = 'NativeSelectOptGroup'

export {
  NativeSelect,
  NativeSelectOption,
  NativeSelectOptGroup,
  nativeSelectVariants,
}
