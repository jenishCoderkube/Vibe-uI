'use client'

import * as React from 'react'
import {
  Sparkles,
  Rocket,
  ShieldCheck,
  Terminal as TerminalIcon,
  FolderGit2,
  Cpu,
  ArrowRight,
  Lock,
  Bell,
} from 'lucide-react'
import {
  NativeSelect,
  NativeSelectOption,
  NativeSelectOptGroup,
  Safari,
  Iphone,
  Tree,
  Folder,
  File,
  CollapseButton,
  type TreeViewElement,
  MagicCard,
  ShimmerButton,
  ShineBorder,
  Particles,
  Meteors,
  Badge,
  Button,
} from 'vibe-ui'

const PRESET_LIST = [
  { key: 'glass', label: 'Glass', color: 'text-sky-500' },
  { key: 'glow', label: 'Glow', color: 'text-primary' },
  { key: 'retro', label: 'Retro', color: 'text-foreground' },
  { key: 'cyberpunk', label: 'Cyberpunk', color: 'text-emerald-500 font-mono' },
] as const

/* -------------------------------------------------------------------------- */
/* Native Select                                                              */
/* -------------------------------------------------------------------------- */

export function NativeSelectBasicDemo() {
  return (
    <div className="flex flex-col items-center gap-3 w-full max-w-xs">
      <NativeSelect defaultValue="next" className="w-60">
        <NativeSelectOptGroup label="Meta Frameworks">
          <NativeSelectOption value="next">Next.js App Router</NativeSelectOption>
          <NativeSelectOption value="remix">React Router v7</NativeSelectOption>
        </NativeSelectOptGroup>
        <NativeSelectOptGroup label="SPA Bundlers">
          <NativeSelectOption value="vite">Vite + React</NativeSelectOption>
          <NativeSelectOption value="astro">Astro Islands</NativeSelectOption>
        </NativeSelectOptGroup>
      </NativeSelect>
    </div>
  )
}

export function NativeSelectPresetsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      {PRESET_LIST.map((p) => (
        <div
          key={p.key}
          className="rounded-xl border border-border/70 bg-card/50 p-4 space-y-2 text-left"
        >
          <span className={`text-[10px] font-bold uppercase tracking-wider ${p.color}`}>
            {p.label}
          </span>
          <NativeSelect variant={p.key} defaultValue="us-east" className="w-full">
            <NativeSelectOption value="us-east">us-east-1 (N. Virginia)</NativeSelectOption>
            <NativeSelectOption value="eu-west">eu-west-1 (Ireland)</NativeSelectOption>
            <NativeSelectOption value="ap-south">ap-south-1 (Mumbai)</NativeSelectOption>
          </NativeSelect>
        </div>
      ))}
    </div>
  )
}

