'use client'

import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { ChevronDown } from 'lucide-react'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'

type NavMenuVariant = 'default' | 'glass' | 'glow' | 'retro' | 'cyberpunk'

const navigationMenuVariants = tv({
  base: 'relative z-20 flex max-w-max flex-1 items-center justify-center',
  variants: {
    variant: {
      default: '',
      glass: '',
      glow: '',
      retro: '',
      cyberpunk: 'font-mono',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

const navigationMenuTriggerVariants = tv({
  base: 'group inline-flex h-9 w-max items-center justify-center gap-1 rounded-md px-3.5 py-2 text-sm font-medium transition-all duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none',
  variants: {
    variant: {
      default:
        'bg-background text-foreground hover:bg-accent hover:text-accent-foreground data-[state=open]:bg-accent/70',
      glass:
        'bg-white/10 dark:bg-black/20 backdrop-blur-md border border-white/15 text-foreground hover:bg-white/20 data-[state=open]:bg-white/25',
      glow: 'bg-primary/5 border border-primary/25 text-foreground hover:border-primary/55 hover:shadow-[0_0_14px_rgba(168,85,247,0.28)] data-[state=open]:border-primary/70',
      retro:
        'rounded-none border-2 border-foreground bg-background text-foreground font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] hover:-translate-x-0.5 hover:-translate-y-0.5 data-[state=open]:bg-foreground data-[state=open]:text-background',
      cyberpunk:
        'rounded-none border border-emerald-500/50 bg-black text-emerald-400 hover:border-emerald-400 hover:shadow-[0_0_14px_rgba(16,185,129,0.3)] data-[state=open]:bg-emerald-500/15',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

const navigationMenuContentVariants = tv({
  base: 'absolute left-0 top-full mt-2 w-max min-w-[240px] rounded-xl border p-3 shadow-xl z-50 animate-fade-in motion-reduce:animate-none',
  variants: {
    variant: {
      default: 'border-border bg-popover text-popover-foreground',
      glass:
        'border-white/20 dark:border-white/10 bg-white/80 dark:bg-zinc-950/75 backdrop-blur-xl text-foreground',
      glow: 'border-primary/40 bg-card/95 backdrop-blur-md text-card-foreground shadow-[0_0_24px_rgba(168,85,247,0.25)]',
      retro:
        'rounded-none border-2 border-foreground bg-background text-foreground shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]',
      cyberpunk:
        'rounded-none border border-emerald-500/70 bg-black/95 text-emerald-300 shadow-[0_0_22px_rgba(16,185,129,0.28)]',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

interface NavigationMenuContextValue {
  variant: NavMenuVariant
  openItem: string | null
  setOpenItem: (id: string | null) => void
}

const NavigationMenuContext =
  React.createContext<NavigationMenuContextValue | null>(null)

const NavigationItemContext = React.createContext<string>('')

function useNavigationMenu() {
  const ctx = React.useContext(NavigationMenuContext)
  if (!ctx) {
    throw new Error(
      'NavigationMenu subcomponents must be used inside <NavigationMenu />',
    )
  }
  return ctx
}

export interface NavigationMenuProps
  extends
    React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof navigationMenuVariants> {}

const NavigationMenu = React.forwardRef<HTMLElement, NavigationMenuProps>(
  ({ className, variant = 'default', children, ...props }, ref) => {
    const [openItem, setOpenItem] = React.useState<string | null>(null)
    const navRef = React.useRef<HTMLElement | null>(null)

    const setCombinedRef = React.useCallback(
      (node: HTMLElement | null) => {
        navRef.current = node
        if (typeof ref === 'function') ref(node)
        else if (ref) ref.current = node
      },
      [ref],
    )

    React.useEffect(() => {
      if (!openItem) return
      const handleOutside = (e: MouseEvent) => {
        if (navRef.current && !navRef.current.contains(e.target as Node)) {
          setOpenItem(null)
        }
      }
      const handleEsc = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setOpenItem(null)
      }
      document.addEventListener('mousedown', handleOutside)
      document.addEventListener('keydown', handleEsc)
      return () => {
        document.removeEventListener('mousedown', handleOutside)
        document.removeEventListener('keydown', handleEsc)
      }
    }, [openItem])

    return (
      <NavigationMenuContext.Provider
        value={{
          variant: (variant ?? 'default') as NavMenuVariant,
          openItem,
          setOpenItem,
        }}
      >
        <nav
          ref={setCombinedRef}
          data-slot="navigation-menu"
          data-variant={variant}
          onMouseLeave={() => setOpenItem(null)}
          className={cn(navigationMenuVariants({ variant }), className)}
          {...props}
        >
          {children}
        </nav>
      </NavigationMenuContext.Provider>
    )
  },
)
NavigationMenu.displayName = 'NavigationMenu'

const NavigationMenuList = React.forwardRef<
  HTMLUListElement,
  React.HTMLAttributes<HTMLUListElement>
>(({ className, ...props }, ref) => (
  <ul
    ref={ref}
    data-slot="navigation-menu-list"
    className={cn(
      'flex flex-1 list-none items-center justify-center gap-1.5',
      className,
    )}
    {...props}
  />
))
NavigationMenuList.displayName = 'NavigationMenuList'

const NavigationMenuItem = React.forwardRef<
  HTMLLIElement,
  React.LiHTMLAttributes<HTMLLIElement> & { value?: string }
>(({ className, value, onMouseEnter, ...props }, ref) => {
  const autoId = React.useId()
  const itemId = value ?? autoId
  const { setOpenItem } = useNavigationMenu()

  return (
    <NavigationItemContext.Provider value={itemId}>
      <li
        ref={ref}
        data-slot="navigation-menu-item"
        onMouseEnter={(e) => {
          setOpenItem(itemId)
          onMouseEnter?.(e)
        }}
        className={cn('relative', className)}
        {...props}
      />
    </NavigationItemContext.Provider>
  )
})
NavigationMenuItem.displayName = 'NavigationMenuItem'

const NavigationMenuTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, children, onClick, ...props }, ref) => {
  const { variant, openItem, setOpenItem } = useNavigationMenu()
  const itemId = React.useContext(NavigationItemContext)
  const isOpen = openItem === itemId

  return (
    <button
      ref={ref}
      type="button"
      data-slot="navigation-menu-trigger"
      data-state={isOpen ? 'open' : 'closed'}
      aria-expanded={isOpen}
      onClick={(e) => {
        setOpenItem(isOpen ? null : itemId)
        onClick?.(e)
      }}
      className={cn(navigationMenuTriggerVariants({ variant }), className)}
      {...props}
    >
      {children}
      <ChevronDown
        aria-hidden="true"
        className={cn(
          'size-3.5 transition-transform duration-200',
          isOpen && 'rotate-180',
        )}
      />
    </button>
  )
})
NavigationMenuTrigger.displayName = 'NavigationMenuTrigger'

const NavigationMenuContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { variant, openItem } = useNavigationMenu()
  const itemId = React.useContext(NavigationItemContext)
  if (openItem !== itemId) return null

  return (
    <div
      ref={ref}
      data-slot="navigation-menu-content"
      data-state="open"
      className={cn(navigationMenuContentVariants({ variant }), className)}
      {...props}
    />
  )
})
NavigationMenuContent.displayName = 'NavigationMenuContent'

const NavigationMenuLink = React.forwardRef<
  HTMLAnchorElement,
  React.AnchorHTMLAttributes<HTMLAnchorElement> & { asChild?: boolean }
>(({ className, asChild = false, onClick, ...props }, ref) => {
  const { variant, setOpenItem } = useNavigationMenu()
  const Comp = asChild ? Slot : 'a'

  return (
    <Comp
      ref={ref}
      data-slot="navigation-menu-link"
      onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
        setOpenItem(null)
        onClick?.(e)
      }}
      className={cn(
        'block select-none rounded-lg px-3 py-2 text-sm leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground',
        (variant === 'retro' || variant === 'cyberpunk') && 'rounded-none',
        className,
      )}
      {...props}
    />
  )
})
NavigationMenuLink.displayName = 'NavigationMenuLink'

export {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
  navigationMenuTriggerVariants,
  navigationMenuContentVariants,
}
