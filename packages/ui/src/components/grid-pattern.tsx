'use client'

import * as React from 'react'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'

const gridPatternVariants = tv({
  base: 'pointer-events-none absolute inset-0 h-full w-full',
  variants: {
    variant: {
      default: 'fill-neutral-400/20 stroke-neutral-400/35 dark:stroke-neutral-700/45',
      glass: 'fill-sky-400/15 stroke-sky-400/30',
      glow: 'fill-purple-500/20 stroke-purple-500/35',
      retro: 'fill-amber-500/25 stroke-foreground/45',
      cyberpunk: 'fill-emerald-500/20 stroke-emerald-500/40',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export interface GridPatternProps
  extends
    React.SVGProps<SVGSVGElement>,
    VariantProps<typeof gridPatternVariants> {
  width?: number
  height?: number
  x?: number
  y?: number
  strokeDasharray?: string
  squares?: Array<[number, number]>
}

function GridPattern({
  width = 36,
  height = 36,
  x = -1,
  y = -1,
  strokeDasharray = '0',
  squares,
  variant = 'default',
  className,
  ...props
}: GridPatternProps) {
  const id = React.useId()

  return (
    <svg
      aria-hidden="true"
      data-slot="grid-pattern"
      data-variant={variant}
      className={cn(gridPatternVariants({ variant }), className)}
      {...props}
    >
      <defs>
        <pattern
          id={id}
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          x={x}
          y={y}
        >
          <path
            d={`M.5 ${height}V.5H${width}`}
            fill="none"
            strokeDasharray={strokeDasharray}
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" strokeWidth={0} fill={`url(#${id})`} />
      {squares && (
        <svg x={x} y={y} className="overflow-visible">
          {squares.map(([sqX, sqY], idx) => (
            <rect
              strokeWidth="0"
              key={`${sqX}-${sqY}-${idx}`}
              width={width - 1}
              height={height - 1}
              x={sqX * width + 1}
              y={sqY * height + 1}
            />
          ))}
        </svg>
      )}
    </svg>
  )
}
GridPattern.displayName = 'GridPattern'

export { GridPattern, gridPatternVariants }