export function NativeSelectRealWorldDemo() {
  const [region, setRegion] = React.useState('us-east-1')
  const [tier, setTier] = React.useState('pro')

  return (
    <div className="w-full max-w-md rounded-xl border border-border bg-card p-5 space-y-4 text-left shadow-xs">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-semibold">Deployment Target</h4>
          <p className="text-xs text-muted-foreground">
            Native select inherits OS accessibility &amp; mobile pickers.
          </p>
        </div>
        <Badge variant="outline" className="font-mono text-[10px]">
          {region}
        </Badge>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <label className="text-xs font-medium">Compute Region</label>
          <NativeSelect
            size="sm"
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="w-full"
          >
            <NativeSelectOption value="us-east-1">Virginia (us-east-1)</NativeSelectOption>
            <NativeSelectOption value="eu-central-1">Frankfurt (eu-central-1)</NativeSelectOption>
            <NativeSelectOption value="ap-south-1">Mumbai (ap-south-1)</NativeSelectOption>
          </NativeSelect>
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-medium">Cluster Size</label>
          <NativeSelect
            size="sm"
            value={tier}
            onChange={(e) => setTier(e.target.value)}
            className="w-full"
          >
            <NativeSelectOption value="starter">Starter (2 vCPU)</NativeSelectOption>
            <NativeSelectOption value="pro">Production (8 vCPU)</NativeSelectOption>
            <NativeSelectOption value="edge">Edge Global</NativeSelectOption>
          </NativeSelect>
        </div>
      </div>
      <div className="rounded-lg bg-muted/50 px-3 py-2 text-xs text-muted-foreground flex items-center justify-between">
        <span>Active target</span>
        <span className="font-mono text-foreground">
          {region} · {tier}
        </span>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Safari                                                                     */
/* -------------------------------------------------------------------------- */

export function SafariBasicDemo() {
  return (
    <div className="w-full max-w-2xl">
      <Safari url="vibe-ui.dev/create">
        <div className="h-full w-full p-6 flex flex-col justify-between bg-gradient-to-br from-background via-muted/40 to-primary/10 text-left">
          <div className="flex items-center justify-between">
            <Badge variant="glow">Vibe UI v2.4</Badge>
            <span className="text-xs font-mono text-muted-foreground">
              120+ primitives ready
            </span>
          </div>
          <div className="space-y-2 max-w-md">
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight">
              Design Systems at Warp Speed
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Compose copy-paste React components with live aesthetic presets and
              OKLCH token synchronization.
            </p>
          </div>
          <div className="flex gap-2">
            <Button size="sm">Explore Components</Button>
            <Button size="sm" variant="outline">
              CLI Setup
            </Button>
          </div>
        </div>
      </Safari>
    </div>
  )
}

export function SafariPresetsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      {PRESET_LIST.map((p) => (
        <div
          key={p.key}
          className="rounded-xl border border-border/70 bg-card/50 p-4 space-y-2 text-left"
        >
          <span className={`text-[10px] font-bold uppercase tracking-wider ${p.color}`}>
            {p.label}
          </span>
          <Safari variant={p.key} url={`preview.${p.key}.dev`} mode="simple">
            <div className="h-full w-full p-4 flex flex-col justify-center items-center text-center gap-1">
              <span className="text-xs font-semibold">{p.label} Browser Chrome</span>
              <span className="text-[11px] text-muted-foreground">
                Isolated SVG mask per instance
              </span>
            </div>
          </Safari>
        </div>
      ))}
    </div>
  )
}

export function SafariRealWorldDemo() {
  const [url, setUrl] = React.useState('analytics.acme.dev/overview')
  const [mode, setMode] = React.useState<'default' | 'simple'>('default')

  return (
    <div className="w-full max-w-2xl space-y-3 text-left">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <Button
            size="sm"
            variant={mode === 'default' ? 'default' : 'outline'}
            onClick={() => setMode('default')}
          >
            Full Toolbar
          </Button>
          <Button
            size="sm"
            variant={mode === 'simple' ? 'default' : 'outline'}
            onClick={() => setMode('simple')}
          >
            Simple Toolbar
          </Button>
        </div>
        <div className="flex gap-1.5">
          {['analytics.acme.dev/overview', 'billing.acme.dev/plans'].map((u) => (
            <Button
              key={u}
              size="sm"
              variant={url === u ? 'secondary' : 'ghost'}
              onClick={() => setUrl(u)}
            >
              {u.split('/')[1]}
            </Button>
          ))}
        </div>
      </div>

      <Safari url={url} mode={mode} variant="glass">
        <div className="h-full w-full p-5 grid grid-cols-3 gap-3 bg-background">
          {[
            { k: 'MRR', v: '$48,920', d: '+18.2%' },
            { k: 'Active Users', v: '12,480', d: '+6.4%' },
            { k: 'P95 Latency', v: '38 ms', d: '-11.0%' },
          ].map((stat) => (
            <div
              key={stat.k}
              className="rounded-lg border border-border bg-card p-3 flex flex-col justify-between"
            >
              <span className="text-[11px] text-muted-foreground">{stat.k}</span>
              <span className="text-lg font-bold tracking-tight">{stat.v}</span>
              <span className="text-[11px] text-emerald-500 font-medium">
                {stat.d}
              </span>
            </div>
          ))}
        </div>
      </Safari>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Iphone                                                                     */
/* -------------------------------------------------------------------------- */

export function IphoneBasicDemo() {
  return (
    <div className="w-56 mx-auto">
      <Iphone>
        <div className="h-full w-full pt-14 px-4 pb-6 flex flex-col justify-between bg-gradient-to-b from-primary/10 via-background to-background text-left">
          <div className="space-y-2">
            <Badge variant="outline" className="text-[10px]">
              Live Wallet
            </Badge>
            <div className="text-2xl font-bold tracking-tight">$14,820.50</div>
            <div className="text-[11px] text-emerald-500">+4.8% this week</div>
          </div>
          <div className="space-y-2">
            <div className="rounded-xl border border-border bg-card p-3 text-xs">
              Cloud Compute · -$49.00
            </div>
            <div className="rounded-xl border border-border bg-card p-3 text-xs">
              Stripe Payout · +$1,240.00
            </div>
          </div>
        </div>
      </Iphone>
    </div>
  )
}

export function IphonePresetsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      {PRESET_LIST.map((p) => (
        <div
          key={p.key}
          className="rounded-xl border border-border/70 bg-card/50 p-4 flex flex-col items-center gap-3"
        >
          <span className={`self-start text-[10px] font-bold uppercase tracking-wider ${p.color}`}>
            {p.label}
          </span>
          <div className="w-44">
            <Iphone variant={p.key}>
              <div className="h-full w-full pt-14 px-4 flex flex-col items-center justify-center text-center gap-2">
                <Sparkles className="size-5 text-primary" />
                <span className="text-xs font-semibold">{p.label} Device</span>
                <span className="text-[10px] text-muted-foreground">
                  Dynamic Island Chassis
                </span>
              </div>
            </Iphone>
          </div>
        </div>
      ))}
    </div>
  )
}

