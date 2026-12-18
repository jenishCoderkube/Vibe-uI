'use client'

import * as React from 'react'
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bell,
  Bold,
  CheckCircle2,
  Cpu,
  Database,
  FileCode2,
  FolderGit2,
  Home,
  Italic,
  LayoutGrid,
  List,
  Search,
  Server,
  Settings,
  Sparkles,
  Terminal as TerminalIcon,
  Underline,
  User,
  Zap,
} from 'lucide-react'
import {
  AnimatedBeam,
  AnimatedList,
  Badge,
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Dock,
  DockIcon,
  DotPattern,
  GridPattern,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  OrbitingCircles,
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  Terminal,
  TerminalCommand,
  TerminalLine,
  Toaster,
  ToggleGroup,
  ToggleGroupItem,
  toast,
} from 'vibe-ui'

const PRESET_LABELS = [
  { variant: 'glass', label: 'Glass', color: 'text-sky-500' },
  { variant: 'glow', label: 'Glow', color: 'text-primary' },
  { variant: 'retro', label: 'Retro', color: 'text-foreground' },
  { variant: 'cyberpunk', label: 'Cyberpunk', color: 'text-emerald-500 font-mono' },
] as const

/* ==========================================================================
   1. ToggleGroup
   ========================================================================== */

export function ToggleGroupBasicDemo() {
  return (
    <div className="flex flex-col items-center gap-4">
      <ToggleGroup type="single" defaultValue="center">
        <ToggleGroupItem value="left" aria-label="Align left">
          <AlignLeft className="h-4 w-4" />
        </ToggleGroupItem>
        <ToggleGroupItem value="center" aria-label="Align center">
          <AlignCenter className="h-4 w-4" />
        </ToggleGroupItem>
        <ToggleGroupItem value="right" aria-label="Align right">
          <AlignRight className="h-4 w-4" />
        </ToggleGroupItem>
      </ToggleGroup>

      <ToggleGroup type="multiple" defaultValue={['bold']}>
        <ToggleGroupItem value="bold" aria-label="Bold">
          <Bold className="h-4 w-4" />
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="Italic">
          <Italic className="h-4 w-4" />
        </ToggleGroupItem>
        <ToggleGroupItem value="underline" aria-label="Underline">
          <Underline className="h-4 w-4" />
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  )
}

export function ToggleGroupPresetsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      {PRESET_LABELS.map(({ variant, label, color }) => (
        <div
          key={variant}
          className="flex flex-col items-center justify-center gap-3 rounded-xl border border-border/70 bg-card/50 p-5"
        >
          <span className={`text-[10px] font-bold uppercase tracking-wider ${color}`}>
            {label}
          </span>
          <ToggleGroup type="single" defaultValue="week" variant={variant}>
            <ToggleGroupItem value="day">Day</ToggleGroupItem>
            <ToggleGroupItem value="week">Week</ToggleGroupItem>
            <ToggleGroupItem value="month">Month</ToggleGroupItem>
          </ToggleGroup>
        </div>
      ))}
    </div>
  )
}

export function ToggleGroupRealWorldDemo() {
  const [viewMode, setViewMode] = React.useState('grid')
  const [formats, setFormats] = React.useState<string[]>(['bold'])

  return (
    <div className="w-full max-w-xl rounded-xl border border-border bg-card p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-3">
        <div>
          <h4 className="text-sm font-semibold">Workspace View &amp; Editor Toolbar</h4>
          <p className="text-xs text-muted-foreground">
            Mode: <span className="font-mono">{viewMode}</span> • Styles:{' '}
            <span className="font-mono">{formats.join(', ') || 'none'}</span>
          </p>
        </div>
        <ToggleGroup
          type="single"
          size="sm"
          value={viewMode}
          onValueChange={(v) => v && setViewMode(v)}
        >
          <ToggleGroupItem value="grid" aria-label="Grid view">
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>Grid</span>
          </ToggleGroupItem>
          <ToggleGroupItem value="list" aria-label="List view">
            <List className="h-3.5 w-3.5" />
            <span>List</span>
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">Text formatting:</span>
        <ToggleGroup
          type="multiple"
          size="sm"
          value={formats}
          onValueChange={(vals) => setFormats(vals)}
        >
          <ToggleGroupItem value="bold">
            <Bold className="h-3.5 w-3.5" />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic">
            <Italic className="h-3.5 w-3.5" />
          </ToggleGroupItem>
          <ToggleGroupItem value="underline">
            <Underline className="h-3.5 w-3.5" />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>
    </div>
  )
}

