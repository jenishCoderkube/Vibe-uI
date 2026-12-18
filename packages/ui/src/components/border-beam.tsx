'use client'

import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'

const borderBeamVariants = tv({
  base: 'pointer-events-none absolute inset-0 rounded-[inherit] [border:calc(var(--border-width,1.5)*1px)_solid_transparent]',
  variants: {
    variant: {
      default: '[--color-from:#ffaa40] [--color-to:#9c40ff]',
      glow: '[--color-from:#a855f7] [--color-to:#ec4899]',
      cyberpunk: '[--color-from:#10b981] [--color-to:#06b6d4]',
      rainbow:
        '[--color-from:#3b82f6] [--color-to:#ec4899] after:![background:linear-gradient(to_left,#3b82f6,#8b5cf6,#ec4899,#f59e0b,transparent)]',
      retro:
        '[--color-from:#000000] [--color-to:#ffffff] dark:[--color-from:#ffffff] dark:[--color-to:#71717a]',
      electric: '[--color-from:#3b82f6] [--color-to:#06b6d4]',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export interface BorderBeamProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof borderBeamVariants> {
  asChild?: boolean
  size?: number
  duration?: number
  delay?: number
  borderWidth?: number
  anchor?: number
  colorFrom?: string
  colorTo?: string
  reverse?: boolean
  initialOffset?: number
}

const BorderBeam = React.forwardRef<HTMLDivElement, BorderBeamProps>(
  (
    {
      className,
      variant,
      asChild = false,
      size = 200,
      duration = 15,
      delay = 0,
      borderWidth = 1.5,
      anchor = 90,
      colorFrom,
      colorTo,
      reverse = false,
      initialOffset = 0,
      style,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : 'div'

    return (
      <Comp
        ref={ref}
        data-slot="border-beam"
        style={
          {
            '--size': size,
            '--duration': `${duration}s`,
            '--anchor': `${anchor}%`,
            '--border-width': borderWidth,
            '--delay': `-${delay}s`,
            '--direction': reverse ? 'reverse' : 'normal',
            '--initial-offset': `${initialOffset}%`,
            ...(colorFrom && { ['--color-from']: colorFrom }),
            ...(colorTo && { ['--color-to']: colorTo }),
            ...style,
          } as React.CSSProperties
        }
        className={cn(
          borderBeamVariants({ variant }),
          '![mask-clip:padding-box,border-box] ![mask-composite:intersect] [mask:linear-gradient(transparent,transparent),linear-gradient(white,white)]',
          'after:absolute after:aspect-square after:w-[calc(var(--size)*1px)] after:animate-[border-beam_var(--duration)_infinite_linear_var(--direction)] motion-reduce:after:animate-none after:[animation-delay:var(--delay)] after:[background:linear-gradient(to_left,var(--color-from),var(--color-to),transparent)] after:[offset-anchor:var(--anchor)_50%] after:[offset-path:rect(0_auto_auto_0_round_calc(var(--size)*1px))]',
          className,
        )}
        {...props}
      />
    )
  },
)
BorderBeam.displayName = 'BorderBeam'

export { BorderBeam, borderBeamVariants }
