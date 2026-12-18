'use client'

import * as React from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'

const dockVariants = tv({
  base: 'mx-auto flex h-[58px] w-max items-center justify-center gap-2 rounded-2xl border p-2 transition-colors',
  variants: {
    variant: {
      default: 'border-border bg-card/85 backdrop-blur-md shadow-sm',
      glass:
        'border-white/25 dark:border-white/15 bg-white/15 dark:bg-black/30 backdrop-blur-xl shadow-lg',
      glow: 'border-primary/40 bg-card/90 backdrop-blur-md shadow-[0_0_24px_rgba(168,85,247,0.22)]',
      retro:
        'rounded-none border-2 border-foreground bg-background shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]',
      cyberpunk:
        'rounded-none border border-emerald-500/65 bg-black/95 text-emerald-400 shadow-[0_0_18px_rgba(16,185,129,0.25)]',
    },
    direction: {
      top: 'items-start',
      middle: 'items-center',
      bottom: 'items-end',
    },
  },
  defaultVariants: {
    variant: 'default',
    direction: 'middle',
  },
})

export interface DockProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof dockVariants> {
  iconSize?: number
  iconMagnification?: number
  disableMagnification?: boolean
  iconDistance?: number
}

const DEFAULT_SIZE = 40
const DEFAULT_MAGNIFICATION = 58
const DEFAULT_DISTANCE = 140

const Dock = React.forwardRef<HTMLDivElement, DockProps>(
  (
    {
      className,
      children,
      variant = 'default',
      direction = 'middle',
      iconSize = DEFAULT_SIZE,
      iconMagnification = DEFAULT_MAGNIFICATION,
      disableMagnification = false,
      iconDistance = DEFAULT_DISTANCE,
      onMouseMove,
      onMouseLeave,
      ...props
    },
    ref,
  ) => {
    const mouseX = useMotionValue(Infinity)

    const renderedChildren = React.Children.map(children, (child) => {
      if (React.isValidElement<DockIconProps>(child) && child.type === DockIcon) {
        return React.cloneElement(child, {
          mouseX,
          size: child.props.size ?? iconSize,
          magnification: child.props.magnification ?? iconMagnification,
          disableMagnification:
            child.props.disableMagnification ?? disableMagnification,
          distance: child.props.distance ?? iconDistance,
          variant: child.props.variant ?? (variant ?? 'default'),
        })
      }
      return child
    })

    return (
      <div
        ref={ref}
        data-slot="dock"
        data-variant={variant}
        onMouseMove={(e) => {
          mouseX.set(e.pageX)
          onMouseMove?.(e)
        }}
        onMouseLeave={(e) => {
          mouseX.set(Infinity)
          onMouseLeave?.(e)
        }}
        className={cn(dockVariants({ variant, direction }), className)}
        {...props}
      >
        {renderedChildren}
      </div>
    )
  },
)
Dock.displayName = 'Dock'

const dockIconVariants = tv({
  base: 'flex aspect-square cursor-pointer items-center justify-center rounded-full transition-colors',
  variants: {
    variant: {
      default: 'bg-muted/70 hover:bg-muted text-foreground',
      glass:
        'bg-white/20 dark:bg-white/10 hover:bg-white/30 text-foreground border border-white/20',
      glow: 'bg-primary/15 hover:bg-primary/25 text-primary border border-primary/30',
      retro:
        'rounded-none border-2 border-foreground bg-background hover:bg-primary hover:text-primary-foreground',
      cyberpunk:
        'rounded-none border border-emerald-500/40 bg-emerald-950/30 hover:border-emerald-400 hover:bg-emerald-500/20 text-emerald-400',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export interface DockIconProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: number
  magnification?: number
  disableMagnification?: boolean
  distance?: number
  mouseX?: MotionValue<number>
  variant?: 'default' | 'glass' | 'glow' | 'retro' | 'cyberpunk'
}

function DockIcon({
  size = DEFAULT_SIZE,
  magnification = DEFAULT_MAGNIFICATION,
  disableMagnification = false,
  distance = DEFAULT_DISTANCE,
  mouseX,
  variant = 'default',
  className,
  children,
  ...props
}: DockIconProps) {
  const ref = React.useRef<HTMLDivElement>(null)
  const fallbackMouseX = useMotionValue(Infinity)
  const activeMouseX = mouseX ?? fallbackMouseX
  const padding = Math.max(6, size * 0.18)

  const distanceCalc = useTransform(activeMouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 }
    return val - bounds.x - bounds.width / 2
  })

  const targetSize = disableMagnification ? size : magnification

  const sizeTransform = useTransform(
    distanceCalc,
    [-distance, 0, distance],
    [size, targetSize, size],
  )

  const scaleSize = useSpring(sizeTransform, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  })

  return (
    <motion.div
      ref={ref}
      data-slot="dock-icon"
      data-variant={variant}
      style={{ width: scaleSize, height: scaleSize, padding }}
      className={cn(dockIconVariants({ variant }), className)}
      {...(props as any)}
    >
      {children}
    </motion.div>
  )
}
DockIcon.displayName = 'DockIcon'

export { Dock, DockIcon, dockVariants, dockIconVariants }
