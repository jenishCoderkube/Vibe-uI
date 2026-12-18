---
name: vibe-ui-component
description: >-
  End-to-end blueprint for designing, structuring, styling, testing, registering,
  and documenting Vibe UI components, animations, WebGL backgrounds, and blocks.
  Use whenever the user asks to create, scaffold, refactor, or add a new component
  to Vibe UI so every design token, aesthetic variant, export, test, registry entry,
  and docs page follows the exact repository conventions.
---

# Vibe UI Component Authoring Guide

Follow this blueprint whenever building or updating a component in Vibe UI (grounded in 35+ existing components across UI primitives, forms, overlays, data/layout, Motion animations, OGL WebGL shaders, and application blocks) so every file stays consistent and passes CI (`pnpm test`, `pnpm lint`, `pnpm build`).

## Core Design Principles

1. **Copy-and-Paste First**: Every file in `packages/ui/src/components/<name>.tsx` is distributed verbatim via `vibe-ui-kit add <name>`. Keep each component self-contained in one `.tsx` file. Import `cn` from `'../lib/utils'` and sibling components via `'./<name>'` (blocks under `apps/docs/src/components/blocks/` use `'@/components/ui/<name>'`).
2. **Multi-Aesthetic Variants (`tailwind-variants`)**: Define styling with `tv()` and `VariantProps<typeof ...>`.
   - Standard themed preset set: `default`, `glass`, `glow`, `retro`, `cyberpunk`.
   - Use `compoundVariants` in `tv()` when two variant axes interact (e.g., `side` + `variant` in `drawer.tsx`).
   - Simple utility primitives (e.g., `checkbox.tsx`) may omit `tv()` if single-style, while themed/interactive components provide the preset variants.
3. **Variant Propagation & Dual-Mode Composition**:
   - Compound components (`Select`, `Table`, `Tabs`, `Combobox`, `Carousel`) should accept `variant` on the Root and propagate it to subcomponents via React Context (`<Name>VariantContext` or `<Name>Context`), with a `use<Name>()` hook that throws a clear contextual error outside the provider.
   - Support controlled + uncontrolled state (`const active = value !== undefined ? value : localValue`) when stateful.
   - Where helpful, support both declarative props mode and compound `children` mode (like `Combobox` and `Tooltip`).
4. **Accessibility, Slots & Cleanup**:
   - Wrap `@radix-ui/react-*` primitives for interactive/overlay components (`dialog`, `select`, `sheet`, `popover`, `tooltip`, `dropdown-menu`, `toast`, `accordion`, `slider`, `switch`, `progress`).
   - Use `@radix-ui/react-slot` (`asChild?: boolean`) on layout/trigger elements.
   - Attach `data-slot="<kebab-case-name>"` on root and sub-parts (and `data-variant={variant}` where useful).
   - For Radix modal overlays (`DialogContent`, `SheetContent`), clean up `document.body.style.pointerEvents`, `document.body.style.overflow`, and `data-scroll-locked` on unmount and in `onCloseAutoFocus`.
   - For form inputs, honor both `error` prop and `aria-invalid` (`const isInvalid = error || props['aria-invalid']`) so React Hook Form `<FormControl>` integrates seamlessly.
5. **MDX & Playground Resilience**:
   - Coerce numeric or array props that may arrive as strings from MDX/Playground (`typeof v === 'string' ? parseFloat(v) : v` as in `progress.tsx` / `slider.tsx`, or string-list parsing in `accordion.tsx`).
   - Strip stray MDX `<p>` wrappers inside compound Radix roots when needed (`[&>p]:hidden`).
6. **Tailwind v3 & v4 Compatibility**: Use semantic CSS tokens (`bg-background`, `text-foreground`, `bg-card`, `text-card-foreground`, `border-border`, `border-input`, `bg-primary`, `text-muted-foreground`, `ring-ring`) rather than hardcoded base colors. Keep keyframes/`--animate-*` synced in both `packages/ui/src/styles/tokens.css` and `apps/docs/src/app/globals.css` (or use a singleton SSR-safe `<style>` injector like `skeleton.tsx` only when strictly self-contained).
7. **Client Boundary**: Place `'use client'` at line 1 whenever using hooks, state, event handlers, browser APIs, Motion, Radix interactive primitives, or OGL/WebGL.

---

## Component Structure Standard

Order declarations inside `packages/ui/src/components/<name>.tsx` consistently:

1. `'use client'` directive (if needed)
2. Imports: `React`, external libraries (`@radix-ui/*`, `lucide-react`, `motion/react`, `ogl`, `tailwind-variants`), then `import { cn } from '../lib/utils'` and any `./<sibling>`
3. Variant definition (`const <name>Variants = tv({ base, variants, compoundVariants?, defaultVariants })`)
4. Context + `use<Name>()` hook (if compound)
5. Exported TypeScript `interface <Name>Props` extending native HTML or `React.ComponentPropsWithoutRef<typeof Primitive>` + `VariantProps<typeof ...>` (plus `asChild?: boolean` if supported)
6. `React.forwardRef` implementation(s) with `data-slot="..."`, merged refs callback if internal `useRef` is also needed, and `className={cn(<name>Variants({ variant, ... }), className)}`
7. `.displayName = '<Name>'` (or `Primitive.Part.displayName`) on every `forwardRef` component
8. Named exports for all components, subcomponents, and `*Variants` (WebGL backgrounds also include `export default <Name>`)

