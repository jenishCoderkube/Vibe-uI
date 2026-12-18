'use client'

import * as React from 'react'
import { cn } from '../lib/utils'

export type ParticlesVariant =
  | 'default'
  | 'glass'
  | 'glow'
  | 'retro'
  | 'cyberpunk'

const PRESET_PARTICLE_COLORS: Record<ParticlesVariant, string> = {
  default: '#94a3b8',
  glass: '#38bdf8',
  glow: '#a855f7',
  retro: '#f59e0b',
  cyberpunk: '#10b981',
}

export interface ParticlesProps extends React.HTMLAttributes<HTMLDivElement> {
  quantity?: number
  staticity?: number
  ease?: number
  size?: number
  refresh?: boolean
  color?: string
  vx?: number
  vy?: number
  variant?: ParticlesVariant
}

type Circle = {
  x: number
  y: number
  translateX: number
  translateY: number
  size: number
  alpha: number
  targetAlpha: number
  dx: number
  dy: number
  magnetism: number
}

function hexToRgb(hex: string): [number, number, number] {
  let clean = hex.replace('#', '').trim()
  if (clean.length === 3) {
    clean = clean
      .split('')
      .map((char) => char + char)
      .join('')
  }
  const hexInt = parseInt(clean, 16)
  if (Number.isNaN(hexInt)) return [148, 163, 184]
  return [(hexInt >> 16) & 255, (hexInt >> 8) & 255, hexInt & 255]
}

const Particles = React.forwardRef<HTMLDivElement, ParticlesProps>(
  (
    {
      className,
      quantity = 80,
      staticity = 50,
      ease = 50,
      size = 0.6,
      refresh = false,
      color,
      vx = 0,
      vy = 0,
      variant = 'default',
      ...props
    },
    ref,
  ) => {
    const canvasRef = React.useRef<HTMLCanvasElement>(null)
    const canvasContainerRef = React.useRef<HTMLDivElement>(null)
    const context = React.useRef<CanvasRenderingContext2D | null>(null)
    const circles = React.useRef<Circle[]>([])
    const mouse = React.useRef({ x: 0, y: 0 })
    const canvasSize = React.useRef({ w: 0, h: 0 })
    const rafID = React.useRef<number | null>(null)

    const effectiveColor = color ?? PRESET_PARTICLE_COLORS[variant]

    const setRefs = React.useCallback(
      (node: HTMLDivElement | null) => {
        canvasContainerRef.current = node
        if (typeof ref === 'function') ref(node)
        else if (ref) ref.current = node
      },
      [ref],
    )

    React.useEffect(() => {
      const canvas = canvasRef.current
      const container = canvasContainerRef.current
      if (!canvas || !container) return

      const ctx = canvas.getContext('2d')
      if (!ctx) return
      context.current = ctx

      const dpr = window.devicePixelRatio || 1
      const rgb = hexToRgb(effectiveColor)
      const reducedMotion =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches

      const createCircle = (): Circle => ({
        x: Math.random() * canvasSize.current.w,
        y: Math.random() * canvasSize.current.h,
        translateX: 0,
        translateY: 0,
        size: Math.floor(Math.random() * 2) + size,
        alpha: 0,
        targetAlpha: parseFloat((Math.random() * 0.6 + 0.15).toFixed(2)),
        dx: (Math.random() - 0.5) * 0.15,
        dy: (Math.random() - 0.5) * 0.15,
        magnetism: 0.1 + Math.random() * 4,
      })

      const drawCircle = (circle: Circle, update = false) => {
        if (!context.current) return
        context.current.translate(circle.translateX, circle.translateY)
        context.current.beginPath()
        context.current.arc(circle.x, circle.y, circle.size, 0, Math.PI * 2)
        context.current.fillStyle = `rgba(${rgb.join(', ')}, ${
          reducedMotion ? circle.targetAlpha : circle.alpha
        })`
        context.current.fill()
        context.current.setTransform(dpr, 0, 0, dpr, 0, 0)
        if (!update) circles.current.push(circle)
      }

      const initCanvas = () => {
        if (!canvasContainerRef.current || !canvasRef.current || !context.current)
          return
        canvasSize.current.w = canvasContainerRef.current.offsetWidth
        canvasSize.current.h = canvasContainerRef.current.offsetHeight
        canvasRef.current.width = canvasSize.current.w * dpr
        canvasRef.current.height = canvasSize.current.h * dpr
        canvasRef.current.style.width = `${canvasSize.current.w}px`
        canvasRef.current.style.height = `${canvasSize.current.h}px`
        context.current.setTransform(dpr, 0, 0, dpr, 0, 0)

        circles.current = []
        context.current.clearRect(0, 0, canvasSize.current.w, canvasSize.current.h)
        for (let i = 0; i < quantity; i++) {
          drawCircle(createCircle())
        }
      }

      const handleMouseMove = (event: MouseEvent) => {
        if (!canvasRef.current) return
        const rect = canvasRef.current.getBoundingClientRect()
        const { w, h } = canvasSize.current
        const x = event.clientX - rect.left - w / 2
        const y = event.clientY - rect.top - h / 2
        if (Math.abs(x) < w / 2 && Math.abs(y) < h / 2) {
          mouse.current.x = x
          mouse.current.y = y
        }
      }

      const animate = () => {
        if (!context.current) return
        const { w, h } = canvasSize.current
        context.current.clearRect(0, 0, w, h)

        for (let i = circles.current.length - 1; i >= 0; i--) {
          const c = circles.current[i]
          const closestEdge = Math.min(
            c.x + c.translateX - c.size,
            w - c.x - c.translateX - c.size,
            c.y + c.translateY - c.size,
            h - c.y - c.translateY - c.size,
          )
          const edgeFactor = Math.max(0, Math.min(1, closestEdge / 20))
          if (edgeFactor >= 1) {
            c.alpha = Math.min(c.targetAlpha, c.alpha + 0.02)
          } else {
            c.alpha = c.targetAlpha * edgeFactor
          }
          c.x += c.dx + vx
          c.y += c.dy + vy
          c.translateX +=
            (mouse.current.x / (staticity / c.magnetism) - c.translateX) / ease
          c.translateY +=
            (mouse.current.y / (staticity / c.magnetism) - c.translateY) / ease

          drawCircle(c, true)

          if (c.x < -c.size || c.x > w + c.size || c.y < -c.size || c.y > h + c.size) {
            circles.current.splice(i, 1)
            drawCircle(createCircle())
          }
        }

        rafID.current = window.requestAnimationFrame(animate)
      }

      initCanvas()
      if (!reducedMotion) {
        rafID.current = window.requestAnimationFrame(animate)
      }

      const resizeObserver =
        typeof ResizeObserver !== 'undefined'
          ? new ResizeObserver(() => initCanvas())
          : null
      resizeObserver?.observe(container)
      window.addEventListener('mousemove', handleMouseMove)

      return () => {
        if (rafID.current != null) window.cancelAnimationFrame(rafID.current)
        resizeObserver?.disconnect()
        window.removeEventListener('mousemove', handleMouseMove)
      }
    }, [effectiveColor, ease, quantity, refresh, size, staticity, vx, vy])

    return (
      <div
        ref={setRefs}
        aria-hidden="true"
        data-slot="particles"
        data-variant={variant}
        className={cn(
          'pointer-events-none absolute inset-0 overflow-hidden',
          className,
        )}
        {...props}
      >
        <canvas ref={canvasRef} className="size-full" />
      </div>
    )
  },
)
Particles.displayName = 'Particles'

export { Particles }
