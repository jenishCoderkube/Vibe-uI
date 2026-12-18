'use client'

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Check, ChevronDown, Layers, Link2, Moon, Sun, TrendingUp, X } from 'lucide-react'
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  Progress,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Slider,
  Switch,
  Textarea,
} from 'vibe-ui'
import {
  FONT_FAMILY_VALUES,
  STYLE_META,
  buildVibeThemeCssVars,
  encodeVibePreset,
  formatOptionTitle,
} from '../../../lib/vibe-preset'
import { cn } from '../../../lib/utils'
import { CardsDemo } from '../../landing/components/cards-demo'
import { useCreateContext } from './create-context'
import {
  CREATE_EXPLORER_ITEMS,
  ComponentSpotlight,
} from './component-spotlight'

const CONTRIBUTION_BARS = [
  { month: 'Dec', value: 64, amount: '$1,640' },
  { month: 'Jan', value: 82, amount: '$2,180' },
  { month: 'Feb', value: 70, amount: '$1,850' },
  { month: 'Mar', value: 92, amount: '$2,460' },
  { month: 'Apr', value: 61, amount: '$1,590' },
  { month: 'May', value: 98, amount: '$2,690' },
]

export function ShowcaseCanvas() {
  const {
    activeConfig,
    presetCode,
    previewMode,
    focusedItem,
    setPreviewMode,
    setFocusedItem,
  } = useCreateContext()

  const [currency, setCurrency] = useState('usd')
  const [threshold, setThreshold] = useState([2500])
  const [autoTrigger, setAutoTrigger] = useState(true)
  const [notes, setNotes] = useState('')
  const [savedNotice, setSavedNotice] = useState(false)
  const [hoveredBar, setHoveredBar] = useState<string | null>(null)
  const [copiedLink, setCopiedLink] = useState(false)
  const [explorerOpen, setExplorerOpen] = useState(false)
  const [explorerMounted, setExplorerMounted] = useState(false)
  const [explorerQuery, setExplorerQuery] = useState('')
  const [explorerCoords, setExplorerCoords] = useState({
    top: 0,
    left: 0,
    width: 264,
  })
  const explorerRef = useRef<HTMLDivElement>(null)
  const explorerPortalRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setExplorerMounted(true)
  }, [])

  const updateExplorerCoords = useCallback(() => {
    if (!explorerRef.current || typeof window === 'undefined') return
    const rect = explorerRef.current.getBoundingClientRect()
    const viewportW = window.innerWidth
    const width = Math.min(264, viewportW - 24)
    const left = Math.max(12, Math.min(rect.right - width, viewportW - width - 12))
    setExplorerCoords({
      top: rect.bottom + 6,
      left,
      width,
    })
  }, [])

  useEffect(() => {
    if (!explorerOpen) return
    updateExplorerCoords()

    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node
      if (
        explorerRef.current &&
        !explorerRef.current.contains(target) &&
        (!explorerPortalRef.current || !explorerPortalRef.current.contains(target))
      ) {
        setExplorerOpen(false)
      }
    }
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExplorerOpen(false)
    }
    const handleReposition = () => updateExplorerCoords()

    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('keydown', handleEsc)
    window.addEventListener('resize', handleReposition)
    window.addEventListener('scroll', handleReposition, true)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('keydown', handleEsc)
      window.removeEventListener('resize', handleReposition)
      window.removeEventListener('scroll', handleReposition, true)
    }
  }, [explorerOpen, updateExplorerCoords])

  const filteredExplorerItems = useMemo(() => {
    const q = explorerQuery.trim().toLowerCase()
    if (!q) return CREATE_EXPLORER_ITEMS
    return CREATE_EXPLORER_ITEMS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q),
    )
  }, [explorerQuery])

  const activeExplorerLabel =
    CREATE_EXPLORER_ITEMS.find((i) => i.id === focusedItem)?.label ??
    'All Showcase Boxes'

  const resolvedVars = useMemo(
    () => buildVibeThemeCssVars(activeConfig),
    [activeConfig],
  )

  const scopedStyleVars = useMemo(() => {
    const modeVars =
      previewMode === 'dark' ? resolvedVars.dark : resolvedVars.light
    const styleObj: Record<string, string> = {}
    for (const [k, v] of Object.entries(modeVars)) {
      styleObj[`--${k}`] = v
    }
    styleObj['--radius'] = resolvedVars.radius
    styleObj['--font-sans'] = resolvedVars.fontFamily
    styleObj['--font-heading'] = resolvedVars.headingFontFamily
    styleObj.fontFamily = resolvedVars.fontFamily
    return styleObj as React.CSSProperties
  }, [previewMode, resolvedVars])

  const activeVariant = activeConfig.style
  const activeCode = encodeVibePreset(activeConfig)

  const headingStyle: React.CSSProperties = {
    fontFamily: 'var(--font-heading)',
  }

  const copyShareUrl = () => {
    if (typeof window === 'undefined') return
    const url = new URL(window.location.href)
    url.searchParams.set('preset', presetCode)
    url.searchParams.delete('view')
    navigator.clipboard.writeText(url.toString())
    setCopiedLink(true)
    setTimeout(() => setCopiedLink(false), 1800)
  }

  const formattedThreshold = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(threshold[0] ?? 2500)

  const currencySymbol =
    currency === 'eur' ? '€' : currency === 'gbp' ? '£' : '$'

  return (
    <section
      aria-label="Live Vibe UI Preset Preview"
      data-vibe-create-stage={activeVariant}
      data-menu-color={activeConfig.menuColor}
      data-menu-accent={activeConfig.menuAccent}
      style={scopedStyleVars}
      className={cn(
        previewMode === 'dark' && 'dark',
        'relative flex-1 min-w-0 rounded-2xl border border-border bg-background text-foreground shadow-sm overflow-hidden flex flex-col transition-colors duration-200',
      )}
    >
      {/* Scoped style rules so every Home page box responds live to aesthetic style, heading font, and radius */}
      <style>{`
        [data-vibe-create-stage] [data-slot="card-title"],
        [data-vibe-create-stage] h1,
        [data-vibe-create-stage] h2,
        [data-vibe-create-stage] h3 {
          font-family: var(--font-heading);
        }
        [data-vibe-create-stage] [data-slot="card"] {
          border-radius: var(--radius);
          backdrop-filter: none;
          background-image: none;
        }
        [data-vibe-create-stage="default"] [data-slot="card"] {
          background-color: var(--card) !important;
          border: 1px solid var(--border) !important;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05) !important;
        }
        [data-vibe-create-stage="glass"] [data-slot="card"] {
          background-color: color-mix(in oklch, var(--card) 72%, transparent);
          backdrop-filter: blur(16px);
          border-color: color-mix(in oklch, var(--foreground) 14%, transparent);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
        }
        [data-vibe-create-stage="glow"] [data-slot="card"] {
          border-color: color-mix(in oklch, var(--primary) 42%, transparent);
          box-shadow: 0 0 24px color-mix(in oklch, var(--primary) 22%, transparent);
        }
        [data-vibe-create-stage="retro"] [data-slot="card"] {
          border-width: 2px;
          border-color: var(--foreground);
          border-radius: 0px;
          box-shadow: 4px 4px 0px 0px var(--foreground);
        }
        [data-vibe-create-stage="retro"] [data-slot="button"] {
          border-radius: 0px;
        }
        [data-vibe-create-stage="cyberpunk"] [data-slot="card"] {
          border-radius: 0px;
          border-color: color-mix(in oklch, var(--primary) 65%, transparent);
          box-shadow: 0 0 18px color-mix(in oklch, var(--primary) 18%, transparent);
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        }
        [data-vibe-create-stage="cyberpunk"] [data-slot="button"],
        [data-vibe-create-stage="cyberpunk"] [data-slot="badge"],
        [data-vibe-create-stage="cyberpunk"] [data-slot="input"] {
          border-radius: 0px;
        }
        [data-vibe-create-stage][data-menu-color="inverted"] [data-sidebar-nav] [data-slot="card"] {
          background-color: #141418;
          color: #f4f4f5;
          border-color: rgba(255, 255, 255, 0.14);
        }
        [data-vibe-create-stage][data-menu-color="inverted"] [data-sidebar-nav] span,
        [data-vibe-create-stage][data-menu-color="inverted"] [data-sidebar-nav] button {
          color: rgba(244, 244, 245, 0.72);
        }
        [data-vibe-create-stage][data-menu-color="inverted"] [data-sidebar-nav] button[data-active="true"] {
          background-color: rgba(255, 255, 255, 0.12);
          color: #ffffff;
        }
        [data-vibe-create-stage][data-menu-accent="bold"] [data-sidebar-nav] button[data-active="true"] {
          background-color: var(--primary);
          color: var(--primary-foreground);
        }
      `}</style>

      {/* Ambient backdrop accent when Glass or Glow is active */}
      {activeVariant === 'glass' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            background:
              'radial-gradient(circle at 18% 12%, color-mix(in oklch, var(--primary) 26%, transparent), transparent 45%), radial-gradient(circle at 82% 45%, color-mix(in oklch, var(--chart-2) 22%, transparent), transparent 48%), radial-gradient(circle at 30% 82%, color-mix(in oklch, var(--primary) 18%, transparent), transparent 48%)',
          }}
        />
      )}
      {activeVariant === 'glow' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              'radial-gradient(ellipse at 50% 0%, color-mix(in oklch, var(--primary) 28%, transparent), transparent 55%)',
          }}
        />
      )}

      {/* Preview Top Toolbar */}
      <div className="relative z-30 flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/40 px-4 py-2.5 backdrop-blur-sm">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <Badge variant={activeVariant}>
            {STYLE_META[activeVariant].label}
          </Badge>
          <span className="font-mono text-[11px] text-muted-foreground">
            {activeCode}
          </span>
          <span className="hidden sm:inline text-muted-foreground/60">•</span>
          <span className="hidden sm:inline text-muted-foreground">
            {formatOptionTitle(activeConfig.baseColor)} /{' '}
            {formatOptionTitle(activeConfig.theme)} /{' '}
            {FONT_FAMILY_VALUES[activeConfig.font].label}
          </span>
          {/* Live Chart Swatch Strip */}
          <div
            className="hidden md:flex items-center gap-1 ml-1"
            title={`Chart palette: ${formatOptionTitle(activeConfig.chartColor)}`}
          >
            {[1, 2, 3, 4, 5].map((idx) => (
              <span
                key={idx}
                className="h-2.5 w-2.5 rounded-full border border-border/50"
                style={{ backgroundColor: `var(--chart-${idx})` }}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {/* Component Explorer Switcher */}
          <div ref={explorerRef} className="relative">
            <button
              type="button"
              onClick={() => {
                if (!explorerOpen) updateExplorerCoords()
                setExplorerOpen((prev) => !prev)
              }}
              aria-expanded={explorerOpen}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background/80 px-2.5 py-1 text-xs font-medium text-foreground hover:bg-accent transition-colors cursor-pointer"
            >
              <Layers className="h-3.5 w-3.5 text-primary" />
              <span className="max-w-[130px] truncate">
                {activeExplorerLabel}
              </span>
              <ChevronDown
                className={cn(
                  'h-3 w-3 text-muted-foreground transition-transform duration-150',
                  explorerOpen && 'rotate-180',
                )}
              />
            </button>

            {explorerMounted &&
              explorerOpen &&
              createPortal(
                <div
                  ref={explorerPortalRef}
                  role="listbox"
                  aria-label="Filter showcase component"
                  style={{
                    position: 'fixed',
                    top: explorerCoords.top,
                    left: explorerCoords.left,
                    width: explorerCoords.width,
                    zIndex: 9999,
                    backgroundColor:
                      previewMode === 'dark' ? '#141418' : '#ffffff',
                    color: previewMode === 'dark' ? '#f4f4f5' : '#09090b',
                    borderColor:
                      previewMode === 'dark'
                        ? 'rgba(255,255,255,0.16)'
                        : '#e4e4e7',
                  }}
                  className="rounded-xl border p-2 shadow-2xl"
                >
                  <input
                    type="text"
                    autoFocus
                    value={explorerQuery}
                    onChange={(e) => setExplorerQuery(e.target.value)}
                    placeholder="Filter component..."
                    style={{
                      backgroundColor:
                        previewMode === 'dark' ? '#0b0b0e' : '#f8fafc',
                      color: previewMode === 'dark' ? '#f4f4f5' : '#09090b',
                      borderColor:
                        previewMode === 'dark'
                          ? 'rgba(255,255,255,0.14)'
                          : '#d4d4d8',
                    }}
                    className="mb-1.5 w-full rounded-lg border px-2.5 py-1.5 text-xs outline-none focus:ring-2 focus:ring-ring"
                  />
                  <div className="max-h-64 overflow-y-auto space-y-0.5">
                    {filteredExplorerItems.map((item) => {
                      const isSelected = focusedItem === item.id
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onClick={() => {
                            setFocusedItem(item.id)
                            setExplorerOpen(false)
                            setExplorerQuery('')
                          }}
                          style={
                            isSelected
                              ? {
                                  backgroundColor:
                                    resolvedVars[
                                      previewMode === 'dark' ? 'dark' : 'light'
                                    ].primary ?? '#09090b',
                                  color:
                                    resolvedVars[
                                      previewMode === 'dark' ? 'dark' : 'light'
                                    ]['primary-foreground'] ?? '#ffffff',
                                }
                              : undefined
                          }
                          className={cn(
                            'w-full flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer',
                            isSelected
                              ? 'font-semibold'
                              : previewMode === 'dark'
                                ? 'text-zinc-200 hover:bg-white/10'
                                : 'text-zinc-800 hover:bg-zinc-100',
                          )}
                        >
                          <span className="truncate">{item.label}</span>
                          <span className="text-[10px] opacity-75 shrink-0">
                            {item.category}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>,
                document.body,
              )}
          </div>

          <button
            type="button"
            onClick={() =>
              setPreviewMode(previewMode === 'dark' ? 'light' : 'dark')
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background/80 px-2.5 py-1 text-xs font-medium text-foreground hover:bg-accent transition-colors cursor-pointer"
          >
            {previewMode === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-500" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5" />
                <span>Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={copyShareUrl}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background/80 px-2.5 py-1 text-xs font-medium text-foreground hover:bg-accent transition-colors cursor-pointer"
          >
            {copiedLink ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                <span>Copied URL</span>
              </>
            ) : (
              <>
                <Link2 className="h-3.5 w-3.5" />
                <span>Share</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Content: Isolated Explorer View OR Full-Page Showcase Grid */}
      <div className="relative z-10 flex-1 p-4 sm:p-6 space-y-8">
        {focusedItem !== 'all' ? (
          <ComponentSpotlight
            itemId={focusedItem}
            variant={activeVariant}
            onSelectItem={setFocusedItem}
          />
        ) : (
          <>
            {/* Top Section: Instant Above-the-Fold Live Reflection */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
          {/* Card 1: Contribution History & Summary */}
          <Card variant={activeVariant} className="overflow-hidden">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle
                  style={headingStyle}
                  className="text-base tracking-tight uppercase"
                >
                  Contribution History
                </CardTitle>
                <Badge variant={activeVariant}>+18.4%</Badge>
              </div>
              <CardDescription>
                Last 6 months of workspace funding activity
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="pt-2">
                <div className="flex items-end justify-between gap-2.5 h-44 px-1">
                  {CONTRIBUTION_BARS.map((bar, idx) => {
                    const isActive = hoveredBar === bar.month
                    const colorToken =
                      idx % 2 === 0 ? 'var(--chart-2)' : 'var(--chart-3)'
                    return (
                      <div
                        key={bar.month}
                        onMouseEnter={() => setHoveredBar(bar.month)}
                        onMouseLeave={() => setHoveredBar(null)}
                        className="group flex-1 flex flex-col items-center gap-2 h-full justify-end cursor-pointer"
                      >
                        <div className="text-[10px] font-mono text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                          {bar.amount}
                        </div>
                        <div
                          className="w-full transition-all duration-300"
                          style={{
                            height: `${bar.value}%`,
                            backgroundColor: colorToken,
                            opacity: isActive ? 1 : 0.88,
                            transform: isActive ? 'scaleY(1.04)' : 'scaleY(1)',
                            transformOrigin: 'bottom',
                            borderRadius:
                              activeVariant === 'retro' ||
                              activeVariant === 'cyberpunk'
                                ? '0px'
                                : 'calc(var(--radius) * 0.45) calc(var(--radius) * 0.45) 0 0',
                          }}
                        />
                        <span className="text-[11px] text-muted-foreground font-medium">
                          {bar.month}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div
                  className="border border-border bg-muted/40 p-3"
                  style={{ borderRadius: 'calc(var(--radius) * 0.85)' }}
                >
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Upcoming
                  </div>
                  <div
                    style={headingStyle}
                    className="text-base font-bold mt-1"
                  >
                    May 25, 2026
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    $1,000 scheduled
                  </div>
                </div>
                <div
                  className="border border-border bg-muted/40 p-3"
                  style={{ borderRadius: 'calc(var(--radius) * 0.85)' }}
                >
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Auto-Save Plan
                  </div>
                  <div
                    style={headingStyle}
                    className="text-base font-bold mt-1"
                  >
                    Accelerated
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    Recurring weekly
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Card 2: Payout Threshold Form */}
          <Card variant={activeVariant}>
            <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0">
              <div>
                <CardTitle
                  style={headingStyle}
                  className="text-base tracking-tight uppercase"
                >
                  Payout Threshold
                </CardTitle>
                <CardDescription className="mt-1">
                  Set the minimum balance required before an automatic payout is
                  triggered.
                </CardDescription>
              </div>
              <Button
                type="button"
                variant={
                  activeVariant === 'default' ? 'outline' : activeVariant
                }
                size="icon"
                aria-label="Dismiss alert"
                onClick={() => setSavedNotice(false)}
                className="h-8 w-8 shrink-0"
              >
                <X className="h-3.5 w-3.5" />
              </Button>
            </CardHeader>

            <CardContent>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="create-currency">
                    Preferred Currency
                  </FieldLabel>
                  <Select
                    value={currency}
                    onValueChange={setCurrency}
                    variant={activeVariant}
                  >
                    <SelectTrigger id="create-currency">
                      <SelectValue placeholder="Select currency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="usd">
                        USD — United States Dollar
                      </SelectItem>
                      <SelectItem value="eur">EUR — Euro</SelectItem>
                      <SelectItem value="gbp">GBP — British Pound</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>

                <Field>
                  <div className="flex items-center justify-between gap-2">
                    <FieldLabel>Minimum Payout Amount</FieldLabel>
                    <span
                      style={headingStyle}
                      className="text-xl font-bold tabular-nums"
                    >
                      {currencySymbol}
                      {formattedThreshold}
                    </span>
                  </div>
                  <Slider
                    variant={activeVariant}
                    value={threshold}
                    onValueChange={setThreshold}
                    min={50}
                    max={10000}
                    step={50}
                    aria-label="Minimum payout amount"
                  />
                  <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                    <span>{currencySymbol}50 (MIN)</span>
                    <span>{currencySymbol}10,000 (MAX)</span>
                  </div>
                </Field>

                <Field>
                  <FieldLabel htmlFor="create-payout-notes">Notes</FieldLabel>
                  <Textarea
                    id="create-payout-notes"
                    variant={activeVariant}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Add routing instructions for this payout rule..."
                    className="min-h-[72px]"
                  />
                </Field>

                <Field orientation="horizontal" className="justify-between">
                  <div>
                    <FieldLabel htmlFor="auto-payout-switch">
                      Instant Settlement
                    </FieldLabel>
                    <FieldDescription>
                      Dispatch payouts automatically when balance clears.
                    </FieldDescription>
                  </div>
                  <Switch
                    id="auto-payout-switch"
                    variant={activeVariant}
                    checked={autoTrigger}
                    onCheckedChange={setAutoTrigger}
                  />
                </Field>
              </FieldGroup>
            </CardContent>

            <CardFooter className="flex items-center justify-between gap-2 pt-2">
              <span className="text-xs text-muted-foreground">
                {savedNotice
                  ? 'Threshold rule saved!'
                  : 'Settlement window: Daily 00:00 UTC'}
              </span>
              <Button
                type="button"
                variant={activeVariant}
                onClick={() => {
                  setSavedNotice(true)
                  setTimeout(() => setSavedNotice(false), 2200)
                }}
              >
                Save Rule
              </Button>
            </CardFooter>
          </Card>

          {/* Card 3: Savings Targets */}
          <Card variant={activeVariant}>
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle
                  style={headingStyle}
                  className="text-base tracking-tight uppercase"
                >
                  Savings Targets
                </CardTitle>
                <TrendingUp className="h-4 w-4 text-primary" />
              </div>
              <CardDescription>
                Active fiscal milestones tracked in your treasury
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div
                className="border border-border bg-muted/35 p-4 space-y-2.5"
                style={{ borderRadius: 'calc(var(--radius) * 0.9)' }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Retirement Vault
                  </span>
                  <Badge variant={activeVariant}>On Track</Badge>
                </div>
                <div
                  style={headingStyle}
                  className="text-3xl font-extrabold tracking-tight"
                >
                  $420,000
                </div>
                <Progress variant={activeVariant} value={65} />
                <div className="text-xs text-muted-foreground">
                  65% achieved toward $645,000 goal
                </div>
              </div>

              <div
                className="border border-border bg-muted/35 p-4 space-y-2.5"
                style={{ borderRadius: 'calc(var(--radius) * 0.9)' }}
              >
                <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Real Estate Fund
                </div>
                <div
                  style={headingStyle}
                  className="text-3xl font-extrabold tracking-tight"
                >
                  $85,000
                </div>
                <Progress variant={activeVariant} value={32} />
                <div className="text-xs text-muted-foreground">
                  32% achieved • Est. completion Q4
                </div>
              </div>

              <div
                className="border border-border bg-muted/35 p-4 space-y-2.5"
                style={{ borderRadius: 'calc(var(--radius) * 0.9)' }}
              >
                <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Reserve Buffer
                </div>
                <div
                  style={headingStyle}
                  className="text-2xl font-bold tracking-tight"
                >
                  $48,500
                </div>
                <Progress variant={activeVariant} value={84} />
                <div className="text-xs text-muted-foreground">
                  84% achieved • Liquidity locked
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Section Divider + All Remaining Home Showcase Boxes */}
        <div className="space-y-5 pt-2 border-t border-border/60">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2
                style={headingStyle}
                className="text-sm font-bold uppercase tracking-wider text-foreground"
              >
                More Component Previews
              </h2>
              <p className="text-xs text-muted-foreground">
                Every Vibe UI box from the home gallery updates live with your
                selected preset.
              </p>
            </div>
            <Badge variant={activeVariant}>25+ Live Cards</Badge>
          </div>

          <CardsDemo embedded hideFeatured />
        </div>
          </>
        )}
      </div>
    </section>
  )
}