/* ==========================================================================
   2. Resizable
   ========================================================================== */

export function ResizableBasicDemo() {
  return (
    <div className="w-full max-w-lg h-56">
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel defaultSize={35} minSize={20}>
          <div className="flex h-full items-center justify-center p-4 text-sm font-semibold">
            Sidebar
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={65} minSize={30}>
          <ResizablePanelGroup orientation="vertical">
            <ResizablePanel defaultSize={55}>
              <div className="flex h-full items-center justify-center p-4 text-sm font-semibold">
                Editor Canvas
              </div>
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel defaultSize={45}>
              <div className="flex h-full items-center justify-center p-4 text-xs text-muted-foreground">
                Terminal / Output
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}

export function ResizablePresetsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      {PRESET_LABELS.map(({ variant, label, color }) => (
        <div key={variant} className="space-y-2 text-left">
          <span className={`text-[10px] font-bold uppercase tracking-wider ${color}`}>
            {label}
          </span>
          <div className="h-28">
            <ResizablePanelGroup orientation="horizontal" variant={variant}>
              <ResizablePanel defaultSize={42} minSize={25}>
                <div className="flex h-full items-center justify-center text-xs font-semibold">
                  Nav
                </div>
              </ResizablePanel>
              <ResizableHandle withHandle />
              <ResizablePanel defaultSize={58} minSize={30}>
                <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                  Preview
                </div>
              </ResizablePanel>
            </ResizablePanelGroup>
          </div>
        </div>
      ))}
    </div>
  )
}

export function ResizableRealWorldDemo() {
  return (
    <div className="w-full max-w-3xl h-64">
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel defaultSize={28} minSize={20}>
          <div className="p-3 space-y-2 text-left">
            <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              Explorer
            </div>
            <div className="text-xs font-mono text-primary">src/app/page.tsx</div>
            <div className="text-xs font-mono text-muted-foreground">
              src/components/button.tsx
            </div>
            <div className="text-xs font-mono text-muted-foreground">
              src/styles/globals.css
            </div>
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={72} minSize={40}>
          <ResizablePanelGroup orientation="vertical">
            <ResizablePanel defaultSize={62}>
              <div className="p-4 text-left space-y-1">
                <div className="text-xs font-semibold">Code Editor</div>
                <pre className="text-[11px] font-mono text-muted-foreground">
                  {'<Button variant="glow">Deploy</Button>'}
                </pre>
              </div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={38}>
              <div className="p-3 text-left font-mono text-[11px] text-emerald-500">
                ✓ Compiled cleanly in 180ms
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}

/* ==========================================================================
   3. NavigationMenu
   ========================================================================== */

export function NavigationMenuBasicDemo() {
  return (
    <div className="min-h-[210px] flex items-start justify-center pt-2">
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem value="getting-started">
            <NavigationMenuTrigger>Getting Started</NavigationMenuTrigger>
            <NavigationMenuContent className="w-72 space-y-1">
              <NavigationMenuLink href="/docs/introduction">
                <div className="font-semibold text-xs">Introduction</div>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Accessible primitives with multi-aesthetic variants.
                </p>
              </NavigationMenuLink>
              <NavigationMenuLink href="/create">
                <div className="font-semibold text-xs">Design Builder</div>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Customize OKLCH tokens and export a preset CLI code.
                </p>
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem value="components">
            <NavigationMenuTrigger>Components</NavigationMenuTrigger>
            <NavigationMenuContent className="w-56 space-y-1">
              <NavigationMenuLink href="/docs/components/field">
                Field &amp; InputGroup
              </NavigationMenuLink>
              <NavigationMenuLink href="/docs/components/command">
                Command Palette
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  )
}

export function NavigationMenuPresetsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      {PRESET_LABELS.map(({ variant, label, color }) => (
        <div
          key={variant}
          className="flex flex-col items-center justify-start gap-3 rounded-xl border border-border/70 bg-card/50 p-5 min-h-[150px]"
        >
          <span className={`text-[10px] font-bold uppercase tracking-wider ${color}`}>
            {label}
          </span>
          <NavigationMenu variant={variant}>
            <NavigationMenuList>
              <NavigationMenuItem value={`${variant}-docs`}>
                <NavigationMenuTrigger>Platform</NavigationMenuTrigger>
                <NavigationMenuContent className="w-52 space-y-1">
                  <NavigationMenuLink href="/docs/introduction">
                    Documentation
                  </NavigationMenuLink>
                  <NavigationMenuLink href="/create">
                    Theme Presets
                  </NavigationMenuLink>
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem value={`${variant}-blocks`}>
                <NavigationMenuLink href="/blocks">Blocks</NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      ))}
    </div>
  )
}

