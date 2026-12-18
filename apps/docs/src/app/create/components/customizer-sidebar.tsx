'use client'

import React, { useMemo, useState } from 'react'
import {
  Check,
  Code2,
  Copy,
  FolderOpen,
  Menu,
  Moon,
  Redo2,
  RotateCcw,
  Shuffle,
  Sparkles,
  Sun,
  Undo2,
  X,
} from 'lucide-react'
import {
  CURATED_PRESETS,
  DEFAULT_VIBE_PRESET,
  FONT_FAMILY_VALUES,
  RADIUS_VALUES,
  STYLE_META,
  VIBE_BASE_COLORS,
  VIBE_CHART_COLORS,
  VIBE_FONTS,
  VIBE_FONT_HEADINGS,
  VIBE_MENU_ACCENTS,
  VIBE_MENU_COLORS,
  VIBE_RADII,
  VIBE_STYLES,
  VIBE_THEMES,
  encodeVibePreset,
  formatOptionTitle,
  getSwatchColor,
  type VibeBaseColorName,
  type VibeChartColorName,
  type VibeFontHeadingName,
  type VibeFontName,
  type VibeMenuAccentName,
  type VibeMenuColorName,
  type VibeRadiusName,
  type VibeStyleName,
  type VibeThemeName,
} from '../../../lib/vibe-preset'
import { useCreateContext } from './create-context'
import { PickerRow, type PickerOption } from './picker-row'

