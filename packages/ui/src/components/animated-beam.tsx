'use client'

import * as React from 'react'
import { motion } from 'motion/react'
import { cn } from '../lib/utils'

export type AnimatedBeamVariant =
  | 'default'
  | 'glass'
  | 'glow'
  | 'retro'
  | 'cyberpunk'

export interface AnimatedBeamProps {
  className?: string
  containerRef: React.RefObject<HTMLElement | null>
  fromRef: React.RefObject<HTMLElement | null>
  toRef: React.RefObject<HTMLElement | null>
  variant?: AnimatedBeamVariant
  curvature?: number
  reverse?: boolean
  pathColor?: string
  pathWidth?: number
  pathOpacity?: number
  gradientStartColor?: string
  gradientStopColor?: string
  delay?: number
  duration?: number
  repeat?: number
  repeatDelay?: number
  startXOffset?: number
  startYOffset?: number
  endXOffset?: number
  endYOffset?: number
}

const PRESET_BEAM_COLORS: Record<
  AnimatedBeamVariant,
  { start: string; stop: string; path: string }
> = {
  default: { start: '#6366f1', stop: '#a855f7', path: 'currentColor' },
  glass: { start: '#38bdf8', stop: '#818cf8', path: 'currentColor' },
  glow: { start: '#a855f7', stop: '#ec4899', path: '#a855f7' },
  retro: { start: '#f59e0b', stop: '#ef4444', path: 'currentColor' },
  cyberpunk: { start: '#10b981', stop: '#22d3ee', path: '#10b981' },
}

export function AnimatedBeam({
  className,
  containerRef,
  fromRef,
  toRef,
  variant = 'default',
  curvature = 0,
  reverse = false,
  duration = 4,
  delay = 0,
  pathColor,
  pathWidth = 2,
  pathOpacity = 0.2,
  gradientStartColor,
  gradientStopColor,
  repeat = Infinity,
  repeatDelay = 0,
  startXOffset = 0,
  startYOffset = 0,
  endXOffset = 0,
  endYOffset = 0,
}: AnimatedBeamProps) {
  const id = React.useId()
  const [pathD, setPathD] = React.useState('')
  const [svgDimensions, setSvgDimensions] = React.useState({
    width: 0,
    height: 0,
  })

  const preset = PRESET_BEAM_COLORS[variant] ?? PRESET_BEAM_COLORS.default
  const effectiveStart = gradientStartColor ?? preset.start
  const effectiveStop = gradientStopColor ?? preset.stop
  const effectivePathColor = pathColor ?? preset.path

  const gradientCoordinates = reverse
    ? {
        x1: ['90%', '-10%'],
        x2: ['100%', '0%'],
        y1: ['0%', '0%'],
        y2: ['0%', '0%'],
      }
    : {
        x1: ['10%', '110%'],
        x2: ['0%', '100%'],
        y1: ['0%', '0%'],
        y2: ['0%', '0%'],
      }

  React.useEffect(() => {
    const updatePath = () => {
      if (containerRef.current && fromRef.current && toRef.current) {
        const containerRect = containerRef.current.getBoundingClientRect()
        const rectA = fromRef.current.getBoundingClientRect()
        const rectB = toRef.current.getBoundingClientRect()

        const svgWidth = containerRect.width
        const svgHeight = containerRect.height
        setSvgDimensions({ width: svgWidth, height: svgHeight })

        const startX =
          rectA.left - containerRect.left + rectA.width / 2 + startXOffset
        const startY =
          rectA.top - containerRect.top + rectA.height / 2 + startYOffset
        const endX =
          rectB.left - containerRect.left + rectB.width / 2 + endXOffset
        const endY =
          rectB.top - containerRect.top + rectB.height / 2 + endYOffset

        const controlY = startY - curvature
        const d = `M ${startX},${startY} Q ${(startX + endX) / 2},${controlY} ${endX},${endY}`
        setPathD(d)
      }
    }

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => updatePath())
        : null

    if (resizeObserver && containerRef.current) {
      resizeObserver.observe(containerRef.current)
    }
    updatePath()

    return () => {
      resizeObserver?.disconnect()
    }
  }, [
    containerRef,
    fromRef,
    toRef,
    curvature,
    startXOffset,
    startYOffset,
    endXOffset,
    endYOffset,
  ])

  return (
    <svg
      data-slot="animated-beam"
      data-variant={variant}
      fill="none"
      width={svgDimensions.width}
      height={svgDimensions.height}
      xmlns="http://www.w3.org/2000/svg"
      className={cn(
        'pointer-events-none absolute top-0 left-0 transform-gpu stroke-2 text-muted-foreground',
        className,
      )}
      viewBox={`0 0 ${svgDimensions.width || 1} ${svgDimensions.height || 1}`}
    >
      <path
        d={pathD}
        stroke={effectivePathColor}
        strokeWidth={pathWidth}
        strokeOpacity={pathOpacity}
        strokeLinecap={variant === 'retro' ? 'square' : 'round'}
      />
      <path
        d={pathD}
        strokeWidth={pathWidth}
        stroke={`url(#${id})`}
        strokeOpacity="1"
        strokeLinecap={variant === 'retro' ? 'square' : 'round'}
      />
      <defs>
        <motion.linearGradient
          className="transform-gpu"
          id={id}
          gradientUnits="userSpaceOnUse"
          initial={{
            x1: '0%',
            x2: '0%',
            y1: '0%',
            y2: '0%',
          }}
          animate={{
            x1: gradientCoordinates.x1,
            x2: gradientCoordinates.x2,
            y1: gradientCoordinates.y1,
            y2: gradientCoordinates.y2,
          }}
          transition={{
            delay,
            duration,
            ease: [0.16, 1, 0.3, 1],
            repeat,
            repeatDelay,
          }}
        >
          <stop stopColor={effectiveStart} stopOpacity="0" />
          <stop stopColor={effectiveStart} />
          <stop offset="32.5%" stopColor={effectiveStop} />
          <stop offset="100%" stopColor={effectiveStop} stopOpacity="0" />
        </motion.linearGradient>
      </defs>
    </svg>
  )
}
