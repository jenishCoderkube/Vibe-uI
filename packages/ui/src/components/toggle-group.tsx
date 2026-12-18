'use client'

import * as React from 'react'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'

const toggleGroupVariants = tv({
  base: 'inline-flex items-center rounded-lg p-1 gap-1 w-fit',
  variants: {
    variant: {
      default: 'bg-muted/60 border border-border',
      glass:
        'bg-white/10 dark:bg-black/25 backdrop-blur-md border border-white/20 dark:border-white/10 shadow-sm',
      glow: 'bg-primary/5 border border-primary/30 shadow-[0_0_15px_rgba(168,85,247,0.15)]',
      retro:
        'rounded-none border-2 border-foreground bg-background shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,1)]',
      cyberpunk:
        'rounded-none border border-emerald-500/50 bg-black/90 font-mono shadow-[0_0_12px_rgba(16,185,129,0.2)]',
    },
    orientation: {
      horizontal: 'flex-row',
      vertical: 'flex-col items-stretch',
    },
  },
  defaultVariants: {
    variant: 'default',
    orientation: 'horizontal',
  },
})

const toggleGroupItemVariants = tv({
  base: 'inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-all duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 select-none cursor-pointer whitespace-nowrap',
  variants: {
    variant: {
      default:
        'text-muted-foreground hover:text-foreground hover:bg-background/60 data-[state=on]:bg-background data-[state=on]:text-foreground data-[state=on]:shadow-xs',
      glass:
        'text-foreground/70 hover:text-foreground hover:bg-white/15 data-[state=on]:bg-white/25 data-[state=on]:text-foreground data-[state=on]:shadow-sm',
      glow: 'text-primary/70 hover:text-primary hover:bg-primary/10 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground data-[state=on]:shadow-[0_0_12px_rgba(168,85,247,0.45)]',
      retro:
        'rounded-none text-foreground hover:bg-muted data-[state=on]:bg-foreground data-[state=on]:text-background font-bold',
      cyberpunk:
        'rounded-none text-emerald-500/70 hover:text-emerald-400 hover:bg-emerald-500/10 data-[state=on]:bg-emerald-500 data-[state=on]:text-black font-semibold',
    },
    size: {
      sm: 'h-7 px-2.5 text-xs',
      default: 'h-8 px-3 text-sm',
      lg: 'h-10 px-4 text-sm',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'default',
  },
})

type ToggleGroupPresetVariant =
  | 'default'
  | 'glass'
  | 'glow'
  | 'retro'
  | 'cyberpunk'

interface ToggleGroupContextValue {
  type: 'single' | 'multiple'
  value: string[]
  onToggleItem: (itemValue: string) => void
  variant: ToggleGroupPresetVariant
  size: 'sm' | 'default' | 'lg'
  disabled?: boolean
}

const ToggleGroupContext = React.createContext<ToggleGroupContextValue | null>(
  null,
)

function useToggleGroup() {
  const ctx = React.useContext(ToggleGroupContext)
  if (!ctx) {
    throw new Error(
      'ToggleGroupItem must be rendered inside a <ToggleGroup /> component',
    )
  }
  return ctx
}

export interface ToggleGroupProps
  extends
    Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'>,
    VariantProps<typeof toggleGroupVariants> {
  type?: 'single' | 'multiple'
  value?: string | string[]
  defaultValue?: string | string[]
  onValueChange?: (value: any) => void
  size?: 'sm' | 'default' | 'lg'
  disabled?: boolean
}

function normalizeArray(val?: string | string[]): string[] {
  if (val === undefined) return []
  return Array.isArray(val) ? val : val ? [val] : []
}

const ToggleGroup = React.forwardRef<HTMLDivElement, ToggleGroupProps>(
  (
    {
      type = 'single',
      value,
      defaultValue,
      onValueChange,
      variant = 'default',
      size = 'default',
      orientation = 'horizontal',
      disabled = false,
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const [internalValue, setInternalValue] = React.useState<string[]>(() =>
      normalizeArray(defaultValue),
    )
    const isControlled = value !== undefined
    const activeValues = isControlled ? normalizeArray(value) : internalValue

    const handleToggleItem = React.useCallback(
      (itemValue: string) => {
        if (disabled) return
        let nextValues: string[]
        if (type === 'single') {
          nextValues = activeValues.includes(itemValue) ? [] : [itemValue]
        } else {
          nextValues = activeValues.includes(itemValue)
            ? activeValues.filter((v) => v !== itemValue)
            : [...activeValues, itemValue]
        }
        if (!isControlled) {
          setInternalValue(nextValues)
        }
        if (onValueChange) {
          onValueChange(type === 'single' ? (nextValues[0] ?? '') : nextValues)
        }
      },
      [activeValues, disabled, isControlled, onValueChange, type],
    )

    return (
      <ToggleGroupContext.Provider
        value={{
          type,
          value: activeValues,
          onToggleItem: handleToggleItem,
          variant: (variant ?? 'default') as ToggleGroupPresetVariant,
          size,
          disabled,
        }}
      >
        <div
          ref={ref}
          role="group"
          data-slot="toggle-group"
          data-variant={variant}
          data-orientation={orientation}
          className={cn(
            toggleGroupVariants({ variant, orientation }),
            className,
          )}
          {...props}
        >
          {children}
        </div>
      </ToggleGroupContext.Provider>
    )
  },
)
ToggleGroup.displayName = 'ToggleGroup'

export interface ToggleGroupItemProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string
  variant?: ToggleGroupPresetVariant
  size?: 'sm' | 'default' | 'lg'
}

const ToggleGroupItem = React.forwardRef<
  HTMLButtonElement,
  ToggleGroupItemProps
>(({ value, variant, size, disabled, className, onClick, ...props }, ref) => {
  const ctx = useToggleGroup()
  const isPressed = ctx.value.includes(value)
  const effectiveVariant = variant ?? ctx.variant
  const effectiveSize = size ?? ctx.size
  const isDisabled = disabled ?? ctx.disabled

  return (
    <button
      ref={ref}
      type="button"
      data-slot="toggle-group-item"
      data-state={isPressed ? 'on' : 'off'}
      aria-pressed={isPressed}
      disabled={isDisabled}
      onClick={(e) => {
        ctx.onToggleItem(value)
        onClick?.(e)
      }}
      className={cn(
        toggleGroupItemVariants({
          variant: effectiveVariant,
          size: effectiveSize,
        }),
        className,
      )}
      {...props}
    />
  )
})
ToggleGroupItem.displayName = 'ToggleGroupItem'

export {
  ToggleGroup,
  ToggleGroupItem,
  toggleGroupVariants,
  toggleGroupItemVariants,
}