export function NavigationMenuRealWorldDemo() {
  return (
    <div className="w-full max-w-3xl min-h-[210px] rounded-xl border border-border bg-card px-4 py-3 flex items-start justify-between">
      <div className="flex items-center gap-4">
        <span className="font-bold text-sm">Acme Cloud</span>
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem value="products">
              <NavigationMenuTrigger>Products</NavigationMenuTrigger>
              <NavigationMenuContent className="grid grid-cols-2 gap-2 w-[340px]">
                <NavigationMenuLink href="/docs/components/card">
                  <div className="text-xs font-semibold">UI Primitives</div>
                  <p className="text-[11px] text-muted-foreground mt-0.5">
                    60+ accessible components
                  </p>
                </NavigationMenuLink>
                <NavigationMenuLink href="/charts">
                  <div className="text-xs font-semibold">Analytics</div>
                  <p className="text-[11px] text-muted-foreground mt-0.5">
                    Interactive Recharts suite
                  </p>
                </NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem value="pricing">
              <NavigationMenuLink href="/blocks/pricing-01">
                Pricing
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
      <Button size="sm">Sign In</Button>
    </div>
  )
}

/* ==========================================================================
   4. Sonner
   ========================================================================== */

export function SonnerBasicDemo() {
  return (
    <div className="flex flex-col items-center gap-4">
      <Toaster position="bottom-right" />
      <div className="flex flex-wrap justify-center gap-2">
        <Button
          size="sm"
          onClick={() =>
            toast.success('Deployment complete', {
              description: 'All Vibe UI presets synced cleanly.',
            })
          }
        >
          Success Toast
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() =>
            toast.info('Preset Ready', {
              description: 'Copied --preset code to clipboard.',
            })
          }
        >
          Info Toast
        </Button>
        <Button
          size="sm"
          variant="destructive"
          onClick={() =>
            toast.error('Connection interrupted', {
              description: 'Retrying upstream registry sync...',
            })
          }
        >
          Error Toast
        </Button>
      </div>
    </div>
  )
}

export function SonnerPresetsDemo() {
  const [activeVariant, setActiveVariant] = React.useState<
    'default' | 'glass' | 'glow' | 'retro' | 'cyberpunk'
  >('glass')

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      <Toaster variant={activeVariant} position="bottom-right" />
      {PRESET_LABELS.map(({ variant, label, color }) => (
        <div
          key={variant}
          className="flex flex-col items-center justify-center gap-3 rounded-xl border border-border/70 bg-card/50 p-5"
        >
          <span className={`text-[10px] font-bold uppercase tracking-wider ${color}`}>
            {label}
          </span>
          <Button
            variant={variant}
            size="sm"
            onClick={() => {
              setActiveVariant(variant)
              toast.success(`${label} Notification`, {
                description: `Styled with the ${variant} aesthetic preset.`,
              })
            }}
          >
            Trigger {label} Toast
          </Button>
        </div>
      ))}
    </div>
  )
}

export function SonnerRealWorldDemo() {
  return (
    <div className="w-full max-w-md rounded-xl border border-border bg-card p-5 space-y-3 text-center">
      <h4 className="text-sm font-semibold">Undoable Action Queue</h4>
      <p className="text-xs text-muted-foreground">
        Trigger a toast with an interactive Undo callback button.
      </p>
      <Button
        size="sm"
        onClick={() =>
          toast.warning('Component archived', {
            description: 'pricing-01 moved to trash.',
            action: {
              label: 'Undo',
              onClick: () => toast.success('Restored pricing-01 cleanly'),
            },
          })
        }
      >
        Archive with Undo Action
      </Button>
    </div>
  )
}

/* ==========================================================================
   5. AnimatedBeam
   ========================================================================== */

