# Theme Presets & Component Templates

Reference recipes verified across 35+ components in `packages/ui/src/components/` (`button.tsx`, `card.tsx`, `input.tsx`, `select.tsx`, `switch.tsx`, `slider.tsx`, `badge.tsx`, `alert.tsx`, `progress.tsx`, `dialog.tsx`, `sheet.tsx`, `drawer.tsx`, `popover.tsx`, `tooltip.tsx`, `dropdown-menu.tsx`, `toast.tsx`, `combobox.tsx`, `tabs.tsx`, `table.tsx`, `bento-grid.tsx`, `spotlight-card.tsx`, `skeleton.tsx`, `accordion.tsx`, `border-beam.tsx`, `blur-fade.tsx`, `typing-animation.tsx`, `text-glitch.tsx`, `marquee.tsx`, `number-ticker.tsx`, `light-tunnel.tsx`, `web-threads.tsx`, `scanner.tsx`).

---

## 1. Signature Aesthetic Variant Recipes (`tailwind-variants`)

### Core 5-Preset Visual Language
- **`default`**: Semantic tokens (`bg-card border-border text-card-foreground` or `bg-background border-input text-foreground`), `shadow-sm`.
- **`glass`**: Translucent frosted surface (`bg-card/75 dark:bg-zinc-900/60 backdrop-blur-md border border-border/80` or `border-black/10 dark:border-white/10`), `shadow-md` / `shadow-lg`.
- **`glow`**: Purple-tinted ambient radiance (`border-primary/35` or `border-purple-500/30`, `shadow-[0_0_20px_rgba(168,85,247,0.15)] hover:shadow-[0_0_30px_rgba(168,85,247,0.28)]`).
- **`retro`**: Neo-brutalist crisp geometry (`rounded-none border-2 border-foreground bg-background text-foreground shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]`, `3px` on compact controls like `button`/`input`/`select`, `2px` on `badge`/`switch`).
- **`cyberpunk`**: Matrix terminal aesthetic (`rounded-none font-mono border border-emerald-500/60 bg-card` or `bg-emerald-950/20 dark:bg-black text-emerald-600 dark:text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.15)]`).

### Container / Surface Template (`Card`, `BentoCard`, `Dialog`, `Table`, `Popover`)
```ts
variant: {
  default: 'bg-card border-border text-card-foreground shadow-sm',
  glass:
    'bg-card/75 dark:bg-zinc-900/60 backdrop-blur-md border border-border/80 text-card-foreground shadow-md',
  glow:
    'bg-card/85 border border-primary/35 text-card-foreground shadow-[0_0_20px_rgba(168,85,247,0.15)] hover:border-primary/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.25)]',
  retro:
    'border-2 border-foreground bg-background text-foreground shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] rounded-none',
  cyberpunk:
    'bg-card border border-emerald-500/60 dark:border-emerald-500/50 text-card-foreground shadow-[0_0_15px_rgba(16,185,129,0.15)] rounded-none font-mono',
}
```

### Multi-Axis `compoundVariants` (e.g., `Drawer` / `Toast`)
When `side` or `position` interacts with `variant` (for instance `retro` keeping `rounded-none` while `default`/`glass`/`glow` get directional `rounded-t-2xl`), use `compoundVariants`:
```ts
compoundVariants: [
  {
    side: 'bottom',
    variant: ['default', 'glass', 'glow'],
    class: 'border-t rounded-t-2xl',
  },
]
```

### Interactive Spotlight (`glow` / `liquid-glass` / `SpotlightCard`)
Track `--mouse-x` and `--mouse-y` on `onMouseMove`, and layer content with `relative z-10` above `before:` / `after:` pseudo-elements:
```ts
const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`)
  onMouseMove?.(e)
}
```

---

## 2. Semantic Tokens (`packages/ui/src/styles/tokens.css`)

Always prefer semantic theme variables over raw colors for default surfaces and text:
- **Surfaces**: `bg-background`, `bg-card`, `bg-popover`, `bg-muted`, `bg-accent`
- **Text**: `text-foreground`, `text-card-foreground`, `text-popover-foreground`, `text-muted-foreground`, `text-accent-foreground`
- **Actions**: `bg-primary`, `text-primary-foreground`, `bg-secondary`, `text-secondary-foreground`, `bg-destructive`, `text-destructive-foreground`
- **Borders & Focus**: `border-border`, `border-input`, `focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50`
- **Motion Utilities**: `animate-fade-in`, `animate-fade-out`, `animate-zoom-in`, `animate-zoom-out`, `animate-accordion-down`, `animate-accordion-up`, `animate-slide-in-from-*`, `animate-marquee*`, `animate-shimmer`, `animate-shine`, `animate-progress`, `animate-text-glitch`, `animate-border-beam`

---

## 3. Category Templates & Key Patterns

### A. Compound UI Component with Variant Context + Merged Refs
```tsx
'use client'

import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'

