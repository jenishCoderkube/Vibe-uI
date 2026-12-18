'use client'

import * as React from 'react'
import { cn } from '../lib/utils'

export interface OrbitingCirclesProps
  extends React.HTMLAttributes<HTMLDivElement> {
  className?: string
  children?: React.ReactNode
  reverse?: boolean
  duration?: number
  delay?: number
  radius?: number
  path?: boolean
  iconSize?: number
  speed?: number
}

export function OrbitingCircles({
  className,
  children,
  reverse = false,
  duration = 20,
  radius = 120,
  path = true,
  iconSize = 32,
  speed = 1,
  ...props
}: OrbitingCirclesProps) {
  const calculatedDuration = duration / Math.max(0.1, speed)
  const count = Math.max(1, React.Children.count(children))

  return (
    <>
      {path && (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          version="1.1"
          aria-hidden="true"
          data-slot="orbiting-circles-path"
          className="pointer-events-none absolute inset-0 size-full"
        >
          <circle
            className="stroke-border stroke-1"
            cx="50%"
            cy="50%"
            r={radius}
            fill="none"
          />
        </svg>
      )}
      {React.Children.map(children, (child, index) => {
        const angle = (360 / count) * index
        return (
          <div
            data-slot="orbiting-circle"
            style={
              {
                '--duration': calculatedDuration,
                '--radius': radius,
                '--angle': angle,
                '--icon-size': `${iconSize}px`,
                width: `${iconSize}px`,
                height: `${iconSize}px`,
              } as React.CSSProperties
            }
            className={cn(
              'animate-orbit motion-reduce:animate-none absolute flex transform-gpu items-center justify-center rounded-full',
              reverse && '[animation-direction:reverse]',
              className,
            )}
            {...props}
          >
            {child}
          </div>
        )
      })}
    </>
  )
}