function BeamPairCard({
  variant,
  label,
  color,
}: {
  variant: 'default' | 'glass' | 'glow' | 'retro' | 'cyberpunk'
  label: string
  color: string
}) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const fromRef = React.useRef<HTMLDivElement>(null)
  const toRef = React.useRef<HTMLDivElement>(null)

  return (
    <div className="space-y-2 text-left">
      <span className={`text-[10px] font-bold uppercase tracking-wider ${color}`}>
        {label}
      </span>
      <div
        ref={containerRef}
        className="relative flex h-36 w-full items-center justify-between rounded-xl border border-border/70 bg-card/60 px-8 overflow-hidden"
      >
        <div
          ref={fromRef}
          className="z-10 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background shadow-xs"
        >
          <User className="h-4 w-4 text-primary" />
        </div>
        <div
          ref={toRef}
          className="z-10 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background shadow-xs"
        >
          <Cpu className="h-4 w-4 text-primary" />
        </div>
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={fromRef}
          toRef={toRef}
          variant={variant}
          curvature={-32}
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={fromRef}
          toRef={toRef}
          variant={variant}
          curvature={32}
          reverse
        />
      </div>
    </div>
  )
}

export function AnimatedBeamBasicDemo() {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const fromRef = React.useRef<HTMLDivElement>(null)
  const toRef = React.useRef<HTMLDivElement>(null)

  return (
    <div
      ref={containerRef}
      className="relative flex h-48 w-full max-w-md items-center justify-between rounded-xl border border-border bg-card px-10 shadow-sm overflow-hidden"
    >
      <div
        ref={fromRef}
        className="z-10 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background shadow-sm"
      >
        <FileCode2 className="h-5 w-5 text-primary" />
      </div>
      <div
        ref={toRef}
        className="z-10 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background shadow-sm"
      >
        <TerminalIcon className="h-5 w-5 text-primary" />
      </div>
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={fromRef}
        toRef={toRef}
        curvature={-38}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={fromRef}
        toRef={toRef}
        curvature={38}
        reverse
      />
    </div>
  )
}

export function AnimatedBeamPresetsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      {PRESET_LABELS.map((item) => (
        <BeamPairCard key={item.variant} {...item} />
      ))}
    </div>
  )
}

export function AnimatedBeamRealWorldDemo() {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const userRef = React.useRef<HTMLDivElement>(null)
  const hubRef = React.useRef<HTMLDivElement>(null)
  const dbRef = React.useRef<HTMLDivElement>(null)
  const repoRef = React.useRef<HTMLDivElement>(null)

  return (
    <div
      ref={containerRef}
      className="relative flex h-56 w-full max-w-2xl items-center justify-between rounded-xl border border-border bg-card px-8 overflow-hidden"
    >
      <div className="z-10 flex flex-col gap-6">
        <div
          ref={userRef}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background shadow-sm"
        >
          <User className="h-4 w-4" />
        </div>
        <div
          ref={repoRef}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background shadow-sm"
        >
          <FolderGit2 className="h-4 w-4" />
        </div>
      </div>

      <div
        ref={hubRef}
        className="z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/40 bg-primary/10 shadow-md"
      >
        <Sparkles className="h-6 w-6 text-primary" />
      </div>

      <div
        ref={dbRef}
        className="z-10 flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background shadow-sm"
      >
        <Database className="h-4 w-4" />
      </div>

      <AnimatedBeam containerRef={containerRef} fromRef={userRef} toRef={hubRef} curvature={-20} />
      <AnimatedBeam containerRef={containerRef} fromRef={repoRef} toRef={hubRef} curvature={20} />
      <AnimatedBeam containerRef={containerRef} fromRef={hubRef} toRef={dbRef} variant="glow" />
    </div>
  )
}

/* ==========================================================================
   6. Dock
   ========================================================================== */

export function DockBasicDemo() {
  return (
    <div className="py-4">
      <Dock>
        <DockIcon>
          <Home className="h-4 w-4" />
        </DockIcon>
        <DockIcon>
          <Search className="h-4 w-4" />
        </DockIcon>
        <DockIcon>
          <Bell className="h-4 w-4" />
        </DockIcon>
        <DockIcon>
          <Settings className="h-4 w-4" />
        </DockIcon>
      </Dock>
    </div>
  )
}