const sampleVariants = tv({
  base: 'relative rounded-xl border transition-all duration-200',
  variants: {
    variant: {
      default: 'bg-card border-border text-card-foreground shadow-sm',
      glass: 'bg-card/75 dark:bg-zinc-900/60 backdrop-blur-md border-border/80 text-card-foreground shadow-md',
      glow: 'bg-card/85 border-primary/35 text-card-foreground shadow-[0_0_20px_rgba(168,85,247,0.15)]',
      retro: 'border-2 border-foreground bg-background text-foreground shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] rounded-none',
      cyberpunk: 'bg-card border border-emerald-500/60 text-card-foreground shadow-[0_0_15px_rgba(16,185,129,0.15)] rounded-none font-mono',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

interface SampleContextValue {
  variant?: VariantProps<typeof sampleVariants>['variant']
}

const SampleContext = React.createContext<SampleContextValue | undefined>(undefined)

function useSample() {
  const ctx = React.useContext(SampleContext)
  if (!ctx) {
    throw new Error('Sample compound components must be rendered inside <Sample />')
  }
  return ctx
}

export interface SampleProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof sampleVariants> {
  asChild?: boolean
}

const Sample = React.forwardRef<HTMLDivElement, SampleProps>(
  ({ className, variant = 'default', asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'div'
    return (
      <SampleContext.Provider value={{ variant }}>
        <Comp
          ref={ref}
          data-slot="sample"
          data-variant={variant}
          className={cn(sampleVariants({ variant }), className)}
          {...props}
        />
      </SampleContext.Provider>
    )
  },
)
Sample.displayName = 'Sample'

export { Sample, sampleVariants, useSample }
```

### B. Merging Internal `useRef` with Forwarded `ref` (`button.tsx`, `tabs.tsx`)
```ts
const internalRef = React.useRef<HTMLDivElement | null>(null)
const setRef = React.useCallback(
  (node: HTMLDivElement | null) => {
    internalRef.current = node
    if (typeof ref === 'function') {
      ref(node)
    } else if (ref) {
      ;(ref as React.MutableRefObject<HTMLDivElement | null>).current = node
    }
  },
  [ref],
)
```

### C. Radix Modal Overlay Cleanup (`dialog.tsx`, `sheet.tsx`)
Modal Radix primitives (`@radix-ui/react-dialog`) can leave `data-scroll-locked` or `pointer-events: none` on `document.body` if unmounted mid-transition. Add both an unmount cleanup `useEffect` (checking `document.querySelectorAll('[role="dialog"][data-state="open"]').length === 0`) and an `onCloseAutoFocus` reset.

### D. Motion Animation Component (`blur-fade.tsx`, `typing-animation.tsx`, `number-ticker.tsx`)
- Import from `'motion/react'` (`motion`, `AnimatePresence`, `useInView`, `useMotionValue`, `useSpring`, `type MotionProps`, `type Variants`).
- Support `startOnView` / `inView` (default `true` or `false` per effect) with `{ once: true, margin: ... }`.
- When rendering dynamic tag names (`as?: 'span' | 'h1' | 'p' | ...`), map from an explicit `motionElements` lookup object rather than `motion[as]` so TypeScript and tree-shaking stay clean.
- Always clear `setTimeout` / listeners in `useEffect` cleanup.

### E. CSS Variable-Driven Effects (`text-glitch.tsx`, `marquee.tsx`, `border-beam.tsx`)
- Pass dynamic timing/colors via CSS custom properties (`'--duration': `${duration}s``, `'--gap': gap`, `'--color-from': colorFrom`) cast as `React.CSSProperties`.
- Consume those variables in Tailwind classes (`animate-marquee`, `animate-text-glitch`, `animate-[border-beam_var(--duration)_infinite_linear]`) backed by `@keyframes` in `packages/ui/src/styles/tokens.css` and `apps/docs/src/app/globals.css`.

### F. WebGL Background Component (`ogl` — `light-tunnel.tsx`, `web-threads.tsx`, `scanner.tsx`)
- Use `#version 300 es` GLSL vertex/fragment shaders with `Renderer`, `Program`, `Mesh`, `Triangle` from `'ogl'`.
- Convert hex color props with `hexToRgb(hex)` into `[r, g, b]` (`0..1`).
- Keep **two separate `useEffect`s**:
  1. Init effect (`[]`): creates `Renderer`, `Program` (initial uniforms), `Triangle`, `Mesh`, attaches `webglcontextlost` / `webglcontextrestored`, `ResizeObserver`, pointer listeners, `requestAnimationFrame` loop, and full cleanup on unmount.
  2. Sync effect (`[...props]`): mutates `programRef.current.uniforms.*.value` in-place so slider/customizer updates run at 60fps without recreating the WebGL context.
- Render `<div ref={containerRef} className={cn('relative h-full w-full overflow-hidden', className)} />` and export both named (`export const MyBg`) and default (`export default MyBg`).

### G. Application Blocks (`apps/docs/src/components/blocks/<blockName>/`)
- Place entry point at `apps/docs/src/components/blocks/<blockName>/page.tsx` and subviews under `components/` (or sibling `.tsx` files).
- Import UI primitives via `'@/components/ui/<name>'` (never `'vibe-ui'` or `'../../../packages/ui'`) so `packages/registry/src/index.ts` automatically detects every `registryDependency` and end users can copy/install the block via `vibe-ui-kit add <blockName>`.
