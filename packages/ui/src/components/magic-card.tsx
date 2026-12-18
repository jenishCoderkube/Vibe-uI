'use client'

import * as React from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'motion/react'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'

const magicCardVariants = tv({
  base: 'group relative isolate overflow-hidden rounded-xl border border-transparent transition-all',
  variants: {
    variant: {
      default: 'shadow-xs',
      glass: 'backdrop-blur-md shadow-sm',
      glow: 'shadow-[0_0_24px_rgba(168,85,247,0.16)]',
      retro:
        'rounded-none border-2 border-foreground shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]',
      cyberpunk:
        'rounded-none font-mono shadow-[0_0_18px_rgba(16,185,129,0.2)]',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

const PRESET_GRADIENTS: Record<
  'default' | 'glass' | 'glow' | 'retro' | 'cyberpunk',
  { from: string; to: string; surface: string; innerClass: string }
> = {
  default: {
    from: '#9E7AFF',
    to: '#FE8BBB',
    surface: 'rgba(120, 119, 198, 0.14)',
    innerClass: 'bg-card',
  },
  glass: {
    from: '#38bdf8',
    to: '#818cf8',
    surface: 'rgba(56, 189, 248, 0.16)',
    innerClass: 'bg-card/85 backdrop-blur-md',
  },
  glow: {
    from: '#a855f7',
    to: '#ec4899',
    surface: 'rgba(168, 85, 247, 0.2)',
    innerClass: 'bg-card',
  },
  retro: {
    from: '#f59e0b',
    to: '#ef4444',
    surface: 'rgba(245, 158, 11, 0.18)',
    innerClass: 'bg-background',
  },
  cyberpunk: {
    from: '#10b981',
    to: '#22d3ee',
    surface: 'rgba(16, 185, 129, 0.22)',
    innerClass: 'bg-black text-emerald-400',
  },
}

export interface MagicCardProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof magicCardVariants> {
  mode?: 'gradient' | 'orb'
  gradientSize?: number
  gradientColor?: string
  gradientOpacity?: number
  gradientFrom?: string
  gradientTo?: string
  glowFrom?: string
  glowTo?: string
  glowAngle?: number
  glowSize?: number
  glowBlur?: number
  glowOpacity?: number
}

const MagicCard = React.forwardRef<HTMLDivElement, MagicCardProps>(
  (
    {
      children,
      className,
      variant = 'default',
      mode = 'gradient',
      gradientSize = 220,
      gradientColor,
      gradientOpacity = 0.85,
      gradientFrom,
      gradientTo,
      glowFrom,
      glowTo,
      glowAngle = 90,
      glowSize = 360,
      glowBlur = 55,
      glowOpacity = 0.85,
      onPointerMove,
      onPointerLeave,
      onPointerEnter,
      style,
      ...props
    },
    ref,
  ) => {
    const preset =
      PRESET_GRADIENTS[variant ?? 'default'] ?? PRESET_GRADIENTS.default
    const effectiveFrom = gradientFrom ?? preset.from
    const effectiveTo = gradientTo ?? preset.to
    const effectiveSurface = gradientColor ?? preset.surface
    const effectiveGlowFrom = glowFrom ?? preset.from
    const effectiveGlowTo = glowTo ?? preset.to

    const mouseX = useMotionValue(-gradientSize)
    const mouseY = useMotionValue(-gradientSize)
    const orbX = useSpring(mouseX, { stiffness: 250, damping: 30, mass: 0.6 })
    const orbY = useSpring(mouseY, { stiffness: 250, damping: 30, mass: 0.6 })
    const orbVisible = useSpring(0, { stiffness: 300, damping: 35 })

    const reset = React.useCallback(
      (reason: 'enter' | 'leave' = 'leave') => {
        if (mode === 'orb') {
          orbVisible.set(reason === 'enter' ? glowOpacity : 0)
          return
        }
        mouseX.set(-gradientSize)
        mouseY.set(-gradientSize)
      },
      [mode, glowOpacity, gradientSize, mouseX, mouseY, orbVisible],
    )

    React.useEffect(() => {
      reset('leave')
    }, [reset])

    const borderBackground = useMotionTemplate`
      linear-gradient(var(--card) 0 0) padding-box,
      radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px,
        ${effectiveFrom},
        ${effectiveTo},
        var(--border) 100%
      ) border-box
    `

    const overlayBackground = useMotionTemplate`
      radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px,
        ${effectiveSurface},
        transparent 100%
      )
    `

    return (
      <motion.div
        ref={ref}
        data-slot="magic-card"
        data-variant={variant}
        data-mode={mode}
        className={cn(magicCardVariants({ variant }), className)}
        onPointerMove={(e: React.PointerEvent<HTMLDivElement>) => {
          const rect = e.currentTarget.getBoundingClientRect()
          mouseX.set(e.clientX - rect.left)
          mouseY.set(e.clientY - rect.top)
          onPointerMove?.(e)
        }}
        onPointerLeave={(e: React.PointerEvent<HTMLDivElement>) => {
          reset('leave')
          onPointerLeave?.(e)
        }}
        onPointerEnter={(e: React.PointerEvent<HTMLDivElement>) => {
          reset('enter')
          onPointerEnter?.(e)
        }}
        style={{
          background: borderBackground as unknown as string,
          ...style,
        }}
        {...(props as any)}
      >
        <div
          className={cn(
            'absolute inset-px z-10 rounded-[inherit]',
            preset.innerClass,
          )}
        />

        {mode === 'gradient' && (
          <motion.div
            suppressHydrationWarning
            aria-hidden="true"
            className="pointer-events-none absolute inset-px z-20 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: overlayBackground as unknown as string,
              opacity: gradientOpacity,
            }}
          />
        )}

        {mode === 'orb' && (
          <motion.div
            suppressHydrationWarning
            aria-hidden="true"
            className="pointer-events-none absolute z-20 mix-blend-multiply dark:mix-blend-screen"
            style={{
              width: glowSize,
              height: glowSize,
              x: orbX,
              y: orbY,
              translateX: '-50%',
              translateY: '-50%',
              borderRadius: 9999,
              filter: `blur(${glowBlur}px)`,
              opacity: orbVisible,
              background: `linear-gradient(${glowAngle}deg, ${effectiveGlowFrom}, ${effectiveGlowTo})`,
              willChange: 'transform, opacity',
            }}
          />
        )}

        <div className="relative z-30">{children}</div>
      </motion.div>
    )
  },
)
MagicCard.displayName = 'MagicCard'

export { MagicCard, magicCardVariants }