export function DockPresetsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      {PRESET_LABELS.map(({ variant, label, color }) => (
        <div
          key={variant}
          className="flex flex-col items-center justify-center gap-3 rounded-xl border border-border/70 bg-card/50 p-6"
        >
          <span className={`text-[10px] font-bold uppercase tracking-wider ${color}`}>
            {label}
          </span>
          <Dock variant={variant}>
            <DockIcon>
              <Home className="h-4 w-4" />
            </DockIcon>
            <DockIcon>
              <Search className="h-4 w-4" />
            </DockIcon>
            <DockIcon>
              <Bell className="h-4 w-4" />
            </DockIcon>
            <DockIcon>
              <Settings className="h-4 w-4" />
            </DockIcon>
          </Dock>
        </div>
      ))}
    </div>
  )
}

export function DockRealWorldDemo() {
  const [activeApp, setActiveApp] = React.useState('Dashboard')

  return (
    <div className="w-full max-w-xl rounded-xl border border-border bg-muted/20 p-6 flex flex-col items-center justify-between min-h-[210px]">
      <div className="text-center space-y-1">
        <Badge variant="secondary">{activeApp}</Badge>
        <p className="text-xs text-muted-foreground">
          Hover icons to magnify or click to launch workspace modules
        </p>
      </div>
      <Dock variant="glass" direction="bottom" iconMagnification={64}>
        {[
          { name: 'Dashboard', icon: Home },
          { name: 'Search', icon: Search },
          { name: 'Servers', icon: Server },
          { name: 'Terminal', icon: TerminalIcon },
          { name: 'Settings', icon: Settings },
        ].map((app) => (
          <DockIcon
            key={app.name}
            onClick={() => setActiveApp(app.name)}
            title={app.name}
          >
            <app.icon className="h-4 w-4" />
          </DockIcon>
        ))}
      </Dock>
    </div>
  )
}

/* ==========================================================================
   7. AnimatedList
   ========================================================================== */

export function AnimatedListBasicDemo() {
  return (
    <div className="w-full max-w-sm">
      <AnimatedList delay={900}>
        {[
          { title: 'New component added', desc: 'vibe-ui-kit add animated-beam' },
          { title: 'Registry verified', desc: 'All items 100% self-contained' },
          { title: 'Theme synced', desc: 'Exported OKLCH tokens cleanly' },
        ].map((item, idx) => (
          <Card key={idx} className="w-full">
            <CardHeader className="p-3.5">
              <CardTitle className="text-xs font-semibold">
                {item.title}
              </CardTitle>
              <CardDescription className="text-[11px]">
                {item.desc}
              </CardDescription>
            </CardHeader>
          </Card>
        ))}
      </AnimatedList>
    </div>
  )
}

export function AnimatedListPresetsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      {PRESET_LABELS.map(({ variant, label, color }) => (
        <div
          key={variant}
          className="space-y-3 rounded-xl border border-border/70 bg-card/40 p-5 text-left"
        >
          <span className={`text-[10px] font-bold uppercase tracking-wider ${color}`}>
            {label}
          </span>
          <AnimatedList delay={1200}>
            {[
              { title: `${label} Build Ready`, desc: 'Compiled static routes cleanly' },
              { title: 'Preset Verified', desc: 'Zero dependency warnings' },
            ].map((item, idx) => (
              <Card key={idx} variant={variant} className="w-full">
                <CardHeader className="p-3">
                  <CardTitle className="text-xs font-semibold">
                    {item.title}
                  </CardTitle>
                  <CardDescription className="text-[11px]">
                    {item.desc}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </AnimatedList>
        </div>
      ))}
    </div>
  )
}

export function AnimatedListRealWorldDemo() {
  return (
    <div className="w-full max-w-md rounded-xl border border-border bg-card p-5 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold">Live Webhook Stream</span>
        <Badge variant="glow">Live</Badge>
      </div>
      <AnimatedList delay={1000}>
        {[
          { event: 'invoice.paid', detail: '$299.00 • Pro Annual Plan', time: '2s ago' },
          { event: 'deploy.ready', detail: 'production-us-east • v0.1.35', time: '14s ago' },
          { event: 'member.joined', detail: 'alex@vibe-ui.dev accepted invite', time: '1m ago' },
        ].map((item, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between rounded-lg border border-border/70 bg-muted/30 px-3.5 py-2.5 text-left"
          >
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
              <div>
                <div className="text-xs font-mono font-semibold">{item.event}</div>
                <div className="text-[11px] text-muted-foreground">{item.detail}</div>
              </div>
            </div>
            <span className="text-[10px] text-muted-foreground">{item.time}</span>
          </div>
        ))}
      </AnimatedList>
    </div>
  )
}

/* ==========================================================================
   8. OrbitingCircles
   ========================================================================== */

export function OrbitingCirclesBasicDemo() {
  return (
    <div className="relative flex h-64 w-64 items-center justify-center">
      <span className="text-sm font-bold tracking-tight">Vibe UI</span>
      <OrbitingCircles radius={58} duration={16}>
        <Badge>UI</Badge>
        <Badge variant="secondary">CLI</Badge>
      </OrbitingCircles>
      <OrbitingCircles radius={104} duration={24} reverse>
        <Badge variant="outline">Motion</Badge>
        <Badge variant="outline">OKLCH</Badge>
        <Badge variant="outline">MCP</Badge>
      </OrbitingCircles>
    </div>
  )
}

export function OrbitingCirclesPresetsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      {PRESET_LABELS.map(({ variant, label, color }) => (
        <div
          key={variant}
          className="relative flex h-56 w-full flex-col items-center justify-center rounded-xl border border-border/70 bg-card/50 overflow-hidden"
        >
          <span className={`z-10 text-[10px] font-bold uppercase tracking-wider ${color}`}>
            {label}
          </span>
          <OrbitingCircles radius={56} duration={16}>
            <Badge variant={variant}>UI</Badge>
            <Badge variant={variant}>CLI</Badge>
            <Badge variant={variant}>OKLCH</Badge>
          </OrbitingCircles>
        </div>
      ))}
    </div>
  )
}

