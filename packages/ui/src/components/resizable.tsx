'use client'

import * as React from 'react'
import { GripVertical } from 'lucide-react'
import * as ResizablePrimitive from 'react-resizable-panels'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'

const resizableGroupVariants = tv({
  base: 'flex h-full w-full overflow-hidden data-[orientation=vertical]:flex-col aria-[orientation=vertical]:flex-col',
  variants: {
    variant: {
      default: 'rounded-lg border border-border bg-card',
      glass:
        'rounded-xl border border-white/20 dark:border-white/10 bg-white/10 dark:bg-black/25 backdrop-blur-md shadow-md',
      glow: 'rounded-xl border border-primary/40 bg-card/90 shadow-[0_0_20px_rgba(168,85,247,0.18)]',
      retro:
        'rounded-none border-2 border-foreground bg-background shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]',
      cyberpunk:
        'rounded-none border border-emerald-500/60 bg-black/95 text-emerald-400 font-mono shadow-[0_0_16px_rgba(16,185,129,0.2)]',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

type ResizablePresetVariant =
  | 'default'
  | 'glass'
  | 'glow'
  | 'retro'
  | 'cyberpunk'

const ResizableVariantContext = React.createContext<{
  variant: ResizablePresetVariant
}>({
  variant: 'default',
})

export interface ResizablePanelGroupProps
  extends
    ResizablePrimitive.GroupProps,
    VariantProps<typeof resizableGroupVariants> {}

function ResizablePanelGroup({
  className,
  variant = 'default',
  ...props
}: ResizablePanelGroupProps) {
  return (
    <ResizableVariantContext.Provider
      value={{ variant: (variant ?? 'default') as ResizablePresetVariant }}
    >
      <ResizablePrimitive.Group
        data-slot="resizable-panel-group"
        data-variant={variant}
        className={cn(resizableGroupVariants({ variant }), className)}
        {...props}
      />
    </ResizableVariantContext.Provider>
  )
}

function ResizablePanel({ ...props }: ResizablePrimitive.PanelProps) {
  return <ResizablePrimitive.Panel data-slot="resizable-panel" {...props} />
}

const handleVariantClasses: Record<ResizablePresetVariant, string> = {
  default: 'bg-border focus-visible:ring-ring',
  glass: 'bg-white/25 dark:bg-white/15 focus-visible:ring-white/40',
  glow: 'bg-primary/40 hover:bg-primary focus-visible:ring-primary shadow-[0_0_8px_rgba(168,85,247,0.35)]',
  retro: 'w-[2px] aria-[orientation=horizontal]:h-[2px] bg-foreground',
  cyberpunk:
    'bg-emerald-500/50 hover:bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.35)]',
}

function ResizableHandle({
  withHandle = false,
  className,
  ...props
}: ResizablePrimitive.SeparatorProps & {
  withHandle?: boolean
}) {
  const { variant } = React.useContext(ResizableVariantContext)

  return (
    <ResizablePrimitive.Separator
      data-slot="resizable-handle"
      className={cn(
        'relative flex w-px items-center justify-center transition-colors after:absolute after:inset-y-0 after:left-1/2 after:w-2 after:-translate-x-1/2 focus-visible:ring-1 focus-visible:ring-offset-1 focus-visible:outline-none aria-[orientation=horizontal]:h-px aria-[orientation=horizontal]:w-full aria-[orientation=horizontal]:after:left-0 aria-[orientation=horizontal]:after:h-2 aria-[orientation=horizontal]:after:w-full aria-[orientation=horizontal]:after:translate-x-0 aria-[orientation=horizontal]:after:-translate-y-1/2 [&[aria-orientation=horizontal]>div]:rotate-90',
        handleVariantClasses[variant],
        className,
      )}
      {...props}
    >
      {withHandle && (
        <div
          className={cn(
            'z-10 flex h-5 w-3.5 items-center justify-center border bg-background text-foreground',
            variant === 'retro' || variant === 'cyberpunk'
              ? 'rounded-none'
              : 'rounded-sm',
            variant === 'retro' && 'border-2 border-foreground',
            variant === 'cyberpunk' &&
              'border-emerald-500/70 bg-black text-emerald-400',
          )}
        >
          <GripVertical className="size-2.5" />
        </div>
      )}
    </ResizablePrimitive.Separator>
  )
}

export { ResizablePanelGroup, ResizablePanel, ResizableHandle }
