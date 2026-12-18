'use client'

import * as React from 'react'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'

const meteorsVariants = tv({
  base: 'animate-meteor pointer-events-none absolute size-0.5 rotate-[var(--angle)] rounded-full motion-reduce:hidden',
  variants: {
    variant: {
      default: 'bg-zinc-500 shadow-[0_0_0_1px_#ffffff10]',
      glass: 'bg-sky-300 shadow-[0_0_8px_rgba(56,189,248,0.65)]',
      glow: 'bg-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.85)]',
      retro: 'rounded-none bg-amber-500 shadow-[0_0_0_1px_rgba(245,158,11,0.5)]',
      cyberpunk: 'bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.85)]',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

const TAIL_CLASSES: Record<
  'default' | 'glass' | 'glow' | 'retro' | 'cyberpunk',
  string
> = {
  default: 'from-zinc-500',
  glass: 'from-sky-400',
  glow: 'from-purple-500',
  retro: 'from-amber-500',
  cyberpunk: 'from-emerald-400',
}

export interface MeteorsProps extends VariantProps<typeof meteorsVariants> {
  number?: number
  minDelay?: number
  maxDelay?: number
  minDuration?: number
  maxDuration?: number
  angle?: number
  className?: string
}

function Meteors({
  number = 20,
  minDelay = 0.2,
  maxDelay = 1.2,
  minDuration = 2,
  maxDuration = 8,
  angle = 215,
  variant = 'default',
  className,
}: MeteorsProps) {
  const [meteorStyles, setMeteorStyles] = React.useState<
    Array<React.CSSProperties>
  >([])

  React.useEffect(() => {
    const styles = Array.from({ length: number }).map((_, idx) => ({
      '--angle': `${-angle}deg`,
      top: '-5%',
      left: `${((idx * 17 + 7) % 100)}%`,
      animationDelay: `${(minDelay + (Math.random() * (maxDelay - minDelay))).toFixed(2)}s`,
      animationDuration: `${Math.floor(minDuration + Math.random() * (maxDuration - minDuration))}s`,
    }))
    setMeteorStyles(styles)
  }, [number, minDelay, maxDelay, minDuration, maxDuration, angle])

  const tailClass = TAIL_CLASSES[variant ?? 'default'] ?? TAIL_CLASSES.default

  return (
    <div
      aria-hidden="true"
      data-slot="meteors"
      data-variant={variant}
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {meteorStyles.map((style, idx) => (
        <span
          key={idx}
          style={style}
          className={cn(meteorsVariants({ variant }), className)}
        >
          <span
            className={cn(
              'pointer-events-none absolute top-1/2 -z-10 h-px w-[50px] -translate-y-1/2 bg-gradient-to-r to-transparent',
              tailClass,
            )}
          />
        </span>
      ))}
    </div>
  )
}
Meteors.displayName = 'Meteors'

export { Meteors, meteorsVariants }