export function IphoneRealWorldDemo() {
  const [notify, setNotify] = React.useState(true)

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6 w-full max-w-xl justify-center">
      <div className="w-52 shrink-0">
        <Iphone variant="glow">
          <div className="h-full w-full pt-16 px-4 pb-6 flex flex-col justify-between bg-background text-left">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold">Security Vault</span>
                <Lock className="size-3.5 text-primary" />
              </div>
              <div className="rounded-xl border border-border bg-card p-3 space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-medium">
                  <Bell className="size-3.5 text-primary" />
                  <span>Push Approvals</span>
                </div>
                <p className="text-[11px] text-muted-foreground">
                  {notify ? 'Active on iPhone 16 Pro' : 'Alerts paused'}
                </p>
              </div>
            </div>
            <Button
              size="sm"
              className="w-full"
              onClick={() => setNotify((v) => !v)}
            >
              {notify ? 'Pause Alerts' : 'Enable Alerts'}
            </Button>
          </div>
        </Iphone>
      </div>
      <div className="text-left space-y-2 max-w-xs">
        <h4 className="text-sm font-semibold">Interactive Mobile Preview</h4>
        <p className="text-xs text-muted-foreground">
          Pass custom React layouts directly as children inside the Dynamic Island
          screen mask or supply static image/video URLs via <code className="text-foreground">src</code>{' '}
          or <code className="text-foreground">videoSrc</code>.
        </p>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* File Tree                                                                  */
/* -------------------------------------------------------------------------- */

const DEMO_TREE_ELEMENTS: TreeViewElement[] = [
  {
    id: 'src',
    name: 'src',
    children: [
      {
        id: 'app',
        name: 'app',
        children: [
          { id: 'layout.tsx', name: 'layout.tsx' },
          { id: 'page.tsx', name: 'page.tsx' },
        ],
      },
      {
        id: 'components',
        name: 'components',
        children: [
          { id: 'button.tsx', name: 'button.tsx' },
          { id: 'magic-card.tsx', name: 'magic-card.tsx' },
        ],
      },
    ],
  },
  { id: 'package.json', name: 'package.json' },
]

export function FileTreeBasicDemo() {
  return (
    <div className="relative h-64 w-full max-w-xs text-left">
      <Tree
        initialSelectedId="page.tsx"
        initialExpandedItems={['src', 'app', 'components']}
        elements={DEMO_TREE_ELEMENTS}
      />
    </div>
  )
}

export function FileTreePresetsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      {PRESET_LIST.map((p) => (
        <div
          key={p.key}
          className="rounded-xl border border-border/70 bg-card/50 p-4 space-y-2 text-left"
        >
          <span className={`text-[10px] font-bold uppercase tracking-wider ${p.color}`}>
            {p.label}
          </span>
          <div className="h-44">
            <Tree
              variant={p.key}
              initialSelectedId="ui.tsx"
              initialExpandedItems={['root']}
            >
              <Folder element="workspace" value="root">
                <File value="ui.tsx">
                  <span>components.tsx</span>
                </File>
                <File value="tokens.css">
                  <span>tokens.css</span>
                </File>
              </Folder>
            </Tree>
          </div>
        </div>
      ))}
    </div>
  )
}