export function CustomizerSidebar({
  onOpenGetCode,
}: {
  onOpenGetCode: () => void
}) {
  const {
    config,
    presetCode,
    locks,
    previewMode,
    canUndo,
    canRedo,
    setPreviewMode,
    updateField,
    applyStylePreset,
    applyPresetConfig,
    applyPresetInput,
    setHoverOverride,
    toggleLock,
    shuffle,
    reset,
    undo,
    redo,
  } = useCreateContext()

  const [menuOpen, setMenuOpen] = useState(false)
  const [openPresetModal, setOpenPresetModal] = useState(false)
  const [presetInput, setPresetInput] = useState('')
  const [presetError, setPresetError] = useState('')
  const [copiedPreset, setCopiedPreset] = useState(false)
  const menuRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (!menuOpen) return
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [menuOpen])

  const styleOptions = useMemo<PickerOption[]>(
    () =>
      VIBE_STYLES.map((s) => ({
        value: s,
        label: STYLE_META[s].label,
        badge: STYLE_META[s].badge,
        description: STYLE_META[s].description,
      })),
    [],
  )

  const baseColorOptions = useMemo<PickerOption[]>(
    () =>
      VIBE_BASE_COLORS.map((c) => ({
        value: c,
        label: formatOptionTitle(c),
        swatch: getSwatchColor(c),
      })),
    [],
  )

  const themeOptions = useMemo<PickerOption[]>(
    () =>
      VIBE_THEMES.map((t) => ({
        value: t,
        label: formatOptionTitle(t),
        swatch: getSwatchColor(t),
      })),
    [],
  )

  const chartColorOptions = useMemo<PickerOption[]>(
    () =>
      VIBE_CHART_COLORS.map((c) => ({
        value: c,
        label: formatOptionTitle(c),
        swatch: getSwatchColor(c),
      })),
    [],
  )

  const fontOptions = useMemo<PickerOption[]>(
    () =>
      VIBE_FONTS.map((f) => ({
        value: f,
        label: FONT_FAMILY_VALUES[f].label,
      })),
    [],
  )

  const headingFontOptions = useMemo<PickerOption[]>(
    () =>
      VIBE_FONT_HEADINGS.map((f) => ({
        value: f,
        label: f === 'inherit' ? 'Inherit' : FONT_FAMILY_VALUES[f].label,
      })),
    [],
  )

  const radiusOptions = useMemo<PickerOption[]>(
    () =>
      VIBE_RADII.map((r) => ({
        value: r,
        label: formatOptionTitle(r),
        badge: r === 'default' ? 'Auto' : RADIUS_VALUES[r],
      })),
    [],
  )

  const menuColorOptions = useMemo<PickerOption[]>(
    () =>
      VIBE_MENU_COLORS.map((m) => ({
        value: m,
        label: formatOptionTitle(m),
        description:
          m === 'inverted'
            ? 'Dark contrast sidebar & menu surfaces'
            : 'Follows card & background palette',
      })),
    [],
  )

  const menuAccentOptions = useMemo<PickerOption[]>(
    () =>
      VIBE_MENU_ACCENTS.map((m) => ({
        value: m,
        label: formatOptionTitle(m),
        description:
          m === 'bold'
            ? 'Primary-filled active menu items'
            : 'Subtle neutral hover & focus states',
      })),
    [],
  )

  const copyPresetFlag = () => {
    navigator.clipboard.writeText(`--preset ${presetCode}`)
    setCopiedPreset(true)
    setTimeout(() => setCopiedPreset(false), 1800)
  }

  const handleOpenPresetSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!presetInput.trim()) {
      setPresetError('Enter a preset code (e.g. v...) or Vibe UI style name.')
      return
    }
    const ok = applyPresetInput(presetInput)
    if (!ok) {
      setPresetError(
        'Invalid preset code. Try a v-code (like v2x9...) or style name (glass, glow, retro, cyberpunk).',
      )
      return
    }
    setPresetError('')
    setPresetInput('')
    setOpenPresetModal(false)
  }

  return (
    <>
      <aside
        aria-label="Vibe UI Design System Customizer"
        style={{
          backgroundColor: '#111114',
          color: '#f4f4f5',
        }}
        className="sticky bottom-2.5 z-30 flex flex-col w-full md:w-[236px] shrink-0 rounded-2xl border border-white/15 shadow-2xl md:top-[calc(var(--header-height)+1rem)] md:bottom-auto md:max-h-[calc(100vh-var(--header-height)-2rem)]"
      >
        {/* Header Bar (Desktop full bar; compact utility row on Mobile) */}
        <div
          ref={menuRef}
          className="relative flex items-center justify-between gap-2 px-3 py-2 border-b border-white/10"
        >
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex items-center gap-2 rounded-lg px-2 py-1 text-xs font-semibold text-zinc-100 hover:bg-white/10 transition-colors cursor-pointer"
          >
            <Menu className="h-3.5 w-3.5 text-zinc-400" />
            <span>Presets</span>
          </button>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={undo}
              disabled={!canUndo}
              aria-label="Undo"
              title="Undo"
              className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none cursor-pointer transition-colors"
            >
              <Undo2 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={redo}
              disabled={!canRedo}
              aria-label="Redo"
              title="Redo"
              className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none cursor-pointer transition-colors"
            >
              <Redo2 className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() =>
                setPreviewMode(previewMode === 'dark' ? 'light' : 'dark')
              }
              aria-label={`Switch preview to ${previewMode === 'dark' ? 'light' : 'dark'} mode`}
              title={`Preview: ${previewMode === 'dark' ? 'Dark' : 'Light'} Mode`}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-100 hover:bg-white/10 cursor-pointer transition-colors"
            >
              {previewMode === 'dark' ? (
                <Sun className="h-3.5 w-3.5 text-amber-400" />
              ) : (
                <Moon className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          {menuOpen && (
            <div
              style={{
                backgroundColor: 'rgba(17, 17, 20, 0.98)',
                color: '#f4f4f5',
              }}
              className="absolute left-2 bottom-full mb-1.5 md:bottom-auto md:top-full md:mt-1.5 z-50 w-64 rounded-xl border border-white/15 p-1.5 shadow-2xl backdrop-blur-xl"
            >
              <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-500 flex items-center gap-1">
                <Sparkles className="h-3 w-3 text-violet-400" />
                Curated Vibe Presets
              </div>
              <div className="space-y-0.5">
                {CURATED_PRESETS.map((item) => {
                  const fullConfig = { ...DEFAULT_VIBE_PRESET, ...item.config }
                  const code = encodeVibePreset(fullConfig)
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => {
                        applyPresetConfig(fullConfig)
                        setMenuOpen(false)
                      }}
                      className="w-full flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs text-zinc-200 hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="font-semibold truncate">{item.name}</div>
                        <div className="text-[10px] text-zinc-400 truncate">
                          {item.description}
                        </div>
                      </div>
                      <span
                        className="h-3 w-3 rounded-full border border-white/20 shrink-0"
                        style={{
                          background: getSwatchColor(
                            item.config.theme ?? 'violet',
                          ),
                        }}
                        title={code}
                      />
                    </button>
                  )
                })}
              </div>
              <div className="my-1 border-t border-white/10" />
              <button
                type="button"
                onClick={() => {
                  reset()
                  setMenuOpen(false)
                }}
                className="w-full flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs text-zinc-400 hover:text-zinc-100 hover:bg-white/10 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset to Default</span>
              </button>
            </div>
          )}
        </div>

        {/* Pickers Strip: 1-row horizontal scroll on Mobile, clean scrollable column on Desktop */}
        <div className="custom-scrollbar flex-1 overflow-x-auto md:overflow-x-hidden md:overflow-y-auto p-2">
          <div className="flex flex-nowrap md:flex-col gap-1.5">
            <PickerRow
              label="Style"
              value={config.style}
              displayValue={STYLE_META[config.style].label}
              options={styleOptions}
              locked={Boolean(locks.style)}
              onToggleLock={() => toggleLock('style')}
              onSelect={(v) => applyStylePreset(v as VibeStyleName)}
              onHover={(v) =>
                setHoverOverride(v ? { style: v as VibeStyleName } : null)
              }
              renderPreview={() => (
                <span className="inline-flex items-center rounded border border-white/15 bg-white/5 px-1.5 py-0.5 text-[10px] font-medium text-zinc-300">
                  {STYLE_META[config.style].badge}
                </span>
              )}
            />

            <PickerRow
              label="Base Color"
              value={config.baseColor}
              displayValue={formatOptionTitle(config.baseColor)}
              options={baseColorOptions}
              locked={Boolean(locks.baseColor)}
              onToggleLock={() => toggleLock('baseColor')}
              onSelect={(v) => updateField('baseColor', v as VibeBaseColorName)}
              onHover={(v) =>
                setHoverOverride(
                  v ? { baseColor: v as VibeBaseColorName } : null,
                )
              }
              renderPreview={() => (
                <span
                  className="h-3.5 w-3.5 rounded-full border border-white/25"
                  style={{ background: getSwatchColor(config.baseColor) }}
                />
              )}
            />

            <PickerRow
              label="Theme"
              value={config.theme}
              displayValue={formatOptionTitle(config.theme)}
              options={themeOptions}
              locked={Boolean(locks.theme)}
              onToggleLock={() => toggleLock('theme')}
              onSelect={(v) => updateField('theme', v as VibeThemeName)}
              onHover={(v) =>
                setHoverOverride(v ? { theme: v as VibeThemeName } : null)
              }
              renderPreview={() => (
                <span
                  className="h-3.5 w-3.5 rounded-full border border-white/25"
                  style={{ background: getSwatchColor(config.theme) }}
                />
              )}
            />

            <PickerRow
              label="Chart Color"
              value={config.chartColor}
              displayValue={formatOptionTitle(config.chartColor)}
              options={chartColorOptions}
              locked={Boolean(locks.chartColor)}
              onToggleLock={() => toggleLock('chartColor')}
              onSelect={(v) =>
                updateField('chartColor', v as VibeChartColorName)
              }
              onHover={(v) =>
                setHoverOverride(
                  v ? { chartColor: v as VibeChartColorName } : null,
                )
              }
              renderPreview={() => (
                <span
                  className="h-3.5 w-3.5 rounded-full border border-white/25"
                  style={{ background: getSwatchColor(config.chartColor) }}
                />
              )}
            />

            <PickerRow
              label="Heading"
              value={config.fontHeading}
              displayValue={
                config.fontHeading === 'inherit'
                  ? 'Inherit'
                  : FONT_FAMILY_VALUES[config.fontHeading].label
              }
              options={headingFontOptions}
              locked={Boolean(locks.fontHeading)}
              onToggleLock={() => toggleLock('fontHeading')}
              onSelect={(v) =>
                updateField('fontHeading', v as VibeFontHeadingName)
              }
              onHover={(v) =>
                setHoverOverride(
                  v ? { fontHeading: v as VibeFontHeadingName } : null,
                )
              }
              renderPreview={() => (
                <span className="text-[11px] font-bold text-zinc-400">H1</span>
              )}
            />

            <PickerRow
              label="Font"
              value={config.font}
              displayValue={FONT_FAMILY_VALUES[config.font].label}
              options={fontOptions}
              locked={Boolean(locks.font)}
              onToggleLock={() => toggleLock('font')}
              onSelect={(v) => updateField('font', v as VibeFontName)}
              onHover={(v) =>
                setHoverOverride(v ? { font: v as VibeFontName } : null)
              }
              renderPreview={() => (
                <span className="text-[11px] font-medium text-zinc-400">Aa</span>
              )}
            />

            <PickerRow
              label="Radius"
              value={config.radius}
              displayValue={formatOptionTitle(config.radius)}
              options={radiusOptions}
              locked={Boolean(locks.radius)}
              onToggleLock={() => toggleLock('radius')}
              onSelect={(v) => updateField('radius', v as VibeRadiusName)}
              onHover={(v) =>
                setHoverOverride(v ? { radius: v as VibeRadiusName } : null)
              }
              renderPreview={() => (
                <span
                  className="h-3.5 w-3.5 border-t-2 border-l-2 border-zinc-400"
                  style={{
                    borderTopLeftRadius:
                      config.radius === 'default'
                        ? '4px'
                        : RADIUS_VALUES[config.radius],
                  }}
                />
              )}
            />

            <PickerRow
              label="Menu Color"
              value={config.menuColor}
              displayValue={formatOptionTitle(config.menuColor)}
              options={menuColorOptions}
              locked={Boolean(locks.menuColor)}
              onToggleLock={() => toggleLock('menuColor')}
              onSelect={(v) => updateField('menuColor', v as VibeMenuColorName)}
              onHover={(v) =>
                setHoverOverride(
                  v ? { menuColor: v as VibeMenuColorName } : null,
                )
              }
            />

            <PickerRow
              label="Menu Accent"
              value={config.menuAccent}
              displayValue={formatOptionTitle(config.menuAccent)}
              options={menuAccentOptions}
              locked={Boolean(locks.menuAccent)}
              onToggleLock={() => toggleLock('menuAccent')}
              onSelect={(v) =>
                updateField('menuAccent', v as VibeMenuAccentName)
              }
              onHover={(v) =>
                setHoverOverride(
                  v ? { menuAccent: v as VibeMenuAccentName } : null,
                )
              }
            />
          </div>
        </div>

        {/* Footer Actions: Compact single row on Mobile, clean stacked buttons on Desktop */}
        <div className="p-2 border-t border-white/10 space-y-1.5">
          <div className="flex md:flex-col gap-1.5">
            <button
              type="button"
              onClick={copyPresetFlag}
              className="hidden sm:flex flex-1 md:flex-none md:w-full items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] px-2.5 py-1.5 text-xs font-mono text-zinc-200 transition-colors cursor-pointer"
              title="Copy --preset flag"
            >
              <span className="truncate">--preset {presetCode}</span>
              {copiedPreset ? (
                <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setPresetError('')
                setOpenPresetModal(true)
              }}
              className="flex flex-1 md:flex-none md:w-full items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] px-2.5 py-1.5 text-xs font-medium text-zinc-200 transition-colors cursor-pointer"
            >
              <FolderOpen className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
              <span className="truncate">
                <span className="md:hidden">Open</span>
                <span className="hidden md:inline">Open Preset</span>
              </span>
            </button>

            <button
              type="button"
              onClick={shuffle}
              className="flex flex-1 md:flex-none md:w-full items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] px-2.5 py-1.5 text-xs font-medium text-zinc-200 transition-colors cursor-pointer"
            >
              <Shuffle className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
              <span>Shuffle</span>
              <kbd className="ml-1 hidden md:inline-flex items-center rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-mono text-zinc-400">
                R
              </kbd>
            </button>

            <button
              type="button"
              onClick={onOpenGetCode}
              style={{ backgroundColor: '#ffffff', color: '#09090b' }}
              className="flex flex-1 md:flex-none md:w-full items-center justify-center gap-1.5 rounded-xl hover:opacity-90 px-2.5 py-1.5 text-xs font-semibold shadow-sm transition-opacity cursor-pointer"
            >
              <Code2 className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">Get Code</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Open Preset Dialog */}
      {openPresetModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => setOpenPresetModal(false)}
        >
          <div
            style={{
              backgroundColor: '#141418',
              color: '#f4f4f5',
              borderColor: 'rgba(255,255,255,0.14)',
            }}
            className="w-full max-w-md rounded-2xl border p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-2">
              <h2 className="text-base font-bold text-white">
                Open Vibe UI Preset
              </h2>
              <button
                type="button"
                onClick={() => setOpenPresetModal(false)}
                aria-label="Close Open Preset dialog"
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="text-xs text-zinc-400 mb-4">
              Paste a preset code (e.g.{' '}
              <code className="px-1.5 py-0.5 rounded bg-white/10 text-zinc-200 font-mono">
                {presetCode}
              </code>
              ), a full{' '}
              <code className="font-mono text-zinc-300">
                /create?preset=...
              </code>{' '}
              URL, or a Vibe UI style name (
              <code className="font-mono text-zinc-300">glass</code>,{' '}
              <code className="font-mono text-zinc-300">glow</code>,{' '}
              <code className="font-mono text-zinc-300">retro</code>,{' '}
              <code className="font-mono text-zinc-300">cyberpunk</code>).
            </p>
            <form onSubmit={handleOpenPresetSubmit} className="space-y-3">
              <input
                type="text"
                autoFocus
                value={presetInput}
                onChange={(e) => {
                  setPresetInput(e.target.value)
                  if (presetError) setPresetError('')
                }}
                placeholder={`--preset ${presetCode}`}
                style={{
                  backgroundColor: '#0b0b0e',
                  color: '#f4f4f5',
                  borderColor: 'rgba(255,255,255,0.16)',
                }}
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm font-mono outline-none focus:ring-2 focus:ring-white/25"
              />
              {presetError && (
                <p className="text-xs text-red-400">{presetError}</p>
              )}
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setOpenPresetModal(false)}
                  className="rounded-xl border border-white/15 px-4 py-2 text-xs font-medium text-zinc-300 hover:bg-white/10 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ backgroundColor: '#ffffff', color: '#09090b' }}
                  className="rounded-xl px-4 py-2 text-xs font-semibold hover:opacity-90 cursor-pointer"
                >
                  Load Preset
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