export function OrbitingCirclesRealWorldDemo() {
  return (
    <div className="relative flex h-72 w-full max-w-md items-center justify-center rounded-xl border border-border bg-card overflow-hidden">
      <div className="z-10 flex flex-col items-center gap-1">
        <Zap className="h-5 w-5 text-primary" />
        <span className="text-xs font-bold">Core Engine</span>
      </div>
      <OrbitingCircles radius={64} duration={18} iconSize={34}>
        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background shadow-xs">
          <Database className="h-4 w-4" />
        </div>
        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background shadow-xs">
          <Server className="h-4 w-4" />
        </div>
      </OrbitingCircles>
      <OrbitingCircles radius={110} duration={26} reverse iconSize={36}>
        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background shadow-xs">
          <TerminalIcon className="h-4 w-4" />
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background shadow-xs">
          <FolderGit2 className="h-4 w-4" />
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background shadow-xs">
          <Cpu className="h-4 w-4" />
        </div>
      </OrbitingCircles>
    </div>
  )
}

/* ==========================================================================
   9. Terminal
   ========================================================================== */

export function TerminalBasicDemo() {
  return (
    <Terminal title="vibe-ui-kit">
      <TerminalCommand>$ npx vibe-ui-kit init --preset glass</TerminalCommand>
      <TerminalLine delay={400}>✓ Created utilities helper</TerminalLine>
      <TerminalLine delay={800}>✓ Configured OKLCH tokens</TerminalLine>
      <TerminalLine delay={1200}>✓ Ready to add components</TerminalLine>
    </Terminal>
  )
}

export function TerminalPresetsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      {PRESET_LABELS.map(({ variant, label }) => (
        <Terminal key={variant} variant={variant} title={`${label.toLowerCase()}-shell`}>
          <TerminalCommand>
            {`$ npx vibe-ui-kit init --preset ${variant}`}
          </TerminalCommand>
          <TerminalLine delay={200}>✓ Applied {label} design tokens</TerminalLine>
          <TerminalLine delay={500}>✓ Registry components ready</TerminalLine>
        </Terminal>
      ))}
    </div>
  )
}

export function TerminalRealWorldDemo() {
  return (
    <Terminal variant="cyberpunk" title="deploy-pipeline.sh" className="max-w-2xl">
      <TerminalCommand>$ pnpm turbo run build --filter @vibe-ui/docs</TerminalCommand>
      <TerminalLine delay={300}>• @vibe-ui/registry: Validated 110 self-contained items</TerminalLine>
      <TerminalLine delay={600}>• vibe-ui-kit: Compiled TypeScript CLI bundle</TerminalLine>
      <TerminalLine delay={900}>✓ Generating static pages (144/144)</TerminalLine>
      <TerminalLine delay={1200}>✓ Production build finished in 11.4s</TerminalLine>
    </Terminal>
  )
}

