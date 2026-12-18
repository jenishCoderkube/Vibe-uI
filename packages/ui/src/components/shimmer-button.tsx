'use client'

import * as React from 'react'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'

const shimmerButtonVariants = tv({
  base: 'group relative z-0 inline-flex cursor-pointer items-center justify-center overflow-hidden [border-radius:var(--shimmer-radius)] px-6 py-2.5 text-sm font-medium whitespace-nowrap [background:var(--shimmer-bg)] transform-gpu transition-transform duration-300 ease-in-out active:translate-y-px disabled:pointer-events-none disabled:opacity-50',
  variants: {
    variant: {
      default: 'border border-white/15 text-white shadow-sm',
      glass:
        'border border-white/30 backdrop-blur-md text-white shadow-md',
      glow: 'border border-purple-400/50 text-white shadow-[0_0_24px_rgba(168,85,247,0.35)]',
      retro:
        'border-2 border-foreground text-foreground shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]',
      cyberpunk:
        'border border-emerald-500/80 text-emerald-400 font-mono shadow-[0_0_18px_rgba(16,185,129,0.28)]',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

const PRESET_SHIMMER: Record<
  'default' | 'glass' | 'glow' | 'retro' | 'cyberpunk',
  { shimmer: string; bg: string; radius: string }
> = {
  default: { shimmer: '#ffffff', bg: 'rgba(10, 10, 12, 1)', radius: '9999px' },
  glass: {
    shimmer: '#7dd3fc',
    bg: 'rgba(15, 23, 42, 0.72)',
    radius: '9999px',
  },
  glow: {
    shimmer: '#e879f9',
    bg: 'rgba(24, 12, 46, 0.96)',
    radius: '9999px',
  },
  retro: { shimmer: '#f59e0b', bg: 'var(--background)', radius: '0px' },
  cyberpunk: { shimmer: '#34d399', bg: '#020604', radius: '0px' },
}

export interface ShimmerButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof shimmerButtonVariants> {
  shimmerColor?: string
  shimmerSize?: string
  borderRadius?: string
  shimmerDuration?: string
  background?: string
}

const ShimmerButton = React.forwardRef<HTMLButtonElement, ShimmerButtonProps>(
  (
    {
      variant = 'default',
      shimmerColor,
      shimmerSize = '0.06em',
      shimmerDuration = '3s',
      borderRadius,
      background,
      className,
      children,
      style,
      type = 'button',
      ...props
    },
    ref,
  ) => {
    const preset = PRESET_SHIMMER[variant ?? 'default'] ?? PRESET_SHIMMER.default

    return (
      <button
        ref={ref}
        type={type}
        data-slot="shimmer-button"
        data-variant={variant}
        style={
          {
            '--spread': '90deg',
            '--shimmer-color': shimmerColor ?? preset.shimmer,
            '--shimmer-radius': borderRadius ?? preset.radius,
            '--speed': shimmerDuration,
            '--cut': shimmerSize,
            '--shimmer-bg': background ?? preset.bg,
            ...style,
          } as React.CSSProperties
        }
        className={cn(shimmerButtonVariants({ variant }), className)}
        {...props}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none -z-30 blur-[2px] motion-reduce:hidden @container-[size] absolute inset-0 overflow-visible"
        >
          <div className="animate-shimmer-slide absolute inset-0 aspect-square h-[100cqh] rounded-none [mask:none]">
            <div className="animate-spin-around absolute -inset-full w-auto [translate:0_0] rotate-0 [background:conic-gradient(from_calc(270deg-(var(--spread)*0.5)),transparent_0,var(--shimmer-color)_var(--spread),transparent_var(--spread))]" />
          </div>
        </div>

        <span className="relative z-10 inline-flex items-center gap-2">
          {children}
        </span>

        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-0 size-full [border-radius:var(--shimmer-radius)] shadow-[inset_0_-8px_10px_#ffffff1f] transform-gpu transition-all duration-300 ease-in-out group-hover:shadow-[inset_0_-6px_10px_#ffffff3f] group-active:shadow-[inset_0_-10px_10px_#ffffff3f]',
            variant === 'retro' && 'shadow-none group-hover:shadow-none',
          )}
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[var(--cut)] -z-20 [border-radius:var(--shimmer-radius)] [background:var(--shimmer-bg)]"
        />
      </button>
    )
  },
)
ShimmerButton.displayName = 'ShimmerButton'

export { ShimmerButton, shimmerButtonVariants }
