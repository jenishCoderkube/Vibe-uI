'use client'

import * as React from 'react'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'
import { Button, type ButtonProps } from './button'
import type { InputProps } from './input'
import type { TextareaProps } from './textarea'

const inputGroupVariants = tv({
  base: [
    'group/input-group relative flex w-full items-center rounded-md border border-input bg-background shadow-xs transition-[color,box-shadow] outline-none',
    'h-10 min-w-0 has-[>textarea]:h-auto',
    'has-[>[data-align=inline-start]]:[&>input]:pl-2',
    'has-[>[data-align=inline-end]]:[&>input]:pr-2',
    'has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>[data-align=block-start]]:[&>input]:pb-3',
    'has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-end]]:[&>input]:pt-3',
    'has-[[data-slot=input-group-control]:focus-visible]:border-ring has-[[data-slot=input-group-control]:focus-visible]:ring-[3px] has-[[data-slot=input-group-control]:focus-visible]:ring-ring/50',
    'has-[[data-slot][aria-invalid=true]]:border-destructive has-[[data-slot][aria-invalid=true]]:ring-destructive/20 dark:has-[[data-slot][aria-invalid=true]]:ring-destructive/40',
  ].join(' '),
  variants: {
    variant: {
      default: 'border-input bg-background',
      glass:
        'border-white/20 dark:border-white/10 bg-white/10 dark:bg-black/25 backdrop-blur-md',
      glow: 'border-primary/35 bg-primary/[0.02] shadow-[0_0_12px_rgba(168,85,247,0.12)] has-[[data-slot=input-group-control]:focus-visible]:border-primary has-[[data-slot=input-group-control]:focus-visible]:ring-primary/25',
      retro:
        'rounded-none border-2 border-foreground bg-background shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] dark:shadow-[3px_3px_0px_0px_rgba(255,255,255,1)] has-[[data-slot=input-group-control]:focus-visible]:border-foreground has-[[data-slot=input-group-control]:focus-visible]:ring-0',
      cyberpunk:
        'rounded-none border border-emerald-500/75 bg-black text-emerald-400 font-mono shadow-[0_0_12px_rgba(16,185,129,0.2)] has-[[data-slot=input-group-control]:focus-visible]:border-emerald-400 has-[[data-slot=input-group-control]:focus-visible]:ring-emerald-400/35',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

export interface InputGroupProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof inputGroupVariants> {}

const InputGroup = React.forwardRef<HTMLDivElement, InputGroupProps>(
  ({ className, variant = 'default', ...props }, ref) => (
    <div
      ref={ref}
      data-slot="input-group"
      data-variant={variant}
      role="group"
      className={cn(inputGroupVariants({ variant }), className)}
      {...props}
    />
  ),
)
InputGroup.displayName = 'InputGroup'

const inputGroupAddonVariants = tv({
  base: "flex h-auto cursor-text items-center justify-center gap-2 py-1.5 text-sm font-medium text-muted-foreground select-none group-data-[disabled=true]/input-group:opacity-50 [&>kbd]:rounded-[calc(var(--radius)-5px)] [&>svg:not([class*='size-'])]:size-4",
  variants: {
    align: {
      'inline-start':
        'order-first pl-3 has-[>button]:ml-[-0.45rem] has-[>kbd]:ml-[-0.35rem]',
      'inline-end':
        'order-last pr-3 has-[>button]:mr-[-0.45rem] has-[>kbd]:mr-[-0.35rem]',
      'block-start':
        'order-first w-full justify-start px-3 pt-3 group-has-[>input]/input-group:pt-2.5 [.border-b]:pb-3',
      'block-end':
        'order-last w-full justify-start px-3 pb-3 group-has-[>input]/input-group:pb-2.5 [.border-t]:pt-3',
    },
  },
  defaultVariants: {
    align: 'inline-start',
  },
})

export interface InputGroupAddonProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof inputGroupAddonVariants> {}

const InputGroupAddon = React.forwardRef<HTMLDivElement, InputGroupAddonProps>(
  ({ className, align = 'inline-start', onClick, ...props }, ref) => (
    <div
      ref={ref}
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddonVariants({ align }), className)}
      onClick={(e) => {
        onClick?.(e)
        if ((e.target as HTMLElement).closest('button')) {
          return
        }
        e.currentTarget.parentElement
          ?.querySelector<HTMLInputElement | HTMLTextAreaElement>(
            'input, textarea',
          )
          ?.focus()
      }}
      {...props}
    />
  ),
)
InputGroupAddon.displayName = 'InputGroupAddon'

const inputGroupButtonVariants = tv({
  base: 'flex items-center gap-2 text-sm shadow-none',
  variants: {
    size: {
      xs: "h-6 gap-1 rounded-[calc(var(--radius)-5px)] px-2 has-[>svg]:px-2 [&>svg:not([class*='size-'])]:size-3.5",
      sm: 'h-8 gap-1.5 rounded-md px-2.5 has-[>svg]:px-2.5',
      'icon-xs': 'size-6 rounded-[calc(var(--radius)-5px)] p-0 has-[>svg]:p-0',
      'icon-sm': 'size-8 p-0 has-[>svg]:p-0',
    },
  },
  defaultVariants: {
    size: 'xs',
  },
})

export interface InputGroupButtonProps
  extends
    Omit<ButtonProps, 'size'>,
    VariantProps<typeof inputGroupButtonVariants> {}

const InputGroupButton = React.forwardRef<
  HTMLButtonElement,
  InputGroupButtonProps
>(
  (
    { className, type = 'button', variant = 'ghost', size = 'xs', ...props },
    ref,
  ) => (
    <Button
      ref={ref}
      type={type}
      data-slot="input-group-button"
      data-size={size}
      variant={variant}
      className={cn(inputGroupButtonVariants({ size }), className)}
      {...props}
    />
  ),
)
InputGroupButton.displayName = 'InputGroupButton'

const InputGroupText = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    data-slot="input-group-text"
    className={cn(
      "flex items-center gap-2 text-sm text-muted-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
      className,
    )}
    {...props}
  />
))
InputGroupText.displayName = 'InputGroupText'

const InputGroupInput = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error: _error, variant: _variant, ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      data-slot="input-group-control"
      className={cn(
        'flex h-full w-full min-w-0 flex-1 rounded-none border-0 bg-transparent px-3 py-2 text-sm placeholder:text-muted-foreground shadow-none outline-none ring-0 focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  ),
)
InputGroupInput.displayName = 'InputGroupInput'

const InputGroupTextarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      error: _error,
      variant: _variant,
      autoResize: _autoResize,
      ...props
    },
    ref,
  ) => (
    <textarea
      ref={ref}
      data-slot="input-group-control"
      className={cn(
        'flex min-h-[80px] w-full min-w-0 flex-1 resize-none rounded-none border-0 bg-transparent px-3 py-3 text-sm placeholder:text-muted-foreground shadow-none outline-none ring-0 focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  ),
)
InputGroupTextarea.displayName = 'InputGroupTextarea'

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupInput,
  InputGroupTextarea,
  inputGroupVariants,
  inputGroupAddonVariants,
  inputGroupButtonVariants,
}
