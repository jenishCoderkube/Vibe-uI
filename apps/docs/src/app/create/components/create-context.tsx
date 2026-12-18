'use client'

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { useTheme } from 'next-themes'
import {
  DEFAULT_VIBE_PRESET,
  FONT_FAMILY_VALUES,
  STYLE_DEFAULT_PRESETS,
  encodeVibePreset,
  parseSearchParamsToPreset,
  randomizeVibePreset,
  resolveVibePresetInput,
  type LockablePresetKey,
  type VibePresetConfig,
  type VibeStyleName,
} from '../../../lib/vibe-preset'

export type PreviewMode = 'light' | 'dark'

interface CreateContextValue {
  config: VibePresetConfig
  activeConfig: VibePresetConfig
  presetCode: string
  locks: Partial<Record<LockablePresetKey, boolean>>
  previewMode: PreviewMode
  focusedItem: string
  canUndo: boolean
  canRedo: boolean
  setPreviewMode: (mode: PreviewMode) => void
  setFocusedItem: (item: string) => void
  updateField: <K extends keyof VibePresetConfig>(
    key: K,
    value: VibePresetConfig[K],
  ) => void
  applyStylePreset: (style: VibeStyleName) => void
  applyPresetConfig: (next: VibePresetConfig) => void
  applyPresetInput: (input: string) => boolean
  setHoverOverride: (override: Partial<VibePresetConfig> | null) => void
  toggleLock: (key: LockablePresetKey) => void
  shuffle: () => void
  reset: () => void
  undo: () => void
  redo: () => void
}

const CreateContext = createContext<CreateContextValue | null>(null)

const MAX_HISTORY = 30