export function FileTreeRealWorldDemo() {
  const [activeFile, setActiveFile] = React.useState('page.tsx')

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl text-left">
      <div className="relative h-64">
        <Tree
          variant="glow"
          initialSelectedId={activeFile}
          initialExpandedItems={['src', 'app']}
        >
          <Folder element="src" value="src">
            <Folder element="app" value="app">
              <File value="page.tsx" handleSelect={setActiveFile}>
                <span>page.tsx</span>
              </File>
              <File value="globals.css" handleSelect={setActiveFile}>
                <span>globals.css</span>
              </File>
            </Folder>
            <Folder element="components" value="components">
              <File value="magic-card.tsx" handleSelect={setActiveFile}>
                <span>magic-card.tsx</span>
              </File>
            </Folder>
          </Folder>
          <CollapseButton elements={DEMO_TREE_ELEMENTS} />
        </Tree>
      </div>
      <div className="rounded-lg border border-border bg-card p-4 flex flex-col justify-between">
        <div className="flex items-center gap-2 text-xs font-semibold">
          <FolderGit2 className="size-4 text-primary" />
          <span>Active Buffer: {activeFile}</span>
        </div>
        <pre className="rounded-md bg-muted/60 p-3 text-[11px] font-mono text-muted-foreground overflow-x-auto">
          {`// Viewing ${activeFile}\nexport default function Module() {\n  return <MagicCard variant="glow" />\n}`}
        </pre>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Magic Card                                                                 */
/* -------------------------------------------------------------------------- */

export function MagicCardBasicDemo() {
  return (
    <div className="w-full max-w-md">
      <MagicCard className="p-6 text-left">
        <div className="space-y-2">
          <Badge variant="outline">Interactive Spotlight</Badge>
          <h3 className="text-lg font-semibold">Move Cursor Across Card</h3>
          <p className="text-sm text-muted-foreground">
            Dual radial masks illuminate both the gradient border and card surface
            under your pointer.
          </p>
        </div>
      </MagicCard>
    </div>
  )
}

export function MagicCardPresetsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      {PRESET_LIST.map((p) => (
        <div
          key={p.key}
          className="rounded-xl border border-border/70 bg-card/50 p-4 space-y-2 text-left"
        >
          <span className={`text-[10px] font-bold uppercase tracking-wider ${p.color}`}>
            {p.label}
          </span>
          <MagicCard variant={p.key} className="p-5">
            <div className="space-y-1">
              <div className="text-sm font-semibold">{p.label} Magic Card</div>
              <p className="text-xs text-muted-foreground">
                Hover to reveal cursor spotlight glow.
              </p>
            </div>
          </MagicCard>
        </div>
      ))}
    </div>
  )
}

export function MagicCardRealWorldDemo() {
  const [mode, setMode] = React.useState<'gradient' | 'orb'>('gradient')

  return (
    <div className="w-full max-w-3xl space-y-4 text-left">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-muted-foreground">
          Spotlight Mode: <strong className="text-foreground">{mode}</strong>
        </span>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant={mode === 'gradient' ? 'default' : 'outline'}
            onClick={() => setMode('gradient')}
          >
            Gradient Mode
          </Button>
          <Button
            size="sm"
            variant={mode === 'orb' ? 'default' : 'outline'}
            onClick={() => setMode('orb')}
          >
            Orb Mode
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { icon: Cpu, title: 'Edge Workers', desc: 'Sub-25ms cold start globally.' },
          { icon: ShieldCheck, title: 'Zero-Trust Auth', desc: 'Scoped tokens per route.' },
          { icon: TerminalIcon, title: 'Instant CLI', desc: 'Add files directly to src.' },
        ].map((item) => (
          <MagicCard key={item.title} mode={mode} variant="glow" className="p-5">
            <item.icon className="size-5 text-primary mb-3" />
            <h4 className="text-sm font-semibold">{item.title}</h4>
            <p className="text-xs text-muted-foreground mt-1">{item.desc}</p>
          </MagicCard>
        ))}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Shimmer Button                                                             */
