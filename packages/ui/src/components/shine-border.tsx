'use client'

import * as React from 'react'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'

const shineBorderVariants = tv({
  base: 'motion-safe:animate-shine-border pointer-events-none absolute inset-0 size-full rounded-[inherit] will-change-[background-position]',
  variants: {
    variant: {
      default: '',
      glass: 'opacity-90',
      glow: 'drop-shadow-[0_0_8px_rgba(168,85,247,0.4)]',
      retro: 'rounded-none',
      cyberpunk: 'rounded-none drop-shadow-[0_0_8px_rgba(16,185,129,0.45)]',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

const PRESET_SHINE_COLORS: Record<
  'default' | 'glass' | 'glow' | 'retro' | 'cyberpunk',
  string[]
> = {
  default: ['#A07CFE', '#FE8FB5', '#FFBE7B'],
  glass: ['#38bdf8', '#818cf8', '#e0f2fe'],
  glow: ['#a855f7', '#ec4899', '#8b5cf6'],
  retro: ['#f59e0b', '#ef4444', '#f59e0b'],
  cyberpunk: ['#10b981', '#22d3ee', '#34d399'],
}

export interface ShineBorderProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof shineBorderVariants> {
  borderWidth?: number
  duration?: number
  shineColor?: string | string[]
}

const ShineBorder = React.forwardRef<HTMLDivElement, ShineBorderProps>(
  (
    {
      borderWidth = 1.5,
      duration = 12,
      shineColor,
      variant = 'default',
      className,
      style,
      ...props
    },
    ref,
  ) => {
    const resolvedColor =
      shineColor ??
      PRESET_SHINE_COLORS[variant ?? 'default'] ??
      PRESET_SHINE_COLORS.default
    const colorStop = Array.isArray(resolvedColor)
      ? resolvedColor.join(', ')
      : resolvedColor

    return (
      <div
        ref={ref}
        aria-hidden="true"
        data-slot="shine-border"
        data-variant={variant}
        style={
          {
            '--border-width': `${borderWidth}px`,
            '--duration': `${duration}s`,
            backgroundImage: `radial-gradient(transparent, transparent, ${colorStop}, transparent, transparent)`,
            backgroundSize: '300% 300%',
            mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMask:
              'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
            padding: 'var(--border-width)',
            ...style,
          } as React.CSSProperties
        }
        className={cn(shineBorderVariants({ variant }), className)}
        {...props}
      />
    )
  },
)
ShineBorder.displayName = 'ShineBorder'

export { ShineBorder, shineBorderVariants }