export function CreateProvider({ children }: { children: React.ReactNode }) {
  const { resolvedTheme } = useTheme()
  const [config, setConfig] = useState<VibePresetConfig>(DEFAULT_VIBE_PRESET)
  const [hoverOverride, setHoverOverride] =
    useState<Partial<VibePresetConfig> | null>(null)
  const [locks, setLocks] = useState<Partial<Record<LockablePresetKey, boolean>>>(
    {},
  )
  const [previewMode, setPreviewMode] = useState<PreviewMode>('light')
  const [focusedItem, setFocusedItemState] = useState<string>('all')
  const [history, setHistory] = useState<VibePresetConfig[]>([
    DEFAULT_VIBE_PRESET,
  ])
  const [historyIndex, setHistoryIndex] = useState(0)
  const initializedRef = useRef(false)

  // Hydrate initial config from URL search params & sync initial light/dark mode
  useEffect(() => {
    if (initializedRef.current) return
    initializedRef.current = true

    if (typeof window !== 'undefined') {
      const sp = new URLSearchParams(window.location.search)
      const hasParams = Array.from(sp.keys()).length > 0
      if (hasParams) {
        const parsed = parseSearchParamsToPreset(sp)
        setConfig(parsed)
        setHistory([parsed])
        setHistoryIndex(0)
      }
      const itemParam = sp.get('item')
      if (itemParam) {
        setFocusedItemState(itemParam)
      }
    }
  }, [])

  const setFocusedItem = useCallback((item: string) => {
    setFocusedItemState(item)
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href)
      if (!item || item === 'all') {
        url.searchParams.delete('item')
      } else {
        url.searchParams.set('item', item)
      }
      window.history.replaceState(null, '', url.toString())
    }
  }, [])

  // Follow resolvedTheme cleanly unless toggled locally
  useEffect(() => {
    if (resolvedTheme === 'dark' || resolvedTheme === 'light') {
      setPreviewMode(resolvedTheme)
    }
  }, [resolvedTheme])

  const commitConfig = useCallback(
    (next: VibePresetConfig) => {
      setConfig(next)
      setHoverOverride(null)
      setHistory((prev) => {
        const sliced = prev.slice(0, historyIndex + 1)
        const updated = [...sliced, next].slice(-MAX_HISTORY)
        setHistoryIndex(updated.length - 1)
        return updated
      })

      if (typeof window !== 'undefined') {
        const url = new URL(window.location.href)
        url.searchParams.set('preset', encodeVibePreset(next))
        window.history.replaceState(null, '', url.toString())
      }
    },
    [historyIndex],
  )

  const updateField = useCallback(
    <K extends keyof VibePresetConfig>(key: K, value: VibePresetConfig[K]) => {
      if (config[key] === value) return
      commitConfig({ ...config, [key]: value })
    },
    [commitConfig, config],
  )

  const applyStylePreset = useCallback(
    (style: VibeStyleName) => {
      const defaults = STYLE_DEFAULT_PRESETS[style]
      const next: VibePresetConfig = {
        ...config,
        ...(locks.baseColor ? {} : { baseColor: defaults.baseColor ?? config.baseColor }),
        ...(locks.theme ? {} : { theme: defaults.theme ?? config.theme }),
        ...(locks.chartColor ? {} : { chartColor: defaults.chartColor ?? config.chartColor }),
        ...(locks.radius ? {} : { radius: defaults.radius ?? config.radius }),
        ...(locks.font || !defaults.font ? {} : { font: defaults.font }),
        style,
      }
      commitConfig(next)
    },
    [commitConfig, config, locks],
  )

  const applyPresetConfig = useCallback(
    (next: VibePresetConfig) => {
      commitConfig(next)
    },
    [commitConfig],
  )

  const applyPresetInput = useCallback(
    (rawInput: string) => {
      let candidate = rawInput.trim()
      // Allow pasting full URL or CLI command (`--preset v...`)
      if (candidate.includes('preset=')) {
        try {
          const parsedUrl = new URL(
            candidate.startsWith('http') ? candidate : `https://vibe.ui${candidate.startsWith('/') ? '' : '/'}${candidate}`,
          )
          candidate = parsedUrl.searchParams.get('preset') || candidate
        } catch {
          const match = candidate.match(/preset=([A-Za-z0-9]+)/)
          if (match) candidate = match[1]
        }
      } else if (candidate.includes('--preset')) {
        const match = candidate.match(/--preset\s+([A-Za-z0-9]+)/)
        if (match) candidate = match[1]
      }

      const resolved = resolveVibePresetInput(candidate)
      if (!resolved) return false
      commitConfig(resolved)
      return true
    },
    [commitConfig],
  )

  const toggleLock = useCallback((key: LockablePresetKey) => {
    setLocks((prev) => ({ ...prev, [key]: !prev[key] }))
  }, [])

  const shuffle = useCallback(() => {
    const next = randomizeVibePreset(config, locks)
    commitConfig(next)
  }, [commitConfig, config, locks])

  const reset = useCallback(() => {
    setLocks({})
    commitConfig(DEFAULT_VIBE_PRESET)
  }, [commitConfig])

  const undo = useCallback(() => {
    if (historyIndex <= 0) return
    const nextIndex = historyIndex - 1
    const target = history[nextIndex]
    setHistoryIndex(nextIndex)
    setConfig(target)
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href)
      url.searchParams.set('preset', encodeVibePreset(target))
      window.history.replaceState(null, '', url.toString())
    }
  }, [history, historyIndex])

  const redo = useCallback(() => {
    if (historyIndex >= history.length - 1) return
    const nextIndex = historyIndex + 1
    const target = history[nextIndex]
    setHistoryIndex(nextIndex)
    setConfig(target)
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href)
      url.searchParams.set('preset', encodeVibePreset(target))
      window.history.replaceState(null, '', url.toString())
    }
  }, [history, historyIndex])

  // Keyboard shortcut: press R to shuffle when not focused in inputs
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        (e.target as HTMLElement)?.isContentEditable
      ) {
        return
      }
      if (e.key.toLowerCase() === 'r') {
        e.preventDefault()
        shuffle()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [shuffle])

  const activeConfig = useMemo<VibePresetConfig>(
    () => (hoverOverride ? { ...config, ...hoverOverride } : config),
    [config, hoverOverride],
  )

  // Dynamically load active Google Font stylesheets for live preview fidelity
  useEffect(() => {
    if (typeof document === 'undefined') return
    const fontsToLoad = [activeConfig.font]
    if (
      activeConfig.fontHeading !== 'inherit' &&
      activeConfig.fontHeading !== activeConfig.font
    ) {
      fontsToLoad.push(activeConfig.fontHeading)
    }

    fontsToLoad.forEach((fontKey) => {
      const meta = FONT_FAMILY_VALUES[fontKey]
      if (!meta) return
      const id = `vibe-create-font-${fontKey}`
      if (!document.getElementById(id)) {
        const link = document.createElement('link')
        link.id = id
        link.rel = 'stylesheet'
        link.href = `https://fonts.googleapis.com/css2?family=${meta.googleImport}&display=swap`
        document.head.appendChild(link)
      }
    })
  }, [activeConfig.font, activeConfig.fontHeading])

  const presetCode = useMemo(() => encodeVibePreset(config), [config])

  const value = useMemo<CreateContextValue>(
    () => ({
      config,
      activeConfig,
      presetCode,
      locks,
      previewMode,
      focusedItem,
      canUndo: historyIndex > 0,
      canRedo: historyIndex < history.length - 1,
      setPreviewMode,
      setFocusedItem,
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
    }),
    [
      config,
      activeConfig,
      presetCode,
      locks,
      previewMode,
      focusedItem,
      historyIndex,
      history.length,
      setFocusedItem,
      updateField,
      applyStylePreset,
      applyPresetConfig,
      applyPresetInput,
      toggleLock,
      shuffle,
      reset,
      undo,
      redo,
    ],
  )

  return (
    <CreateContext.Provider value={value}>{children}</CreateContext.Provider>
  )
}

export function useCreateContext(): CreateContextValue {
  const ctx = useContext(CreateContext)
  if (!ctx) {
    throw new Error('useCreateContext must be used inside CreateProvider')
  }
  return ctx
}