/* -------------------------------------------------------------------------- */

export function ShimmerButtonBasicDemo() {
  return (
    <div className="flex items-center justify-center py-4">
      <ShimmerButton>
        <span>Generate Preset</span>
        <Sparkles className="size-4" />
      </ShimmerButton>
    </div>
  )
}

export function ShimmerButtonPresetsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      {PRESET_LIST.map((p) => (
        <div
          key={p.key}
          className="rounded-xl border border-border/70 bg-card/50 p-5 flex flex-col items-start gap-3"
        >
          <span className={`text-[10px] font-bold uppercase tracking-wider ${p.color}`}>
            {p.label}
          </span>
          <ShimmerButton variant={p.key}>
            <span>{p.label} Action</span>
            <ArrowRight className="size-4" />
          </ShimmerButton>
        </div>
      ))}
    </div>
  )
}

export function ShimmerButtonRealWorldDemo() {
  const [launched, setLaunched] = React.useState(false)

  return (
    <div className="relative w-full max-w-lg rounded-2xl border border-border bg-card p-6 text-center space-y-4">
      <Badge variant="glow">v2.5 Release</Badge>
      <h3 className="text-lg font-bold tracking-tight">
        Deploy Your Design System
      </h3>
      <p className="text-xs text-muted-foreground max-w-sm mx-auto">
        Sweeping conic highlights draw focus to high-intent primary CTAs without
        heavy JavaScript animation loops.
      </p>
      <div className="flex justify-center">
        <ShimmerButton
          variant="glow"
          onClick={() => {
            setLaunched(true)
            setTimeout(() => setLaunched(false), 1800)
          }}
        >
          <Rocket className="size-4" />
          <span>{launched ? 'Deployment Queued!' : 'Deploy to Production'}</span>
        </ShimmerButton>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Shine Border                                                               */
/* -------------------------------------------------------------------------- */

export function ShineBorderBasicDemo() {
  return (
    <div className="relative w-full max-w-sm rounded-xl border border-border bg-card p-6 text-left overflow-hidden">
      <ShineBorder shineColor={['#A07CFE', '#FE8FB5', '#FFBE7B']} />
      <h3 className="text-base font-semibold">Animated Shine Border</h3>
      <p className="text-xs text-muted-foreground mt-1.5">
        Mask-composite CSS radial highlight that wraps cleanly around any rounded card
        or CTA container.
      </p>
    </div>
  )
}

export function ShineBorderPresetsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      {PRESET_LIST.map((p) => (
        <div
          key={p.key}
          className="relative rounded-xl border border-border/70 bg-card/80 p-5 text-left space-y-1.5"
        >
          <ShineBorder variant={p.key} borderWidth={2} />
          <span className={`text-[10px] font-bold uppercase tracking-wider ${p.color}`}>
            {p.label}
          </span>
          <div className="text-sm font-semibold">{p.label} Shine Border</div>
          <p className="text-xs text-muted-foreground">
            Hardware-composited gradient loop.
          </p>
        </div>
      ))}
    </div>
  )
}

