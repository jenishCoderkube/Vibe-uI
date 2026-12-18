'use client'

import React, { useMemo, useState } from 'react'
import { useTheme } from 'next-themes'
import { Check, Copy, Download, Terminal, X } from 'lucide-react'
import { Highlight, themes } from 'prism-react-renderer'
import {
  FONT_FAMILY_VALUES,
  STYLE_META,
  formatOptionTitle,
  generateVibeThemeCss,
} from '../../../lib/vibe-preset'
import { cn } from '../../../lib/utils'
import { useCreateContext } from './create-context'

type PackageManager = 'pnpm' | 'npm' | 'yarn' | 'bun'
type CodeTab = 'cli' | 'css' | 'usage'

const PM_RUNNERS: Record<PackageManager, string> = {
  pnpm: 'pnpm dlx',
  npm: 'npx',
  yarn: 'npx',
  bun: 'bunx --bun',
}

export function GetCodeDialog({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const { config, presetCode } = useCreateContext()
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === 'dark'
  const [tab, setTab] = useState<CodeTab>('cli')
  const [pm, setPm] = useState<PackageManager>('pnpm')
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const cssOutput = useMemo(() => generateVibeThemeCss(config), [config])
  const cliInitCommand = `${PM_RUNNERS[pm]} vibe-ui-kit@latest init --preset ${presetCode}`
  const cliAddCommand = `${PM_RUNNERS[pm]} vibe-ui-kit@latest add card button badge field input-group slider select progress switch`

  const usageSnippet = useMemo(
    () => `import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Button,
  Badge,
} from 'vibe-ui'

export function ExampleCard() {
  return (
    <Card variant="${config.style}">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Vibe UI Preset</CardTitle>
          <Badge variant="${config.style}">${STYLE_META[config.style].label}</Badge>
        </div>
        <CardDescription>
          Preset ${presetCode} • ${formatOptionTitle(config.baseColor)} + ${formatOptionTitle(config.theme)}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          Built with OKLCH tokens, ${FONT_FAMILY_VALUES[config.font].label}, and ${formatOptionTitle(config.radius)} radius.
        </p>
      </CardContent>
      <CardFooter>
        <Button variant="${config.style}">Deploy System</Button>
      </CardFooter>
    </Card>
  )
}`,
    [config, presetCode],
  )

  if (!open) return null

  const copyText = (key: string, text: string) => {
    navigator.clipboard.writeText(text)
    setCopiedKey(key)
    setTimeout(() => setCopiedKey(null), 1800)
  }

  const downloadCss = () => {
    const blob = new Blob([cssOutput], { type: 'text/css' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `vibe-ui-${presetCode}.css`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Export Vibe UI Preset Code"
        style={{
          backgroundColor: isDark ? '#141418' : '#ffffff',
          color: isDark ? '#f4f4f5' : '#09090b',
          borderColor: isDark ? 'rgba(255,255,255,0.14)' : '#e4e4e7',
        }}
        className="w-full max-w-3xl max-h-[88vh] flex flex-col rounded-2xl border shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div
          style={{
            borderColor: isDark ? 'rgba(255,255,255,0.1)' : '#e4e4e7',
          }}
          className="flex items-start justify-between gap-4 border-b px-6 py-4"
        >
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-base font-bold">Export Vibe UI System</h2>
              <span
                style={{
                  backgroundColor: isDark
                    ? 'rgba(139, 92, 246, 0.2)'
                    : '#f3e8ff',
                  color: isDark ? '#c4b5fd' : '#6d28d9',
                }}
                className="rounded-md px-2 py-0.5 font-mono text-xs font-semibold"
              >
                {presetCode}
              </span>
            </div>
            <p
              className={cn(
                'text-xs mt-1',
                isDark ? 'text-zinc-400' : 'text-zinc-600',
              )}
            >
              Style: <strong className={isDark ? 'text-zinc-200' : 'text-zinc-900'}>{STYLE_META[config.style].label}</strong> • Base:{' '}
              <strong className={isDark ? 'text-zinc-200' : 'text-zinc-900'}>{formatOptionTitle(config.baseColor)}</strong> • Theme:{' '}
              <strong className={isDark ? 'text-zinc-200' : 'text-zinc-900'}>{formatOptionTitle(config.theme)}</strong> • Font:{' '}
              <strong className={isDark ? 'text-zinc-200' : 'text-zinc-900'}>{FONT_FAMILY_VALUES[config.font].label}</strong>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close export modal"
            className={cn(
              'p-1.5 rounded-lg cursor-pointer transition-colors',
              isDark
                ? 'text-zinc-400 hover:text-white hover:bg-white/10'
                : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100',
            )}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tabs */}
        <div
          style={{
            backgroundColor: isDark ? '#0e0e12' : '#f4f4f5',
            borderColor: isDark ? 'rgba(255,255,255,0.1)' : '#e4e4e7',
          }}
          className="flex items-center gap-1.5 border-b px-6 py-2.5"
        >
          {(
            [
              { id: 'cli', label: 'CLI Setup' },
              { id: 'css', label: 'Theme CSS (globals.css)' },
              { id: 'usage', label: 'React Usage' },
            ] as const
          ).map((item) => {
            const active = tab === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                style={
                  active
                    ? {
                        backgroundColor: isDark ? '#27272a' : '#ffffff',
                        color: isDark ? '#ffffff' : '#09090b',
                        borderColor: isDark
                          ? 'rgba(255,255,255,0.15)'
                          : '#d4d4d8',
                      }
                    : undefined
                }
                className={cn(
                  'px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer border',
                  active
                    ? 'shadow-xs'
                    : isDark
                      ? 'border-transparent text-zinc-400 hover:text-zinc-100 hover:bg-white/5'
                      : 'border-transparent text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200/60',
                )}
              >
                {item.label}
              </button>
            )
          })}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {tab === 'cli' && (
            <>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <Terminal className="h-4 w-4 text-violet-500" />
                  <span>1. Initialize Vibe UI with your preset</span>
                </div>
                <div
                  style={{
                    backgroundColor: isDark ? '#1e1e24' : '#f4f4f5',
                    borderColor: isDark ? 'rgba(255,255,255,0.12)' : '#d4d4d8',
                  }}
                  className="flex items-center rounded-lg border p-0.5"
                >
                  {(['pnpm', 'npm', 'yarn', 'bun'] as const).map((pkgMgr) => {
                    const active = pm === pkgMgr
                    return (
                      <button
                        key={pkgMgr}
                        type="button"
                        onClick={() => setPm(pkgMgr)}
                        style={
                          active
                            ? {
                                backgroundColor: isDark ? '#3f3f46' : '#ffffff',
                                color: isDark ? '#ffffff' : '#09090b',
                              }
                            : undefined
                        }
                        className={cn(
                          'px-2.5 py-1 rounded-md text-[11px] font-mono cursor-pointer transition-colors',
                          active
                            ? 'font-semibold shadow-xs'
                            : isDark
                              ? 'text-zinc-400 hover:text-zinc-100'
                              : 'text-zinc-600 hover:text-zinc-900',
                        )}
                      >
                        {pkgMgr}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div
                style={{ backgroundColor: '#0b0b0e', color: '#f4f4f5' }}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/15 px-4 py-3"
              >
                <code className="text-xs font-mono overflow-x-auto">
                  {cliInitCommand}
                </code>
                <button
                  type="button"
                  onClick={() => copyText('cli-init', cliInitCommand)}
                  className="shrink-0 p-1.5 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white cursor-pointer"
                  aria-label="Copy init command"
                >
                  {copiedKey === 'cli-init' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold">
                  2. Add starter showcase components
                </div>
                <div
                  style={{ backgroundColor: '#0b0b0e', color: '#f4f4f5' }}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/15 px-4 py-3"
                >
                  <code className="text-xs font-mono overflow-x-auto">
                    {cliAddCommand}
                  </code>
                  <button
                    type="button"
                    onClick={() => copyText('cli-add', cliAddCommand)}
                    className="shrink-0 p-1.5 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white cursor-pointer"
                    aria-label="Copy add command"
                  >
                    {copiedKey === 'cli-add' ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
            </>
          )}

          {tab === 'css' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={cn(
                    'text-xs',
                    isDark ? 'text-zinc-400' : 'text-zinc-600',
                  )}
                >
                  Drop into <code className="font-mono">app/globals.css</code>{' '}
                  (Tailwind CSS v4 + OKLCH tokens)
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={downloadCss}
                    style={{
                      borderColor: isDark
                        ? 'rgba(255,255,255,0.15)'
                        : '#d4d4d8',
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium hover:opacity-80 cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </button>
                  <button
                    type="button"
                    onClick={() => copyText('css', cssOutput)}
                    style={{
                      backgroundColor: isDark ? '#f4f4f5' : '#09090b',
                      color: isDark ? '#09090b' : '#ffffff',
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold hover:opacity-90 cursor-pointer"
                  >
                    {copiedKey === 'css' ? (
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    {copiedKey === 'css' ? 'Copied' : 'Copy CSS'}
                  </button>
                </div>
              </div>

              <div
                style={{ backgroundColor: '#0b0b0e', color: '#f4f4f5' }}
                className="rounded-xl border border-white/15 overflow-hidden"
              >
                <Highlight
                  theme={themes.nightOwl}
                  code={cssOutput}
                  language="css"
                >
                  {({ className, style, tokens, getLineProps, getTokenProps }) => (
                    <pre
                      className={cn(
                        className,
                        'p-4 text-xs font-mono overflow-x-auto max-h-96',
                      )}
                      style={{ ...style, background: 'transparent' }}
                    >
                      {tokens.map((line, i) => (
                        <div key={i} {...getLineProps({ line })}>
                          {line.map((token, key) => (
                            <span key={key} {...getTokenProps({ token })} />
                          ))}
                        </div>
                      ))}
                    </pre>
                  )}
                </Highlight>
              </div>
            </div>
          )}

          {tab === 'usage' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={cn(
                    'text-xs',
                    isDark ? 'text-zinc-400' : 'text-zinc-600',
                  )}
                >
                  Pass{' '}
                  <code className="font-mono">
                    variant=&quot;{config.style}&quot;
                  </code>{' '}
                  to any Vibe UI primitive to unlock full aesthetic styling.
                </span>
                <button
                  type="button"
                  onClick={() => copyText('usage', usageSnippet)}
                  style={{
                    backgroundColor: isDark ? '#f4f4f5' : '#09090b',
                    color: isDark ? '#09090b' : '#ffffff',
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold hover:opacity-90 cursor-pointer"
                >
                  {copiedKey === 'usage' ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copiedKey === 'usage' ? 'Copied' : 'Copy JSX'}
                </button>
              </div>

              <div
                style={{ backgroundColor: '#0b0b0e', color: '#f4f4f5' }}
                className="rounded-xl border border-white/15 overflow-hidden"
              >
                <Highlight
                  theme={themes.nightOwl}
                  code={usageSnippet}
                  language="tsx"
                >
                  {({ className, style, tokens, getLineProps, getTokenProps }) => (
                    <pre
                      className={cn(
                        className,
                        'p-4 text-xs font-mono overflow-x-auto max-h-96',
                      )}
                      style={{ ...style, background: 'transparent' }}
                    >
                      {tokens.map((line, i) => (
                        <div key={i} {...getLineProps({ line })}>
                          {line.map((token, key) => (
                            <span key={key} {...getTokenProps({ token })} />
                          ))}
                        </div>
                      ))}
                    </pre>
                  )}
                </Highlight>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
