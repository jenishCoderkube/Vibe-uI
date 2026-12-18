'use client'

import React, { useRef, useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  ChevronLeft,
  ChevronRight,
  FileCode2,
  Home,
  Mail,
  Search,
  Settings,
  Terminal as TerminalIcon,
} from 'lucide-react'
import {
  AnimatedBeam,
  AnimatedList,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Dock,
  DockIcon,
  DotPattern,
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  GridPattern,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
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
  Slider,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Terminal,
  TerminalCommand,
  TerminalLine,
  Toaster,
  ToggleGroup,
  ToggleGroupItem,
  toast,
} from 'vibe-ui'
import type { VibeStyleName } from '../../../lib/vibe-preset'

export interface ExplorerItemMeta {
  id: string
  label: string
  category: 'UI Primitive' | 'Animation' | 'Pattern' | 'Form'
  docsHref: string
}

export const CREATE_EXPLORER_ITEMS: ExplorerItemMeta[] = [
  { id: 'all', label: 'All Showcase Boxes', category: 'UI Primitive', docsHref: '/docs/introduction' },
  { id: 'button', label: 'Button & Badge', category: 'UI Primitive', docsHref: '/docs/components/button' },
  { id: 'field', label: 'Field & InputGroup', category: 'Form', docsHref: '/docs/components/field' },
  { id: 'toggle-group', label: 'Toggle Group', category: 'UI Primitive', docsHref: '/docs/components/toggle-group' },
  { id: 'navigation-menu', label: 'Navigation Menu', category: 'UI Primitive', docsHref: '/docs/components/navigation-menu' },
  { id: 'resizable', label: 'Resizable Panels', category: 'UI Primitive', docsHref: '/docs/components/resizable' },
  { id: 'sonner', label: 'Sonner Toast', category: 'UI Primitive', docsHref: '/docs/components/sonner' },
  { id: 'animated-beam', label: 'Animated Beam', category: 'Animation', docsHref: '/docs/animations/animated-beam' },
  { id: 'dock', label: 'Dock', category: 'Animation', docsHref: '/docs/animations/dock' },
  { id: 'animated-list', label: 'Animated List', category: 'Animation', docsHref: '/docs/animations/animated-list' },
  { id: 'orbiting-circles', label: 'Orbiting Circles', category: 'Animation', docsHref: '/docs/animations/orbiting-circles' },
  { id: 'terminal', label: 'Terminal', category: 'Animation', docsHref: '/docs/animations/terminal' },
  { id: 'dot-pattern', label: 'Dot & Grid Patterns', category: 'Pattern', docsHref: '/docs/backgrounds/dot-pattern' },
  { id: 'controls', label: 'Slider, Switch & Tabs', category: 'Form', docsHref: '/docs/components/slider' },
]

function AnimatedBeamPreview({ variant }: { variant: VibeStyleName }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const fromRef = useRef<HTMLDivElement>(null)
  const toRef = useRef<HTMLDivElement>(null)

  return (
    <div
      ref={containerRef}
      className="relative flex h-56 w-full max-w-md items-center justify-between rounded-xl border border-border bg-card/70 px-10 shadow-sm overflow-hidden"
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
        variant={variant}
        curvature={-42}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={fromRef}
        toRef={toRef}
        variant={variant}
        curvature={42}
        reverse
      />
    </div>
  )
}

