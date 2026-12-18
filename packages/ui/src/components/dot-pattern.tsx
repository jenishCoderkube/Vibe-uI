'use client'

import * as React from 'react'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'

const dotPatternVariants = tv({
  base: 'pointer-events-none absolute inset-0 h-full w-full',
  variants: {
    variant: {
      default: 'fill-neutral-400/60 dark:fill-neutral-600/60',
      glass: 'fill-sky-400/50 dark:fill-sky-300/35',
      glow: 'fill-purple-500/55 dark:fill-purple-400/45',
      retro: 'fill-foreground/75',
      cyberpunk: 'fill-emerald-500/55',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export interface DotPatternProps
  extends
    React.SVGProps<SVGSVGElement>,
    VariantProps<typeof dotPatternVariants> {
  width?: number
  height?: number
  cx?: number
  cy?: number
  cr?: number
  glow?: boolean
}

function DotPattern({
  width = 18,
  height = 18,
  cx = 1,
  cy = 1,
  cr = 1.25,
  variant = 'default',
  glow = false,
  className,
  ...props
}: DotPatternProps) {
  const id = React.useId()

  return (
    <svg
      aria-hidden="true"
      data-slot="dot-pattern"
      data-variant={variant}
      className={cn(dotPatternVariants({ variant }), className)}
      {...props}
    >
      <defs>
        <pattern
          id={id}
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          patternContentUnits="userSpaceOnUse"
        >
          <circle
            cx={cx}
            cy={cy}
            r={cr}
            className={cn(
              glow && 'animate-pulse motion-reduce:animate-none',
            )}
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" strokeWidth={0} fill={`url(#${id})`} />
    </svg>
  )
}
DotPattern.displayName = 'DotPattern'

export { DotPattern, dotPatternVariants }