/* ==========================================================================
   10. DotPattern
   ========================================================================== */

export function DotPatternBasicDemo() {
  return (
    <div className="relative flex h-[360px] sm:h-[420px] w-full items-center justify-center overflow-hidden bg-background">
      <DotPattern glow />
      <div className="relative z-10 text-center space-y-2 px-6 max-w-md rounded-2xl border border-border/70 bg-card/80 backdrop-blur-md py-6 shadow-sm">
        <Badge variant="secondary">SVG Pattern</Badge>
        <h3 className="text-xl font-bold tracking-tight">Dot Pattern</h3>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Crisp full-bleed SVG dot grid with subtle glow &amp; preset support.
        </p>
      </div>
    </div>
  )
}

export function DotPatternPresetsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      {PRESET_LABELS.map(({ variant, label, color }) => (
        <div
          key={variant}
          className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-card"
        >
          <DotPattern variant={variant} glow />
          <div className="relative z-10 rounded-lg border border-border/70 bg-background/80 backdrop-blur-sm px-4 py-2 text-center">
            <span className={`text-xs font-bold uppercase tracking-wider ${color}`}>
              {label}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

export function DotPatternRealWorldDemo() {
  return (
    <div className="relative flex h-64 w-full max-w-2xl flex-col items-center justify-center overflow-hidden rounded-2xl border border-border bg-card p-6 text-center">
      <DotPattern
        variant="glow"
        glow
        className="[mask-image:radial-gradient(280px_circle_at_center,white,transparent)]"
      />
      <Badge variant="glow" className="mb-3">
        Hero Section Pattern
      </Badge>
      <h4 className="relative z-10 text-xl font-bold tracking-tight">
        Build interfaces with radial fade masks
      </h4>
      <p className="relative z-10 text-xs text-muted-foreground mt-1 max-w-sm">
        Pair DotPattern with CSS radial gradient masks for zero-JS GPU depth.
      </p>
    </div>
  )
}

/* ==========================================================================
   11. GridPattern
   ========================================================================== */

export function GridPatternBasicDemo() {
  return (
    <div className="relative flex h-[360px] sm:h-[420px] w-full items-center justify-center overflow-hidden bg-background">
      <GridPattern
        squares={[
          [2, 1],
          [4, 2],
          [6, 1],
          [8, 3],
          [11, 2],
          [14, 4],
          [17, 1],
        ]}
      />
      <div className="relative z-10 text-center space-y-2 px-6 max-w-md rounded-2xl border border-border/70 bg-card/80 backdrop-blur-md py-6 shadow-sm">
        <Badge variant="secondary">SVG Grid</Badge>
        <h3 className="text-xl font-bold tracking-tight">Grid Pattern</h3>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Lightweight dashed or highlighted square SVG backdrop.
        </p>
      </div>
    </div>
  )
}

export function GridPatternPresetsDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
      {PRESET_LABELS.map(({ variant, label, color }) => (
        <div
          key={variant}
          className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-card"
        >
          <GridPattern
            variant={variant}
            squares={[
              [1, 1],
              [3, 2],
              [5, 1],
              [7, 2],
            ]}
          />
          <div className="relative z-10 rounded-lg border border-border/70 bg-background/80 backdrop-blur-sm px-4 py-2 text-center">
            <span className={`text-xs font-bold uppercase tracking-wider ${color}`}>
              {label}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

export function GridPatternRealWorldDemo() {
  return (
    <div className="relative flex h-64 w-full max-w-2xl flex-col items-center justify-center overflow-hidden rounded-2xl border border-border bg-card p-6 text-center">
      <GridPattern
        variant="cyberpunk"
        strokeDasharray="4 2"
        squares={[
          [2, 1],
          [4, 2],
          [7, 1],
          [9, 3],
        ]}
        className="[mask-image:radial-gradient(320px_circle_at_center,white,transparent)]"
      />
      <Badge variant="cyberpunk" className="mb-3">
        Architecture Grid
      </Badge>
      <h4 className="relative z-10 text-xl font-bold tracking-tight">
        Dashed SVG coordinate tiles
      </h4>
      <p className="relative z-10 text-xs text-muted-foreground mt-1 max-w-sm">
        Customize cell dimensions, dashed strokes, and highlighted coordinates cleanly.
      </p>
    </div>
  )
}
