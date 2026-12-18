'use client'

import * as React from 'react'
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  X,
  XCircle,
} from 'lucide-react'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'

export type SonnerToastType = 'default' | 'success' | 'error' | 'warning' | 'info'
export type SonnerPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right'

export interface SonnerToastData {
  id: string
  title: React.ReactNode
  description?: React.ReactNode
  type?: SonnerToastType
  duration?: number
  action?: {
    label: string
    onClick: () => void
  }
}

type Listener = (toasts: SonnerToastData[]) => void

let toastCounter = 0
let toastMemory: SonnerToastData[] = []
const listeners = new Set<Listener>()

function emit() {
  const snapshot = [...toastMemory]
  listeners.forEach((listener) => listener(snapshot))
}

function addToast(
  title: React.ReactNode,
  options?: Omit<SonnerToastData, 'id' | 'title'>,
): string {
  const id = `vibe-toast-${++toastCounter}`
  const item: SonnerToastData = {
    id,
    title,
    type: options?.type ?? 'default',
    duration: options?.duration ?? 4000,
    description: options?.description,
    action: options?.action,
  }
  toastMemory = [item, ...toastMemory].slice(0, 5)
  emit()
  return id
}

function dismissToast(id?: string) {
  if (!id) {
    toastMemory = []
  } else {
    toastMemory = toastMemory.filter((t) => t.id !== id)
  }
  emit()
}

export const toast = Object.assign(
  (
    title: React.ReactNode,
    options?: Omit<SonnerToastData, 'id' | 'title'>,
  ) => addToast(title, options),
  {
    success: (
      title: React.ReactNode,
      options?: Omit<SonnerToastData, 'id' | 'title' | 'type'>,
    ) => addToast(title, { ...options, type: 'success' }),
    error: (
      title: React.ReactNode,
      options?: Omit<SonnerToastData, 'id' | 'title' | 'type'>,
    ) => addToast(title, { ...options, type: 'error' }),
    warning: (
      title: React.ReactNode,
      options?: Omit<SonnerToastData, 'id' | 'title' | 'type'>,
    ) => addToast(title, { ...options, type: 'warning' }),
    info: (
      title: React.ReactNode,
      options?: Omit<SonnerToastData, 'id' | 'title' | 'type'>,
    ) => addToast(title, { ...options, type: 'info' }),
    dismiss: dismissToast,
  },
)

const toasterVariants = tv({
  base: 'fixed z-[100] flex w-full max-w-[380px] flex-col gap-2.5 p-4 pointer-events-none',
  variants: {
    position: {
      'top-left': 'top-0 left-0',
      'top-center': 'top-0 left-1/2 -translate-x-1/2 items-center',
      'top-right': 'top-0 right-0',
      'bottom-left': 'bottom-0 left-0 flex-col-reverse',
      'bottom-center':
        'bottom-0 left-1/2 -translate-x-1/2 items-center flex-col-reverse',
      'bottom-right': 'bottom-0 right-0 flex-col-reverse',
    },
  },
  defaultVariants: {
    position: 'bottom-right',
  },
})

const sonnerCardVariants = tv({
  base: 'pointer-events-auto relative flex w-full items-start gap-3 rounded-xl border p-4 shadow-lg transition-all duration-200 animate-fade-in motion-reduce:animate-none',
  variants: {
    variant: {
      default: 'border-border bg-card text-card-foreground',
      glass:
        'border-white/25 dark:border-white/15 bg-card/75 backdrop-blur-xl text-card-foreground shadow-xl',
      glow: 'border-primary/45 bg-card/95 text-card-foreground shadow-[0_0_24px_rgba(168,85,247,0.28)]',
      retro:
        'rounded-none border-2 border-foreground bg-background text-foreground shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]',
      cyberpunk:
        'rounded-none border border-emerald-500/75 bg-black/95 text-emerald-300 font-mono shadow-[0_0_20px_rgba(16,185,129,0.25)]',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

function TypeIcon({ type }: { type?: SonnerToastType }) {
  switch (type) {
    case 'success':
      return <CheckCircle2 className="size-4 text-emerald-500 shrink-0 mt-0.5" />
    case 'error':
      return <XCircle className="size-4 text-destructive shrink-0 mt-0.5" />
    case 'warning':
      return <AlertTriangle className="size-4 text-amber-500 shrink-0 mt-0.5" />
    case 'info':
      return <Info className="size-4 text-sky-500 shrink-0 mt-0.5" />
    default:
      return null
  }
}

export interface ToasterProps extends VariantProps<typeof sonnerCardVariants> {
  position?: SonnerPosition
  className?: string
}

function Toaster({
  variant = 'default',
  position = 'bottom-right',
  className,
}: ToasterProps) {
  const [items, setItems] = React.useState<SonnerToastData[]>([])

  React.useEffect(() => {
    setItems([...toastMemory])
    listeners.add(setItems)
    return () => {
      listeners.delete(setItems)
    }
  }, [])

  React.useEffect(() => {
    if (items.length === 0) return
    const timers = items
      .filter((t) => (t.duration ?? 4000) > 0 && (t.duration ?? 4000) < Infinity)
      .map((t) => setTimeout(() => dismissToast(t.id), t.duration ?? 4000))
    return () => {
      timers.forEach((timer) => clearTimeout(timer))
    }
  }, [items])

  if (items.length === 0) return null

  return (
    <div
      data-slot="toaster"
      data-variant={variant}
      role="region"
      aria-label="Notifications"
      className={cn(toasterVariants({ position }), className)}
    >
      {items.map((item) => (
        <div
          key={item.id}
          role="status"
          data-slot="sonner-toast"
          className={cn(sonnerCardVariants({ variant }))}
        >
          <TypeIcon type={item.type} />
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold leading-snug">
              {item.title}
            </div>
            {item.description && (
              <div className="text-xs text-muted-foreground mt-1 leading-relaxed">
                {item.description}
              </div>
            )}
          </div>
          {item.action && (
            <button
              type="button"
              onClick={() => {
                item.action?.onClick()
                dismissToast(item.id)
              }}
              className="shrink-0 rounded-md bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground hover:opacity-90 cursor-pointer"
            >
              {item.action.label}
            </button>
          )}
          <button
            type="button"
            onClick={() => dismissToast(item.id)}
            aria-label="Dismiss notification"
            className="shrink-0 rounded-md p-1 text-muted-foreground hover:text-foreground hover:bg-muted cursor-pointer"
          >
            <X className="size-3.5" />
          </button>
        </div>
      ))}
    </div>
  )
}

export { Toaster, toasterVariants, sonnerCardVariants }