For exact preset recipes, CSS tokens, and category templates (UI primitive, Radix wrapper, Motion animation, OGL WebGL background, Application Block), read [Theme Presets & Component Templates](./references/theme-presets.md).

---

## Step-by-Step Creation Workflow

### Step 1: Choose Category & Naming
- **kebab-case** for filenames and registry keys (`my-component.tsx`) and **PascalCase** for exported symbols (`MyComponent`, `MyComponentHeader`, `myComponentVariants`).
- Category: `components` (default), `animations` (Motion/text effects), `backgrounds` (OGL/WebGL shaders), or `blocks` (multi-file templates under `apps/docs/src/components/blocks/<name>/page.tsx`).

### Step 2: Implement Component Source
- Create `packages/ui/src/components/<name>.tsx` (or `apps/docs/src/components/blocks/<name>/page.tsx` for blocks).
- If adding new `@keyframes` or `--animate-*` utilities, add them to **all three**:
  - `packages/ui/src/styles/tokens.css`
  - `apps/docs/src/app/globals.css`
  - `packages/registry/src/css-presets.ts` (`COMPONENT_CSS_MAP` so CLI `add` auto-injects them via `cssVars`/`css`)
- If the component is a WebGL shader (`ogl`), separate WebGL context initialization from reactive uniform updates into two `useEffect`s, and handle `ResizeObserver`, `webglcontextlost`/`webglcontextrestored`, and `cancelAnimationFrame` cleanup.

### Step 3: Export from `packages/ui`
- Re-export from `packages/ui/src/index.ts`:
  ```ts
  export * from './components/<name>'
  ```
- If a new npm dependency was added, add it to `packages/ui/package.json` (`dependencies`) and `apps/docs/package.json` if used directly in docs.

### Step 4: Write Unit Tests (Vitest + Testing Library)
- Create `packages/ui/src/components/__tests__/<name>.test.tsx` (note JSDOM mocks in `packages/ui/src/test/setup.ts` already cover `ResizeObserver`, `IntersectionObserver`, `matchMedia`, pointer capture, and `scrollIntoView`).
- Cover:
  1. Default rendering and children/content assertions
  2. Aesthetic variant classes (`default`, `glass`, `glow`, `retro`, `cyberpunk`) & size props
  3. Interactive behavior (`fireEvent` / `userEvent`, controlled & uncontrolled state, disabled state)
  4. `asChild` Slot rendering and `data-slot` attributes (if supported)
  5. Ref forwarding (`React.createRef`) where applicable

### Step 5: Register Category & Build Registry
- If the item belongs to `animations`, `backgrounds`, or `blocks`, add its slug to both `packages/cli/src/utils/categories.ts` and `packages/registry/src/css-presets.ts` (`components` is the default fallback).
- Run `pnpm --filter @vibe-ui/registry build` (or `pnpm build`) so `packages/registry/src/index.ts`:
  - Emits `apps/docs/public/registry/components/<name>.json` (with `type`, `title`, `cssVars`, `css`)
  - Updates `apps/docs/public/registry/index.json`, `apps/docs/public/registry.json`, `apps/docs/public/llms.txt`, and `apps/docs/public/mcp.json`
  - Runs `validateRegistry()` to verify zero broken transitive or relative imports.

### Step 6: Wire Up Documentation (`apps/docs`)
See [Docs & Registry Wiring Guide](./references/docs-and-registry.md) for exact templates and file sections:
1. **Demo component(s)**: Export `'use client'` demos in `apps/docs/src/components/new-components-demos.tsx` (or a dedicated `*-demo.tsx` file).
2. **MDX scope**: Import and register the component + demos in `apps/docs/src/app/docs/[[...slug]]/page.tsx` (both top-level imports and `MDXRemote` `components` map).
3. **Sidebar & Search**: Add the nav item (alphabetically within its section) to `apps/docs/src/config/docs.ts` and add an entry to `SEARCH_ITEMS` in `apps/docs/src/components/search.tsx`.
4. **MDX Page**: Create `apps/docs/src/content/docs/<category>/<name>.mdx` with `# Title`, `<ComponentPreview>`, `<Installation name="<name>" />` (auto-loads live source & deps from registry JSON!), preset/feature examples, `## Component Concept`, and `## Props` (`<PropsTable>` / `<PropRow>`). Never use `## API Reference`.

---

## Verification Checklist

Run from the repo root (`e:\Vibe-uI`) after completing all steps and confirm 0 errors:

1. `pnpm test` — Vitest suites across `ui`, `cli`, `docs` + `@vibe-ui/registry` validation
2. `pnpm lint` — ESLint across all workspaces (0 errors, 0 warnings)
3. `pnpm build` — Registry compilation + CLI TypeScript build + Next.js production build
4. `pnpm format` — Prettier formatting across workspace files
