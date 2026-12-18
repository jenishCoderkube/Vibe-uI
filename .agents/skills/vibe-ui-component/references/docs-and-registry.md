# Docs & Registry Wiring Guide

Every new component must be wired into the registry and the `apps/docs` Next.js site so CLI installs (`vibe-ui-kit add <name>`) and documentation routes work cleanly.

---

## 1. Package Exports & Registry Rules

1. **`packages/ui/src/index.ts`**:
   Add `export * from './components/<name>'` (and any new hooks/types if applicable).
2. **`packages/cli/src/utils/categories.ts` & `packages/registry/src/css-presets.ts`**:
   Add `<name>` to `animations`, `backgrounds`, or `blocks` in both files if it is not a standard UI primitive (`components` is the fallback). Add any component-specific `--animate-*` / `@keyframes` entries to `COMPONENT_CSS_MAP` in `packages/registry/src/css-presets.ts` so `vibe-ui-kit add <name>` injects them automatically.
3. **`packages/registry/src/index.ts` rules**:
   - Scans `packages/ui/src/components/*.tsx` automatically.
   - Detects npm deps from `from '<pkg>'` imports (ignoring `react`, `react-dom`, and relative paths).
   - Detects `registryDependencies` from `from './<comp>'` imports (excluding `./utils` and self). **Do not** import from `../` other than `../lib/utils` (or `../hooks/use-mobile` handled specially for `sidebar`), otherwise `validateRegistry()` will fail.
   - Run `pnpm --filter @vibe-ui/registry build` to regenerate `apps/docs/public/registry/`, `registry.json`, `llms.txt`, and `mcp.json`, and validate the dependency graph.

---

## 2. Docs Site Wiring (`apps/docs`)

1. **Demo Components (`apps/docs/src/components/new-components-demos.tsx`)**:
   - Export `'use client'` demo components (e.g., `<Name>DemoBasic`, `<Name>DemoPresets`, `<Name>DemoRealWorld`) importing from `'vibe-ui'`.
   - **2x2 Aesthetic Presets Grid Rule**: Always lay out `<Name>DemoPresets` in a balanced **2-column grid (2 left, 2 right)** on desktop (`className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl"`) displaying `glass`, `glow`, `retro`, and `cyberpunk` inside labeled cards — never stack all 4 vertically in one narrow column.
   - **Full-Box Background Preview Rule**: For full-bleed `backgrounds` components (`dot-pattern`, `grid-pattern`, `particles`, `meteors`, WebGL shaders), always pass `<ComponentPreview noPadding>` and size the demo root as full-bleed (`relative flex h-[360px] sm:h-[420px] w-full items-center justify-center overflow-hidden`) without an inner `max-w-*`, `border`, or `rounded-xl` box inside the preview frame.
   - Include at least one interactive `<Name>DemoRealWorld` example alongside the basic preview and presets grid.
2. **MDX Provider Map (`apps/docs/src/app/docs/[[...slug]]/page.tsx`)**:
   - Import the new component exports from `'vibe-ui'` and the demo components from `'../../../components/new-components-demos'`.
   - Add all of them to the `components` object passed into `<MDXRemote>`.
3. **Sidebar Navigation (`apps/docs/src/config/docs.ts`)**:
   - Add `{ title: '<Title>', href: '/docs/<category>/<name>', isNew: true }` in alphabetical order under the matching section (`Components`, `Animations`, `Backgrounds`, or `Blocks`).
4. **Search Index (`apps/docs/src/components/search.tsx`)**:
   - Add `{ title: '<Title>', category: 'Components', href: '/docs/<category>/<name>' }` (or `'Blocks'`) to `SEARCH_ITEMS`.

---

## 3. MDX Documentation Page Template

Create `apps/docs/src/content/docs/<category>/<name>.mdx` (where `<category>` is `components`, `animations`, `backgrounds`, or `blocks`):

```mdx
# Component Title

Concise 1-2 sentence description of what the component does and its primary use cases.

## Preview

<ComponentPreview>
  <MyComponentDemoBasic />

```tsx
import { MyComponent } from '@/components/ui/my-component'

export default function MyComponentDemo() {
  return <MyComponent>Example</MyComponent>
}
```

</ComponentPreview>

<Installation name="my-component" />

## Aesthetic Presets

<ComponentPreview>
  <MyComponentDemoPresets />

```tsx
// Minimal usage snippet showing 2x2 grid: glass, glow, retro, cyberpunk
```

</ComponentPreview>

## Real-World Examples

<ComponentPreview>
  <MyComponentDemoRealWorld />

```tsx
// Practical production composition example
```

</ComponentPreview>

## Component Concept

Briefly explain the underlying composition pattern, variant propagation, or runtime behavior (use `## Block Concept` for multi-file blocks).

## Props

### MyComponent

<PropsTable>
  <PropRow
    prop="variant"
    type="'default' | 'glass' | 'glow' | 'retro' | 'cyberpunk'"
    default="'default'"
    description="The visual aesthetic preset applied to the component."
  />
  <PropRow
    prop="asChild"
    type="boolean"
    default="false"
    description="Merge props onto the immediate child element via Radix Slot."
  />
</PropsTable>
```

> **Note**: `<Installation name="..." />` automatically resolves live component source code, `npmDeps`, and `vibeDeps` from `apps/docs/public/registry/components/<name>.json` via `apps/docs/src/lib/registry-source.ts` (rewriting `../lib/utils` to `@/lib/utils`), so you never need to duplicate component source code inside `.mdx` files.
