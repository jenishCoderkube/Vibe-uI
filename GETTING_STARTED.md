# Getting Started with Vibe UI 🌟

Welcome to **Vibe UI**! This guide walks you through integrating our premium, themed component library into your React & Tailwind CSS project.

---

> [!WARNING]
> **Important Notice:** Do **not** run `npm i vibe-ui`. The `vibe-ui` package on npm is an unrelated package. Vibe UI is a copy-and-paste component system powered by the official CLI: **`npx vibe-ui-kit`**.

## Prerequisites

Before initializing Vibe UI, make sure your project meets the following setup requirements:

- **Framework**: React 18+ (Next.js, Vite, etc.)
- **Styling**: Tailwind CSS (v4 is recommended, but v3 is fully supported)
- **Language**: TypeScript or JavaScript
- **Import Alias**: `@/*` mapped to `./src/*` (or `./*`)

---

## Installation Steps

### Step 1: Initialize Vibe UI

Open your project terminal and run the initializer command:

```bash
npx vibe-ui-kit init
```

#### What this does:

1. **Detects Language & Structure**: Identifies if your project uses TypeScript/JavaScript and maps your project paths (e.g. detects if you use `/src`).
2. **Creates Utilities**: Generates a helper file (`lib/utils.ts` or `lib/utils.js`) containing the `cn` utility function.
3. **Configures Tailwind Theme**: Appends our premium custom design tokens, CSS variables, and glassmorphic presets inside your global stylesheet (e.g., `globals.css` or `index.css`).
4. **Installs Peer Dependencies**: Automatically detects your package manager (`npm`, `pnpm`, `yarn`, or `bun`) and prompts you to install:
   - `clsx`
   - `tailwind-merge`
   - `tailwind-variants`
   - `@radix-ui/react-slot`
   - `lucide-react`

> [!TIP]
> Skip interactive prompts with `--yes`, or apply a custom design system exported from `/create` (`--preset v...` or a named style like `glass`, `glow`, `retro`, `cyberpunk`):
>
> ```bash
> npx vibe-ui-kit init --yes --preset glass
> ```

---

### Step 2: Add Components

Once initialized, you can add components to your project on-demand using the `add` command:

```bash
npx vibe-ui-kit add [component-name]
```

For example, to install the **Button**, **Switch**, and **Badge** components, run:

```bash
npx vibe-ui-kit add button switch badge
```

#### What this does:

- Downloads the latest source code from the Vibe UI registry.
- Places components directly into your local directory (e.g. `src/components/ui/`).
- Automatically resolves and installs any unique subcomponent dependencies or package-level requirements.

---

### Step 3: Usage & Theme Presets

Because Vibe UI components are written directly into your project's component folders, you can import and use them like standard components:

```tsx
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'

export default function Home() {
  return (
    <div className="flex flex-col gap-4 p-8 items-center bg-zinc-950 min-h-screen text-white">
      {/* 1. Glassmorphic Style */}
      <Button variant="glass">Glass Button</Button>

      {/* 2. Neon Glow Style */}
      <Switch variant="glow" defaultChecked />

      {/* 3. Retro Brutalist Style */}
      <Badge variant="retro">Retro Badge</Badge>

      {/* 4. Default / Minimalist Style */}
      <Button variant="default">Minimal Button</Button>
    </div>
  )
}
```

---

## Customizing Color Themes

The components are bound to your Tailwind CSS variables (`--primary`, `--radius`, `--chart-1..5`, and `--font-sans`). You can generate a custom OKLCH theme visually in the **`/create` Design System Builder**, copy its `--preset` code, and install it cleanly:

```bash
npx vibe-ui-kit init --preset <your-preset-code>
```

Or configure your CSS tokens directly inside `globals.css`:

```css
@theme inline {
  --color-primary: var(--primary);
  --radius-lg: var(--radius);
}
```

Enjoy building beautiful interfaces with Vibe UI! 🚀