export function ShineBorderRealWorldDemo() {
  return (
    <div className="relative w-full max-w-md rounded-2xl border border-border bg-card p-6 text-left shadow-sm">
      <ShineBorder variant="cyberpunk" borderWidth={2} duration={8} />
      <div className="flex items-center justify-between mb-3">
        <Badge variant="cyberpunk">ENTERPRISE PLAN</Badge>
        <span className="text-xl font-bold font-mono">$49/mo</span>
      </div>
      <p className="text-xs text-muted-foreground mb-4">
        Includes unlimited custom presets, Figma token sync, and priority team support.
      </p>
      <Button className="w-full" variant="glow">
        Upgrade Workspace
      </Button>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Particles                                                                  */
/* -------------------------------------------------------------------------- */

export function ParticlesBasicDemo() {
  return (
    <div className="relative flex h-[360px] sm:h-[420px] w-full items-center justify-center overflow-hidden bg-background">
      <Particles quantity={90} />
      <div className="relative z-10 text-center space-y-2 px-6 max-w-md rounded-2xl border border-border/70 bg-card/80 backdrop-blur-md py-6 shadow-sm">
        <Badge variant="secondary">Canvas 2D</Badge>
        <h3 className="text-xl font-bold tracking-tight">
          Interactive Particle Field
        </h3>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Move your cursor across the canvas to attract full-bleed particles.
        </p>
      </div>
    </div>
  )
}

export function ParticlesPresetsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      {PRESET_LIST.map((p) => (
        <div
          key={p.key}
          className="relative h-44 rounded-xl border border-border/70 bg-zinc-950 p-4 overflow-hidden flex flex-col justify-between text-left"
        >
          <Particles variant={p.key} quantity={55} />
          <span className={`relative z-10 text-[10px] font-bold uppercase tracking-wider ${p.color}`}>
            {p.label}
          </span>
          <span className="relative z-10 text-xs text-zinc-200 font-medium">
            Move cursor to attract {p.label.toLowerCase()} particles
          </span>
        </div>
      ))}
    </div>
  )
}

export function ParticlesRealWorldDemo() {
  const [refreshKey, setRefreshKey] = React.useState(false)

  return (
    <div className="relative w-full h-[360px] sm:h-[420px] bg-zinc-950 text-white overflow-hidden flex flex-col items-center justify-center p-6 text-center gap-3">
      <Particles variant="glass" quantity={110} refresh={refreshKey} />
      <Badge variant="glass" className="relative z-10">
        Hero Ambient Layer
      </Badge>
      <h3 className="relative z-10 text-xl font-bold">
        Cursor-Reactive Canvas Background
      </h3>
      <Button
        size="sm"
        variant="glass"
        className="relative z-10"
        onClick={() => setRefreshKey((v) => !v)}
      >
        Reseed Particles
      </Button>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Meteors                                                                    */
/* -------------------------------------------------------------------------- */

export function MeteorsBasicDemo() {
  return (
    <div className="relative flex h-[360px] sm:h-[420px] w-full items-center justify-center overflow-hidden bg-zinc-950 text-white">
      <Meteors number={28} />
      <div className="relative z-10 text-center space-y-2 px-6 max-w-md rounded-2xl border border-white/10 bg-zinc-900/75 backdrop-blur-md py-6 shadow-2xl">
        <Badge variant="glass">CSS Keyframes</Badge>
        <h3 className="text-xl font-bold tracking-tight">
          Meteor Shower Backdrop
        </h3>
        <p className="text-xs text-zinc-300 leading-relaxed">
          Full-bleed diagonal meteor trails with GPU-composited animations.
        </p>
      </div>
    </div>
  )
}

export function MeteorsPresetsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      {PRESET_LIST.map((p) => (
        <div
          key={p.key}
          className="relative h-44 rounded-xl border border-border/70 bg-zinc-950 p-4 overflow-hidden flex flex-col justify-between text-left"
        >
          <Meteors variant={p.key} number={14} />
          <span className={`relative z-10 text-[10px] font-bold uppercase tracking-wider ${p.color}`}>
            {p.label}
          </span>
          <span className="relative z-10 text-xs text-zinc-200 font-medium">
            {p.label} Meteor Trails
          </span>
        </div>
      ))}
    </div>
  )
}

export function MeteorsRealWorldDemo() {
  return (
    <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-border bg-zinc-950 text-white p-6 text-left shadow-lg">
      <Meteors variant="glow" number={18} />
      <div className="relative z-10 space-y-3">
        <Badge variant="glow">Telemetry Alert</Badge>
        <h4 className="text-lg font-bold">Explore Real-Time Streaming</h4>
        <p className="text-xs text-zinc-400">
          Lightweight CSS keyframe meteors pair smoothly with feature spotlights and
          announcement cards.
        </p>
        <Button size="sm" variant="glow">
          Read Announcement
        </Button>
      </div>
    </div>
  )
}
