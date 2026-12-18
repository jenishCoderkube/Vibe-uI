'use client'

import * as React from 'react'
import { motion } from 'motion/react'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'

const terminalVariants = tv({
  base: 'z-0 w-full max-w-lg rounded-xl border font-mono text-sm overflow-hidden transition-colors',
  variants: {
    variant: {
      default: 'border-border bg-card text-card-foreground shadow-sm',
      glass:
        'border-white/20 dark:border-white/15 bg-card/70 backdrop-blur-xl text-card-foreground shadow-lg',
      glow: 'border-primary/45 bg-card/90 text-card-foreground shadow-[0_0_24px_rgba(168,85,247,0.22)]',
      retro:
        'rounded-none border-2 border-foreground bg-background text-foreground shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]',
      cyberpunk:
        'rounded-none border border-emerald-500/75 bg-black text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.22)]',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export interface TerminalProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof terminalVariants> {
  title?: string
}

const Terminal = React.forwardRef<HTMLDivElement, TerminalProps>(
  ({ children, className, variant = 'default', title, ...props }, ref) => {
    return (
      <div
        ref={ref}
        data-slot="terminal"
        data-variant={variant}
        className={cn(terminalVariants({ variant }), className)}
        {...props}
      >
        <div
          data-slot="terminal-header"
          className={cn(
            'flex items-center justify-between border-b px-4 py-2.5',
            variant === 'retro' ? 'border-b-2 border-foreground' : 'border-border/70',
          )}
        >
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/85" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500/85" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/85" />
          </div>
          {title && (
            <span className="text-[11px] font-medium text-muted-foreground truncate">
              {title}
            </span>
          )}
        </div>
        <pre className="p-4 overflow-x-auto leading-relaxed">
          <code className="grid gap-y-1.5">{children}</code>
        </pre>
      </div>
    )
  },
)
Terminal.displayName = 'Terminal'

export interface TerminalLineProps
  extends React.HTMLAttributes<HTMLDivElement> {
  delay?: number
}

function TerminalLine({
  children,
  delay = 0,
  className,
  ...props
}: TerminalLineProps) {
  return (
    <motion.div
      data-slot="terminal-line"
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: delay / 1000 }}
      className={cn('text-xs sm:text-sm font-normal tracking-tight', className)}
      {...(props as any)}
    >
      {children}
    </motion.div>
  )
}
TerminalLine.displayName = 'TerminalLine'

export interface TerminalCommandProps
  extends React.HTMLAttributes<HTMLSpanElement> {
  children: string
  delay?: number
  speed?: number
}

function TerminalCommand({
  children,
  delay = 0,
  speed = 35,
  className,
  ...props
}: TerminalCommandProps) {
  const [displayed, setDisplayed] = React.useState('')

  React.useEffect(() => {
    let i = 0
    let intervalId: ReturnType<typeof setInterval> | null = null
    const startTimer = setTimeout(() => {
      intervalId = setInterval(() => {
        i += 1
        setDisplayed(children.slice(0, i))
        if (i >= children.length && intervalId) {
          clearInterval(intervalId)
        }
      }, speed)
    }, delay)

    return () => {
      clearTimeout(startTimer)
      if (intervalId) clearInterval(intervalId)
    }
  }, [children, delay, speed])

  return (
    <span
      data-slot="terminal-command"
      className={cn('text-xs sm:text-sm font-semibold tracking-tight', className)}
      {...props}
    >
      {displayed || children}
    </span>
  )
}
TerminalCommand.displayName = 'TerminalCommand'

export { Terminal, TerminalLine, TerminalCommand, terminalVariants }