export function ComponentSpotlight({
  itemId,
  variant,
  onSelectItem,
}: {
  itemId: string
  variant: VibeStyleName
  onSelectItem: (id: string) => void
}) {
  const [toggleVal, setToggleVal] = useState('center')
  const [sliderVal, setSliderVal] = useState([62])
  const [email, setEmail] = useState('design@vibe-ui.dev')

  const selectableItems = CREATE_EXPLORER_ITEMS.filter((i) => i.id !== 'all')
  const currentIdx = selectableItems.findIndex((i) => i.id === itemId)
  const currentMeta =
    selectableItems[currentIdx >= 0 ? currentIdx : 0] ?? selectableItems[0]

  const goPrev = () => {
    const prevIdx =
      (currentIdx - 1 + selectableItems.length) % selectableItems.length
    onSelectItem(selectableItems[prevIdx].id)
  }

  const goNext = () => {
    const nextIdx = (currentIdx + 1) % selectableItems.length
    onSelectItem(selectableItems[nextIdx].id)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant={variant === 'default' ? 'outline' : variant}
            size="sm"
            onClick={() => onSelectItem('all')}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Previews</span>
          </Button>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold">{currentMeta.label}</h2>
              <Badge variant={variant}>{currentMeta.category}</Badge>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={goPrev}
            aria-label="Previous component"
            className="h-8 w-8"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={goNext}
            aria-label="Next component"
            className="h-8 w-8"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button asChild variant={variant} size="sm">
            <Link href={currentMeta.docsHref}>
              <span>Docs</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      </div>

      <div className="min-h-[380px] flex items-center justify-center rounded-xl border border-border/70 bg-muted/15 p-6 sm:p-10 relative overflow-hidden">
        {currentMeta.id === 'button' && (
          <Card variant={variant} className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Buttons & Badges</CardTitle>
              <CardDescription>
                Interactive preset variants paired with badges
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Button variant={variant}>Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="destructive">Destructive</Button>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge variant={variant}>Active Preset</Badge>
                <Badge variant="secondary">v0.1.14</Badge>
                <Badge variant="outline">OKLCH</Badge>
              </div>
            </CardContent>
          </Card>
        )}

        {currentMeta.id === 'field' && (
          <Card variant={variant} className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Field & InputGroup</CardTitle>
              <CardDescription>
                Composable accessible form fields with inline addons
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="spotlight-email">
                    Workspace Email
                  </FieldLabel>
                  <InputGroup variant={variant}>
                    <InputGroupAddon align="inline-start">
                      <Mail className="h-4 w-4" />
                    </InputGroupAddon>
                    <InputGroupInput
                      id="spotlight-email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </InputGroup>
                  <FieldDescription>
                    Notifications and preset updates go here.
                  </FieldDescription>
                </Field>
              </FieldGroup>
            </CardContent>
            <CardFooter>
              <Button variant={variant}>Save Preferences</Button>
            </CardFooter>
          </Card>
        )}

        {currentMeta.id === 'toggle-group' && (
          <div className="space-y-4 text-center">
            <ToggleGroup
              type="single"
              variant={variant}
              value={toggleVal}
              onValueChange={(v) => v && setToggleVal(v)}
            >
              <ToggleGroupItem value="left">Left</ToggleGroupItem>
              <ToggleGroupItem value="center">Center</ToggleGroupItem>
              <ToggleGroupItem value="right">Right</ToggleGroupItem>
            </ToggleGroup>
            <p className="text-xs text-muted-foreground">
              Active alignment: <span className="font-mono font-semibold">{toggleVal}</span>
            </p>
          </div>
        )}

        {currentMeta.id === 'navigation-menu' && (
          <div className="h-52 flex items-start justify-center pt-4">
            <NavigationMenu variant={variant}>
              <NavigationMenuList>
                <NavigationMenuItem value="getting-started">
                  <NavigationMenuTrigger>Getting Started</NavigationMenuTrigger>
                  <NavigationMenuContent className="w-72 space-y-1">
                    <NavigationMenuLink href="/docs/introduction">
                      <div className="font-semibold text-xs">Introduction</div>
                      <p className="text-[11px] text-muted-foreground mt-0.5">
                        Re-usable components built with Radix & Tailwind.
                      </p>
                    </NavigationMenuLink>
                    <NavigationMenuLink href="/create">
                      <div className="font-semibold text-xs">Theme Builder</div>
                      <p className="text-[11px] text-muted-foreground mt-0.5">
                        Customize OKLCH tokens and export a preset code.
                      </p>
                    </NavigationMenuLink>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem value="components">
                  <NavigationMenuTrigger>Components</NavigationMenuTrigger>
                  <NavigationMenuContent className="w-60 space-y-1">
                    <NavigationMenuLink href="/docs/components/button">
                      Buttons & Actions
                    </NavigationMenuLink>
                    <NavigationMenuLink href="/docs/components/field">
                      Field & InputGroup
                    </NavigationMenuLink>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>
        )}

        {currentMeta.id === 'resizable' && (
          <div className="w-full max-w-xl h-56">
            <ResizablePanelGroup orientation="horizontal" variant={variant}>
              <ResizablePanel defaultSize={40} minSize={25}>
                <div className="flex h-full items-center justify-center p-4 text-xs font-semibold">
                  Sidebar Pane
                </div>
              </ResizablePanel>
              <ResizableHandle withHandle />
              <ResizablePanel defaultSize={60} minSize={30}>
                <ResizablePanelGroup orientation="vertical" variant={variant}>
                  <ResizablePanel defaultSize={55}>
                    <div className="flex h-full items-center justify-center p-4 text-xs font-semibold">
                      Editor Canvas
                    </div>
                  </ResizablePanel>
                  <ResizableHandle />
                  <ResizablePanel defaultSize={45}>
                    <div className="flex h-full items-center justify-center p-4 text-xs text-muted-foreground">
                      Output Console
                    </div>
                  </ResizablePanel>
                </ResizablePanelGroup>
              </ResizablePanel>
            </ResizablePanelGroup>
          </div>
        )}

        {currentMeta.id === 'sonner' && (
          <div className="space-y-4 text-center">
            <Toaster variant={variant} position="bottom-right" />
            <div className="flex flex-wrap justify-center gap-2">
              <Button
                variant={variant}
                onClick={() =>
                  toast.success('Deployment succeeded', {
                    description: 'Vibe UI preset applied across 12 components.',
                  })
                }
              >
                Show Success Toast
              </Button>
              <Button
                variant="outline"
                onClick={() =>
                  toast.info('CLI Command Ready', {
                    description: 'Run npx vibe-ui-kit init --preset ...',
                  })
                }
              >
                Show Info Toast
              </Button>
            </div>
          </div>
        )}

        {currentMeta.id === 'animated-beam' && (
          <AnimatedBeamPreview variant={variant} />
        )}

        {currentMeta.id === 'dock' && (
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
        )}

        {currentMeta.id === 'animated-list' && (
          <div className="w-full max-w-sm">
            <AnimatedList delay={900}>
              {[
                { title: 'Preset exported', desc: 'CLI command copied cleanly' },
                { title: 'Registry validated', desc: 'All 100+ items resolved' },
                { title: 'Theme updated', desc: `Applied ${variant} tokens` },
              ].map((item, i) => (
                <Card key={i} variant={variant} className="p-3">
                  <div className="text-xs font-semibold">{item.title}</div>
                  <div className="text-[11px] text-muted-foreground">
                    {item.desc}
                  </div>
                </Card>
              ))}
            </AnimatedList>
          </div>
        )}

        {currentMeta.id === 'orbiting-circles' && (
          <div className="relative flex h-72 w-72 items-center justify-center">
            <span className="text-sm font-bold tracking-tight">Vibe UI</span>
            <OrbitingCircles radius={64} duration={16}>
              <Badge variant={variant}>UI</Badge>
              <Badge variant={variant}>CSS</Badge>
            </OrbitingCircles>
            <OrbitingCircles radius={112} duration={24} reverse>
              <Badge variant={variant}>Motion</Badge>
              <Badge variant={variant}>CLI</Badge>
              <Badge variant={variant}>MCP</Badge>
            </OrbitingCircles>
          </div>
        )}

        {currentMeta.id === 'terminal' && (
          <Terminal variant={variant} title="vibe-ui-kit">
            <TerminalCommand>$ npx vibe-ui-kit init --preset glass</TerminalCommand>
            <TerminalLine delay={400}>✓ Created utilities helper</TerminalLine>
            <TerminalLine delay={800}>✓ Configured OKLCH tokens in globals.css</TerminalLine>
            <TerminalLine delay={1200}>✓ Installed dependencies</TerminalLine>
          </Terminal>
        )}

        {currentMeta.id === 'dot-pattern' && (
          <div className="relative flex h-64 w-full max-w-lg items-center justify-center rounded-xl border border-border bg-card overflow-hidden">
            <DotPattern variant={variant} glow className="opacity-70" />
            <GridPattern
              variant={variant}
              squares={[
                [2, 2],
                [5, 3],
                [8, 1],
              ]}
              className="opacity-35"
            />
            <div className="relative z-10 text-center space-y-1 px-4">
              <Badge variant={variant}>Pattern Overlay</Badge>
              <h3 className="text-lg font-bold">DotPattern + GridPattern</h3>
              <p className="text-xs text-muted-foreground">
                Lightweight SVG backdrop patterns matching your active preset.
              </p>
            </div>
          </div>
        )}

        {currentMeta.id === 'controls' && (
          <Card variant={variant} className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Interactive Controls</CardTitle>
              <CardDescription>
                Slider, Switch, Checkbox, and Tabs rendered together
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Tabs defaultValue="general" variant={variant}>
                <TabsList className="w-full">
                  <TabsTrigger value="general" className="flex-1">
                    General
                  </TabsTrigger>
                  <TabsTrigger value="advanced" className="flex-1">
                    Advanced
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="general" className="space-y-4 pt-3">
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span>Intensity</span>
                      <span className="font-mono">{sliderVal[0]}%</span>
                    </div>
                    <Slider
                      variant={variant}
                      value={sliderVal}
                      onValueChange={setSliderVal}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span>Reduced Motion Safe</span>
                    <Switch variant={variant} defaultChecked />
                  </div>
                  <label className="flex items-center gap-2 text-xs">
                    <Checkbox variant={variant} defaultChecked />
                    <span>Enable live preset sync</span>
                  </label>
                </TabsContent>
                <TabsContent value="advanced" className="pt-3 text-xs text-muted-foreground">
                  All tokens bind cleanly to `:root` and `.dark` CSS custom properties.
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
