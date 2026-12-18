// Bit-packed Base62 preset codec and OKLCH theme resolver for Vibe UI.
// Browser- and CLI-safe with zero external dependencies.
//
// Rules for backward compatibility:
//   1. Never reorder existing value arrays — only append.
//   2. Put defaults at index 0.
//   3. Stay within 53 bits (JavaScript safe integer limit).

export const VIBE_STYLES = [
  'default',
  'glass',
  'glow',
  'retro',
  'cyberpunk',
] as const

export const VIBE_BASE_COLORS = [
  'neutral',
  'stone',
  'zinc',
  'gray',
  'mauve',
  'olive',
  'mist',
  'taupe',
] as const

export const VIBE_THEMES = [
  'neutral',
  'violet',
  'emerald',
  'blue',
  'amber',
  'cyan',
  'fuchsia',
  'green',
  'indigo',
  'lime',
  'orange',
  'pink',
  'purple',
  'red',
  'rose',
  'sky',
  'teal',
  'yellow',
  'stone',
  'zinc',
  'gray',
  'mauve',
  'olive',
  'mist',
  'taupe',
] as const

export const VIBE_CHART_COLORS = VIBE_THEMES

export const VIBE_FONTS = [
  'geist',
  'inter',
  'dm-sans',
  'plus-jakarta-sans',
  'space-grotesk',
  'manrope',
  'outfit',
  'oxanium',
  'jetbrains-mono',
  'geist-mono',
  'ibm-plex-sans',
  'montserrat',
  'playfair-display',
  'lora',
  'merriweather',
  'roboto',
] as const

export const VIBE_FONT_HEADINGS = ['inherit', ...VIBE_FONTS] as const

export const VIBE_RADII = [
  'default',
  'none',
  'sm',
  'md',
  'lg',
  'xl',
] as const

export const VIBE_MENU_ACCENTS = ['subtle', 'bold'] as const
export const VIBE_MENU_COLORS = ['default', 'inverted'] as const

export type VibeStyleName = (typeof VIBE_STYLES)[number]
export type VibeBaseColorName = (typeof VIBE_BASE_COLORS)[number]
export type VibeThemeName = (typeof VIBE_THEMES)[number]
export type VibeChartColorName = (typeof VIBE_CHART_COLORS)[number]
export type VibeFontName = (typeof VIBE_FONTS)[number]
export type VibeFontHeadingName = (typeof VIBE_FONT_HEADINGS)[number]
export type VibeRadiusName = (typeof VIBE_RADII)[number]
export type VibeMenuAccentName = (typeof VIBE_MENU_ACCENTS)[number]
export type VibeMenuColorName = (typeof VIBE_MENU_COLORS)[number]

export interface VibePresetConfig {
  style: VibeStyleName
  baseColor: VibeBaseColorName
  theme: VibeThemeName
  chartColor: VibeChartColorName
  font: VibeFontName
  fontHeading: VibeFontHeadingName
  radius: VibeRadiusName
  menuAccent: VibeMenuAccentName
  menuColor: VibeMenuColorName
}

const PRESET_FIELDS = [
  { key: 'menuColor', values: VIBE_MENU_COLORS, bits: 3 },
  { key: 'menuAccent', values: VIBE_MENU_ACCENTS, bits: 2 },
  { key: 'radius', values: VIBE_RADII, bits: 4 },
  { key: 'font', values: VIBE_FONTS, bits: 5 },
  { key: 'fontHeading', values: VIBE_FONT_HEADINGS, bits: 5 },
  { key: 'chartColor', values: VIBE_CHART_COLORS, bits: 6 },
  { key: 'theme', values: VIBE_THEMES, bits: 6 },
  { key: 'baseColor', values: VIBE_BASE_COLORS, bits: 4 },
  { key: 'style', values: VIBE_STYLES, bits: 4 },
] as const

export const DEFAULT_VIBE_PRESET: VibePresetConfig = {
  style: 'default',
  baseColor: 'neutral',
  theme: 'violet',
  chartColor: 'cyan',
  font: 'geist',
  fontHeading: 'inherit',
  radius: 'default',
  menuAccent: 'subtle',
  menuColor: 'default',
}

const BASE62 = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
const PRESET_VERSION = 'v'

export function toBase62(num: number): string {
  if (num === 0) return '0'
  let result = ''
  let n = num
  while (n > 0) {
    result = BASE62[n % 62] + result
    n = Math.floor(n / 62)
  }
  return result
}

export function fromBase62(str: string): number {
  let result = 0
  for (let i = 0; i < str.length; i++) {
    const idx = BASE62.indexOf(str[i])
    if (idx === -1) return -1
    result = result * 62 + idx
  }
  return result
}

export function isVibePresetCode(value: string): boolean {
  return (
    typeof value === 'string' &&
    value.length >= 2 &&
    value[0] === PRESET_VERSION &&
    /^[0-9A-Za-z]+$/.test(value.slice(1))
  )
}

export function encodeVibePreset(config: Partial<VibePresetConfig>): string {
  const merged: VibePresetConfig = { ...DEFAULT_VIBE_PRESET, ...config }
  let bits = 0
  let offset = 0
  for (const field of PRESET_FIELDS) {
    const val = merged[field.key] as string
    const idx = (field.values as readonly string[]).indexOf(val)
    bits += (idx === -1 ? 0 : idx) * 2 ** offset
    offset += field.bits
  }
  return PRESET_VERSION + toBase62(bits)
}

export function decodeVibePreset(code: string): VibePresetConfig | null {
  if (!isVibePresetCode(code)) return null
  const bits = fromBase62(code.slice(1))
  if (bits < 0) return null

  const result: Record<string, string> = {}
  let offset = 0
  for (const field of PRESET_FIELDS) {
    const idx = Math.floor(bits / 2 ** offset) % 2 ** field.bits
    result[field.key] =
      idx < field.values.length ? field.values[idx] : field.values[0]
    offset += field.bits
  }

  return result as unknown as VibePresetConfig
}

export const STYLE_DEFAULT_PRESETS: Record<
  VibeStyleName,
  Partial<VibePresetConfig>
> = {
  default: { style: 'default', baseColor: 'neutral', theme: 'violet', chartColor: 'cyan', radius: 'default' },
  glass: { style: 'glass', baseColor: 'mist', theme: 'sky', chartColor: 'cyan', radius: 'lg' },
  glow: { style: 'glow', baseColor: 'zinc', theme: 'violet', chartColor: 'fuchsia', radius: 'lg' },
  retro: { style: 'retro', baseColor: 'stone', theme: 'amber', chartColor: 'orange', radius: 'none' },
  cyberpunk: { style: 'cyberpunk', baseColor: 'zinc', theme: 'emerald', chartColor: 'teal', radius: 'none', font: 'jetbrains-mono' },
}

export function resolveVibePresetInput(input: string): VibePresetConfig | null {
  let trimmed = input.trim()
  if (trimmed.includes('preset=')) {
    const match = trimmed.match(/[?&]preset=([A-Za-z0-9]+)/)
    if (match?.[1]) {
      trimmed = match[1]
    }
  }
  if ((VIBE_STYLES as readonly string[]).includes(trimmed)) {
    return {
      ...DEFAULT_VIBE_PRESET,
      ...STYLE_DEFAULT_PRESETS[trimmed as VibeStyleName],
      style: trimmed as VibeStyleName,
    }
  }
  if (isVibePresetCode(trimmed)) {
    return decodeVibePreset(trimmed)
  }
  return null
}

export const RADIUS_VALUES: Record<VibeRadiusName, string> = {
  default: '0.625rem',
  none: '0rem',
  sm: '0.3rem',
  md: '0.5rem',
  lg: '0.75rem',
  xl: '1rem',
}

export const FONT_FAMILY_VALUES: Record<
  VibeFontName,
  { label: string; googleImport: string; stack: string }
> = {
  geist: {
    label: 'Geist',
    googleImport: 'Geist:wght@400;500;600;700',
    stack: "'Geist', sans-serif",
  },
  inter: {
    label: 'Inter',
    googleImport: 'Inter:wght@400;500;600;700',
    stack: "'Inter', sans-serif",
  },
  'dm-sans': {
    label: 'DM Sans',
    googleImport: 'DM+Sans:wght@400;500;600;700',
    stack: "'DM Sans', sans-serif",
  },
  'plus-jakarta-sans': {
    label: 'Plus Jakarta Sans',
    googleImport: 'Plus+Jakarta+Sans:wght@400;500;600;700',
    stack: "'Plus Jakarta Sans', sans-serif",
  },
  'space-grotesk': {
    label: 'Space Grotesk',
    googleImport: 'Space+Grotesk:wght@400;500;600;700',
    stack: "'Space Grotesk', sans-serif",
  },
  manrope: {
    label: 'Manrope',
    googleImport: 'Manrope:wght@400;500;600;700',
    stack: "'Manrope', sans-serif",
  },
  outfit: {
    label: 'Outfit',
    googleImport: 'Outfit:wght@400;500;600;700',
    stack: "'Outfit', sans-serif",
  },
  oxanium: {
    label: 'Oxanium',
    googleImport: 'Oxanium:wght@400;500;600;700',
    stack: "'Oxanium', sans-serif",
  },
  'jetbrains-mono': {
    label: 'JetBrains Mono',
    googleImport: 'JetBrains+Mono:wght@400;500;600;700',
    stack: "'JetBrains Mono', monospace",
  },
  'geist-mono': {
    label: 'Geist Mono',
    googleImport: 'Geist+Mono:wght@400;500;600;700',
    stack: "'Geist Mono', monospace",
  },
  'ibm-plex-sans': {
    label: 'IBM Plex Sans',
    googleImport: 'IBM+Plex+Sans:wght@400;500;600;700',
    stack: "'IBM Plex Sans', sans-serif",
  },
  montserrat: {
    label: 'Montserrat',
    googleImport: 'Montserrat:wght@400;500;600;700',
    stack: "'Montserrat', sans-serif",
  },
  'playfair-display': {
    label: 'Playfair Display',
    googleImport: 'Playfair+Display:wght@500;600;700',
    stack: "'Playfair Display', serif",
  },
  lora: {
    label: 'Lora',
    googleImport: 'Lora:wght@400;500;600;700',
    stack: "'Lora', serif",
  },
  merriweather: {
    label: 'Merriweather',
    googleImport: 'Merriweather:wght@400;700',
    stack: "'Merriweather', serif",
  },
  roboto: {
    label: 'Roboto',
    googleImport: 'Roboto:wght@400;500;700',
    stack: "'Roboto', sans-serif",
  },
}

export interface PaletteVars {
  light: Record<string, string>
  dark: Record<string, string>
}

export const BASE_COLOR_PALETTES: Record<VibeBaseColorName, PaletteVars> = {
  neutral: {
    light: {
      background: 'oklch(1 0 0)',
      foreground: 'oklch(0.145 0 0)',
      card: 'oklch(1 0 0)',
      'card-foreground': 'oklch(0.145 0 0)',
      popover: 'oklch(1 0 0)',
      'popover-foreground': 'oklch(0.145 0 0)',
      primary: 'oklch(0.205 0 0)',
      'primary-foreground': 'oklch(0.985 0 0)',
      secondary: 'oklch(0.97 0 0)',
      'secondary-foreground': 'oklch(0.205 0 0)',
      muted: 'oklch(0.97 0 0)',
      'muted-foreground': 'oklch(0.556 0 0)',
      accent: 'oklch(0.97 0 0)',
      'accent-foreground': 'oklch(0.205 0 0)',
      destructive: 'oklch(0.577 0.245 27.325)',
      'destructive-foreground': 'oklch(0.985 0 0)',
      border: 'oklch(0.922 0 0)',
      input: 'oklch(0.922 0 0)',
      ring: 'oklch(0.708 0 0)',
    },
    dark: {
      background: 'oklch(0.145 0 0)',
      foreground: 'oklch(0.985 0 0)',
      card: 'oklch(0.205 0 0)',
      'card-foreground': 'oklch(0.985 0 0)',
      popover: 'oklch(0.205 0 0)',
      'popover-foreground': 'oklch(0.985 0 0)',
      primary: 'oklch(0.922 0 0)',
      'primary-foreground': 'oklch(0.205 0 0)',
      secondary: 'oklch(0.269 0 0)',
      'secondary-foreground': 'oklch(0.985 0 0)',
      muted: 'oklch(0.269 0 0)',
      'muted-foreground': 'oklch(0.708 0 0)',
      accent: 'oklch(0.269 0 0)',
      'accent-foreground': 'oklch(0.985 0 0)',
      destructive: 'oklch(0.704 0.191 22.216)',
      'destructive-foreground': 'oklch(0.985 0 0)',
      border: 'oklch(1 0 0 / 10%)',
      input: 'oklch(1 0 0 / 15%)',
      ring: 'oklch(0.556 0 0)',
    },
  },
  stone: {
    light: {
      background: 'oklch(1 0 0)',
      foreground: 'oklch(0.147 0.004 49.25)',
      card: 'oklch(1 0 0)',
      'card-foreground': 'oklch(0.147 0.004 49.25)',
      popover: 'oklch(1 0 0)',
      'popover-foreground': 'oklch(0.147 0.004 49.25)',
      primary: 'oklch(0.216 0.006 56.043)',
      'primary-foreground': 'oklch(0.985 0.001 106.423)',
      secondary: 'oklch(0.97 0.001 106.424)',
      'secondary-foreground': 'oklch(0.216 0.006 56.043)',
      muted: 'oklch(0.97 0.001 106.424)',
      'muted-foreground': 'oklch(0.553 0.013 58.071)',
      accent: 'oklch(0.97 0.001 106.424)',
      'accent-foreground': 'oklch(0.216 0.006 56.043)',
      destructive: 'oklch(0.577 0.245 27.325)',
      'destructive-foreground': 'oklch(0.985 0 0)',
      border: 'oklch(0.923 0.003 48.717)',
      input: 'oklch(0.923 0.003 48.717)',
      ring: 'oklch(0.709 0.01 56.259)',
    },
    dark: {
      background: 'oklch(0.147 0.004 49.25)',
      foreground: 'oklch(0.985 0.001 106.423)',
      card: 'oklch(0.216 0.006 56.043)',
      'card-foreground': 'oklch(0.985 0.001 106.423)',
      popover: 'oklch(0.216 0.006 56.043)',
      'popover-foreground': 'oklch(0.985 0.001 106.423)',
      primary: 'oklch(0.923 0.003 48.717)',
      'primary-foreground': 'oklch(0.216 0.006 56.043)',
      secondary: 'oklch(0.268 0.007 34.298)',
      'secondary-foreground': 'oklch(0.985 0.001 106.423)',
      muted: 'oklch(0.268 0.007 34.298)',
      'muted-foreground': 'oklch(0.709 0.01 56.259)',
      accent: 'oklch(0.268 0.007 34.298)',
      'accent-foreground': 'oklch(0.985 0.001 106.423)',
      destructive: 'oklch(0.704 0.191 22.216)',
      'destructive-foreground': 'oklch(0.985 0 0)',
      border: 'oklch(1 0 0 / 10%)',
      input: 'oklch(1 0 0 / 15%)',
      ring: 'oklch(0.553 0.013 58.071)',
    },
  },
  zinc: {
    light: {
      background: 'oklch(1 0 0)',
      foreground: 'oklch(0.141 0.005 285.823)',
      card: 'oklch(1 0 0)',
      'card-foreground': 'oklch(0.141 0.005 285.823)',
      popover: 'oklch(1 0 0)',
      'popover-foreground': 'oklch(0.141 0.005 285.823)',
      primary: 'oklch(0.21 0.006 285.885)',
      'primary-foreground': 'oklch(0.985 0 0)',
      secondary: 'oklch(0.967 0.001 286.375)',
      'secondary-foreground': 'oklch(0.21 0.006 285.885)',
      muted: 'oklch(0.967 0.001 286.375)',
      'muted-foreground': 'oklch(0.552 0.016 285.938)',
      accent: 'oklch(0.967 0.001 286.375)',
      'accent-foreground': 'oklch(0.21 0.006 285.885)',
      destructive: 'oklch(0.577 0.245 27.325)',
      'destructive-foreground': 'oklch(0.985 0 0)',
      border: 'oklch(0.92 0.004 286.32)',
      input: 'oklch(0.92 0.004 286.32)',
      ring: 'oklch(0.705 0.015 286.067)',
    },
    dark: {
      background: 'oklch(0.141 0.005 285.823)',
      foreground: 'oklch(0.985 0 0)',
      card: 'oklch(0.21 0.006 285.885)',
      'card-foreground': 'oklch(0.985 0 0)',
      popover: 'oklch(0.21 0.006 285.885)',
      'popover-foreground': 'oklch(0.985 0 0)',
      primary: 'oklch(0.92 0.004 286.32)',
      'primary-foreground': 'oklch(0.21 0.006 285.885)',
      secondary: 'oklch(0.274 0.006 286.033)',
      'secondary-foreground': 'oklch(0.985 0 0)',
      muted: 'oklch(0.274 0.006 286.033)',
      'muted-foreground': 'oklch(0.705 0.015 286.067)',
      accent: 'oklch(0.274 0.006 286.033)',
      'accent-foreground': 'oklch(0.985 0 0)',
      destructive: 'oklch(0.704 0.191 22.216)',
      'destructive-foreground': 'oklch(0.985 0 0)',
      border: 'oklch(1 0 0 / 10%)',
      input: 'oklch(1 0 0 / 15%)',
      ring: 'oklch(0.552 0.016 285.938)',
    },
  },
  gray: {
    light: {
      background: 'oklch(1 0 0)',
      foreground: 'oklch(0.13 0.028 261.692)',
      card: 'oklch(1 0 0)',
      'card-foreground': 'oklch(0.13 0.028 261.692)',
      popover: 'oklch(1 0 0)',
      'popover-foreground': 'oklch(0.13 0.028 261.692)',
      primary: 'oklch(0.21 0.034 264.665)',
      'primary-foreground': 'oklch(0.985 0.002 247.839)',
      secondary: 'oklch(0.967 0.003 264.542)',
      'secondary-foreground': 'oklch(0.21 0.034 264.665)',
      muted: 'oklch(0.967 0.003 264.542)',
      'muted-foreground': 'oklch(0.551 0.027 264.364)',
      accent: 'oklch(0.967 0.003 264.542)',
      'accent-foreground': 'oklch(0.21 0.034 264.665)',
      destructive: 'oklch(0.577 0.245 27.325)',
      'destructive-foreground': 'oklch(0.985 0 0)',
      border: 'oklch(0.928 0.006 264.531)',
      input: 'oklch(0.928 0.006 264.531)',
      ring: 'oklch(0.707 0.022 261.325)',
    },
    dark: {
      background: 'oklch(0.13 0.028 261.692)',
      foreground: 'oklch(0.985 0.002 247.839)',
      card: 'oklch(0.21 0.034 264.665)',
      'card-foreground': 'oklch(0.985 0.002 247.839)',
      popover: 'oklch(0.21 0.034 264.665)',
      'popover-foreground': 'oklch(0.985 0.002 247.839)',
      primary: 'oklch(0.928 0.006 264.531)',
      'primary-foreground': 'oklch(0.21 0.034 264.665)',
      secondary: 'oklch(0.278 0.033 256.848)',
      'secondary-foreground': 'oklch(0.985 0.002 247.839)',
      muted: 'oklch(0.278 0.033 256.848)',
      'muted-foreground': 'oklch(0.707 0.022 261.325)',
      accent: 'oklch(0.278 0.033 256.848)',
      'accent-foreground': 'oklch(0.985 0.002 247.839)',
      destructive: 'oklch(0.704 0.191 22.216)',
      'destructive-foreground': 'oklch(0.985 0 0)',
      border: 'oklch(1 0 0 / 10%)',
      input: 'oklch(1 0 0 / 15%)',
      ring: 'oklch(0.551 0.027 264.364)',
    },
  },
  mauve: {
    light: {
      background: 'oklch(1 0 0)',
      foreground: 'oklch(0.145 0.008 326)',
      card: 'oklch(1 0 0)',
      'card-foreground': 'oklch(0.145 0.008 326)',
      popover: 'oklch(1 0 0)',
      'popover-foreground': 'oklch(0.145 0.008 326)',
      primary: 'oklch(0.212 0.019 322.12)',
      'primary-foreground': 'oklch(0.985 0 0)',
      secondary: 'oklch(0.96 0.003 325.6)',
      'secondary-foreground': 'oklch(0.212 0.019 322.12)',
      muted: 'oklch(0.96 0.003 325.6)',
      'muted-foreground': 'oklch(0.542 0.034 322.5)',
      accent: 'oklch(0.96 0.003 325.6)',
      'accent-foreground': 'oklch(0.212 0.019 322.12)',
      destructive: 'oklch(0.577 0.245 27.325)',
      'destructive-foreground': 'oklch(0.985 0 0)',
      border: 'oklch(0.922 0.005 325.62)',
      input: 'oklch(0.922 0.005 325.62)',
      ring: 'oklch(0.711 0.019 323.02)',
    },
    dark: {
      background: 'oklch(0.145 0.008 326)',
      foreground: 'oklch(0.985 0 0)',
      card: 'oklch(0.212 0.019 322.12)',
      'card-foreground': 'oklch(0.985 0 0)',
      popover: 'oklch(0.212 0.019 322.12)',
      'popover-foreground': 'oklch(0.985 0 0)',
      primary: 'oklch(0.922 0.005 325.62)',
      'primary-foreground': 'oklch(0.212 0.019 322.12)',
      secondary: 'oklch(0.263 0.024 320.12)',
      'secondary-foreground': 'oklch(0.985 0 0)',
      muted: 'oklch(0.263 0.024 320.12)',
      'muted-foreground': 'oklch(0.711 0.019 323.02)',
      accent: 'oklch(0.263 0.024 320.12)',
      'accent-foreground': 'oklch(0.985 0 0)',
      destructive: 'oklch(0.704 0.191 22.216)',
      'destructive-foreground': 'oklch(0.985 0 0)',
      border: 'oklch(1 0 0 / 10%)',
      input: 'oklch(1 0 0 / 15%)',
      ring: 'oklch(0.542 0.034 322.5)',
    },
  },
  olive: {
    light: {
      background: 'oklch(1 0 0)',
      foreground: 'oklch(0.153 0.006 107.1)',
      card: 'oklch(1 0 0)',
      'card-foreground': 'oklch(0.153 0.006 107.1)',
      popover: 'oklch(1 0 0)',
      'popover-foreground': 'oklch(0.153 0.006 107.1)',
      primary: 'oklch(0.228 0.013 107.4)',
      'primary-foreground': 'oklch(0.988 0.003 106.5)',
      secondary: 'oklch(0.966 0.005 106.5)',
      'secondary-foreground': 'oklch(0.228 0.013 107.4)',
      muted: 'oklch(0.966 0.005 106.5)',
      'muted-foreground': 'oklch(0.58 0.031 107.3)',
      accent: 'oklch(0.966 0.005 106.5)',
      'accent-foreground': 'oklch(0.228 0.013 107.4)',
      destructive: 'oklch(0.577 0.245 27.325)',
      'destructive-foreground': 'oklch(0.985 0 0)',
      border: 'oklch(0.93 0.007 106.5)',
      input: 'oklch(0.93 0.007 106.5)',
      ring: 'oklch(0.737 0.021 106.9)',
    },
    dark: {
      background: 'oklch(0.153 0.006 107.1)',
      foreground: 'oklch(0.988 0.003 106.5)',
      card: 'oklch(0.228 0.013 107.4)',
      'card-foreground': 'oklch(0.988 0.003 106.5)',
      popover: 'oklch(0.228 0.013 107.4)',
      'popover-foreground': 'oklch(0.988 0.003 106.5)',
      primary: 'oklch(0.93 0.007 106.5)',
      'primary-foreground': 'oklch(0.228 0.013 107.4)',
      secondary: 'oklch(0.286 0.016 107.4)',
      'secondary-foreground': 'oklch(0.988 0.003 106.5)',
      muted: 'oklch(0.286 0.016 107.4)',
      'muted-foreground': 'oklch(0.737 0.021 106.9)',
      accent: 'oklch(0.286 0.016 107.4)',
      'accent-foreground': 'oklch(0.988 0.003 106.5)',
      destructive: 'oklch(0.704 0.191 22.216)',
      'destructive-foreground': 'oklch(0.985 0 0)',
      border: 'oklch(1 0 0 / 10%)',
      input: 'oklch(1 0 0 / 15%)',
      ring: 'oklch(0.58 0.031 107.3)',
    },
  },
  mist: {
    light: {
      background: 'oklch(1 0 0)',
      foreground: 'oklch(0.148 0.004 228.8)',
      card: 'oklch(1 0 0)',
      'card-foreground': 'oklch(0.148 0.004 228.8)',
      popover: 'oklch(1 0 0)',
      'popover-foreground': 'oklch(0.148 0.004 228.8)',
      primary: 'oklch(0.218 0.008 223.9)',
      'primary-foreground': 'oklch(0.987 0.002 197.1)',
      secondary: 'oklch(0.963 0.002 197.1)',
      'secondary-foreground': 'oklch(0.218 0.008 223.9)',
      muted: 'oklch(0.963 0.002 197.1)',
      'muted-foreground': 'oklch(0.56 0.021 213.5)',
      accent: 'oklch(0.963 0.002 197.1)',
      'accent-foreground': 'oklch(0.218 0.008 223.9)',
      destructive: 'oklch(0.577 0.245 27.325)',
      'destructive-foreground': 'oklch(0.985 0 0)',
      border: 'oklch(0.925 0.005 214.3)',
      input: 'oklch(0.925 0.005 214.3)',
      ring: 'oklch(0.723 0.014 214.4)',
    },
    dark: {
      background: 'oklch(0.148 0.004 228.8)',
      foreground: 'oklch(0.987 0.002 197.1)',
      card: 'oklch(0.218 0.008 223.9)',
      'card-foreground': 'oklch(0.987 0.002 197.1)',
      popover: 'oklch(0.218 0.008 223.9)',
      'popover-foreground': 'oklch(0.987 0.002 197.1)',
      primary: 'oklch(0.925 0.005 214.3)',
      'primary-foreground': 'oklch(0.218 0.008 223.9)',
      secondary: 'oklch(0.275 0.011 216.9)',
      'secondary-foreground': 'oklch(0.987 0.002 197.1)',
      muted: 'oklch(0.275 0.011 216.9)',
      'muted-foreground': 'oklch(0.723 0.014 214.4)',
      accent: 'oklch(0.275 0.011 216.9)',
      'accent-foreground': 'oklch(0.987 0.002 197.1)',
      destructive: 'oklch(0.704 0.191 22.216)',
      'destructive-foreground': 'oklch(0.985 0 0)',
      border: 'oklch(1 0 0 / 10%)',
      input: 'oklch(1 0 0 / 15%)',
      ring: 'oklch(0.56 0.021 213.5)',
    },
  },
  taupe: {
    light: {
      background: 'oklch(1 0 0)',
      foreground: 'oklch(0.147 0.004 49.3)',
      card: 'oklch(1 0 0)',
      'card-foreground': 'oklch(0.147 0.004 49.3)',
      popover: 'oklch(1 0 0)',
      'popover-foreground': 'oklch(0.147 0.004 49.3)',
      primary: 'oklch(0.214 0.009 43.1)',
      'primary-foreground': 'oklch(0.986 0.002 67.8)',
      secondary: 'oklch(0.96 0.002 17.2)',
      'secondary-foreground': 'oklch(0.214 0.009 43.1)',
      muted: 'oklch(0.96 0.002 17.2)',
      'muted-foreground': 'oklch(0.547 0.021 43.1)',
      accent: 'oklch(0.96 0.002 17.2)',
      'accent-foreground': 'oklch(0.214 0.009 43.1)',
      destructive: 'oklch(0.577 0.245 27.325)',
      'destructive-foreground': 'oklch(0.985 0 0)',
      border: 'oklch(0.922 0.005 34.3)',
      input: 'oklch(0.922 0.005 34.3)',
      ring: 'oklch(0.714 0.014 41.2)',
    },
    dark: {
      background: 'oklch(0.147 0.004 49.3)',
      foreground: 'oklch(0.986 0.002 67.8)',
      card: 'oklch(0.214 0.009 43.1)',
      'card-foreground': 'oklch(0.986 0.002 67.8)',
      popover: 'oklch(0.214 0.009 43.1)',
      'popover-foreground': 'oklch(0.986 0.002 67.8)',
      primary: 'oklch(0.922 0.005 34.3)',
      'primary-foreground': 'oklch(0.214 0.009 43.1)',
      secondary: 'oklch(0.268 0.011 36.5)',
      'secondary-foreground': 'oklch(0.986 0.002 67.8)',
      muted: 'oklch(0.268 0.011 36.5)',
      'muted-foreground': 'oklch(0.714 0.014 41.2)',
      accent: 'oklch(0.268 0.011 36.5)',
      'accent-foreground': 'oklch(0.986 0.002 67.8)',
      destructive: 'oklch(0.704 0.191 22.216)',
      'destructive-foreground': 'oklch(0.985 0 0)',
      border: 'oklch(1 0 0 / 10%)',
      input: 'oklch(1 0 0 / 15%)',
      ring: 'oklch(0.547 0.021 43.1)',
    },
  },
}

interface AccentScale {
  primaryLight: string
  primaryForegroundLight: string
  primaryDark: string
  primaryForegroundDark: string
  charts: [string, string, string, string, string]
}

export const ACCENT_THEMES: Record<VibeThemeName, AccentScale> = {
  neutral: {
    primaryLight: 'oklch(0.205 0 0)',
    primaryForegroundLight: 'oklch(0.985 0 0)',
    primaryDark: 'oklch(0.922 0 0)',
    primaryForegroundDark: 'oklch(0.205 0 0)',
    charts: ['oklch(0.87 0 0)', 'oklch(0.556 0 0)', 'oklch(0.439 0 0)', 'oklch(0.371 0 0)', 'oklch(0.269 0 0)'],
  },
  stone: {
    primaryLight: 'oklch(0.216 0.006 56.043)',
    primaryForegroundLight: 'oklch(0.985 0.001 106.423)',
    primaryDark: 'oklch(0.923 0.003 48.717)',
    primaryForegroundDark: 'oklch(0.216 0.006 56.043)',
    charts: ['oklch(0.869 0.005 56.366)', 'oklch(0.553 0.013 58.071)', 'oklch(0.444 0.011 73.639)', 'oklch(0.374 0.01 67.558)', 'oklch(0.268 0.007 34.298)'],
  },
  zinc: {
    primaryLight: 'oklch(0.21 0.006 285.885)',
    primaryForegroundLight: 'oklch(0.985 0 0)',
    primaryDark: 'oklch(0.92 0.004 286.32)',
    primaryForegroundDark: 'oklch(0.21 0.006 285.885)',
    charts: ['oklch(0.871 0.006 286.286)', 'oklch(0.552 0.016 285.938)', 'oklch(0.442 0.017 285.786)', 'oklch(0.37 0.013 285.805)', 'oklch(0.274 0.006 286.033)'],
  },
  gray: {
    primaryLight: 'oklch(0.21 0.034 264.665)',
    primaryForegroundLight: 'oklch(0.985 0.002 247.839)',
    primaryDark: 'oklch(0.928 0.006 264.531)',
    primaryForegroundDark: 'oklch(0.21 0.034 264.665)',
    charts: ['oklch(0.87 0.01 264)', 'oklch(0.551 0.027 264.364)', 'oklch(0.446 0.03 256.8)', 'oklch(0.373 0.034 259.7)', 'oklch(0.278 0.033 256.8)'],
  },
  mauve: {
    primaryLight: 'oklch(0.212 0.019 322.12)',
    primaryForegroundLight: 'oklch(0.985 0 0)',
    primaryDark: 'oklch(0.922 0.005 325.62)',
    primaryForegroundDark: 'oklch(0.212 0.019 322.12)',
    charts: ['oklch(0.865 0.012 325.68)', 'oklch(0.542 0.034 322.5)', 'oklch(0.435 0.029 321.78)', 'oklch(0.364 0.029 323.89)', 'oklch(0.263 0.024 320.12)'],
  },
  olive: {
    primaryLight: 'oklch(0.228 0.013 107.4)',
    primaryForegroundLight: 'oklch(0.988 0.003 106.5)',
    primaryDark: 'oklch(0.93 0.007 106.5)',
    primaryForegroundDark: 'oklch(0.228 0.013 107.4)',
    charts: ['oklch(0.88 0.011 106.6)', 'oklch(0.58 0.031 107.3)', 'oklch(0.466 0.025 107.3)', 'oklch(0.394 0.023 107.4)', 'oklch(0.286 0.016 107.4)'],
  },
  mist: {
    primaryLight: 'oklch(0.218 0.008 223.9)',
    primaryForegroundLight: 'oklch(0.987 0.002 197.1)',
    primaryDark: 'oklch(0.925 0.005 214.3)',
    primaryForegroundDark: 'oklch(0.218 0.008 223.9)',
    charts: ['oklch(0.872 0.007 219.6)', 'oklch(0.56 0.021 213.5)', 'oklch(0.45 0.017 213.2)', 'oklch(0.378 0.015 216)', 'oklch(0.275 0.011 216.9)'],
  },
  taupe: {
    primaryLight: 'oklch(0.214 0.009 43.1)',
    primaryForegroundLight: 'oklch(0.986 0.002 67.8)',
    primaryDark: 'oklch(0.922 0.005 34.3)',
    primaryForegroundDark: 'oklch(0.214 0.009 43.1)',
    charts: ['oklch(0.868 0.007 39.5)', 'oklch(0.547 0.021 43.1)', 'oklch(0.438 0.017 39.3)', 'oklch(0.367 0.016 35.7)', 'oklch(0.268 0.011 36.5)'],
  },
  violet: {
    primaryLight: 'oklch(0.491 0.27 292.581)',
    primaryForegroundLight: 'oklch(0.969 0.016 293.756)',
    primaryDark: 'oklch(0.606 0.25 292.717)',
    primaryForegroundDark: 'oklch(0.969 0.016 293.756)',
    charts: ['oklch(0.811 0.111 293.571)', 'oklch(0.606 0.25 292.717)', 'oklch(0.541 0.281 293.009)', 'oklch(0.491 0.27 292.581)', 'oklch(0.432 0.232 292.759)'],
  },
  emerald: {
    primaryLight: 'oklch(0.508 0.118 165.612)',
    primaryForegroundLight: 'oklch(0.979 0.021 166.113)',
    primaryDark: 'oklch(0.696 0.17 162.48)',
    primaryForegroundDark: 'oklch(0.262 0.051 172.552)',
    charts: ['oklch(0.845 0.143 164.978)', 'oklch(0.696 0.17 162.48)', 'oklch(0.596 0.145 163.225)', 'oklch(0.508 0.118 165.612)', 'oklch(0.432 0.095 166.913)'],
  },
  blue: {
    primaryLight: 'oklch(0.488 0.243 264.376)',
    primaryForegroundLight: 'oklch(0.97 0.014 254.604)',
    primaryDark: 'oklch(0.623 0.214 259.815)',
    primaryForegroundDark: 'oklch(0.97 0.014 254.604)',
    charts: ['oklch(0.809 0.105 251.813)', 'oklch(0.623 0.214 259.815)', 'oklch(0.546 0.245 262.881)', 'oklch(0.488 0.243 264.376)', 'oklch(0.424 0.199 265.638)'],
  },
  amber: {
    primaryLight: 'oklch(0.555 0.163 48.998)',
    primaryForegroundLight: 'oklch(0.987 0.022 95.277)',
    primaryDark: 'oklch(0.769 0.188 70.08)',
    primaryForegroundDark: 'oklch(0.279 0.077 45.635)',
    charts: ['oklch(0.879 0.169 91.605)', 'oklch(0.769 0.188 70.08)', 'oklch(0.666 0.179 58.318)', 'oklch(0.555 0.163 48.998)', 'oklch(0.473 0.137 46.201)'],
  },
  cyan: {
    primaryLight: 'oklch(0.52 0.105 223.128)',
    primaryForegroundLight: 'oklch(0.984 0.019 200.873)',
    primaryDark: 'oklch(0.715 0.143 215.221)',
    primaryForegroundDark: 'oklch(0.302 0.056 229.695)',
    charts: ['oklch(0.865 0.127 207.078)', 'oklch(0.715 0.143 215.221)', 'oklch(0.609 0.126 221.723)', 'oklch(0.52 0.105 223.128)', 'oklch(0.45 0.085 224.283)'],
  },
  fuchsia: {
    primaryLight: 'oklch(0.518 0.253 323.949)',
    primaryForegroundLight: 'oklch(0.977 0.017 320.058)',
    primaryDark: 'oklch(0.667 0.295 322.15)',
    primaryForegroundDark: 'oklch(0.977 0.017 320.058)',
    charts: ['oklch(0.833 0.145 321.434)', 'oklch(0.667 0.295 322.15)', 'oklch(0.591 0.293 322.896)', 'oklch(0.518 0.253 323.949)', 'oklch(0.452 0.211 324.591)'],
  },
  green: {
    primaryLight: 'oklch(0.527 0.154 150.069)',
    primaryForegroundLight: 'oklch(0.982 0.018 155.826)',
    primaryDark: 'oklch(0.723 0.219 149.579)',
    primaryForegroundDark: 'oklch(0.266 0.065 152.934)',
    charts: ['oklch(0.871 0.15 154.449)', 'oklch(0.723 0.219 149.579)', 'oklch(0.627 0.194 149.214)', 'oklch(0.527 0.154 150.069)', 'oklch(0.448 0.119 151.328)'],
  },
  indigo: {
    primaryLight: 'oklch(0.457 0.24 277.023)',
    primaryForegroundLight: 'oklch(0.962 0.018 272.314)',
    primaryDark: 'oklch(0.585 0.233 277.117)',
    primaryForegroundDark: 'oklch(0.962 0.018 272.314)',
    charts: ['oklch(0.785 0.115 274.713)', 'oklch(0.585 0.233 277.117)', 'oklch(0.511 0.262 276.966)', 'oklch(0.457 0.24 277.023)', 'oklch(0.398 0.195 277.366)'],
  },
  lime: {
    primaryLight: 'oklch(0.841 0.238 128.85)',
    primaryForegroundLight: 'oklch(0.405 0.101 131.063)',
    primaryDark: 'oklch(0.768 0.233 130.85)',
    primaryForegroundDark: 'oklch(0.274 0.072 132.109)',
    charts: ['oklch(0.897 0.196 126.665)', 'oklch(0.768 0.233 130.85)', 'oklch(0.648 0.2 131.684)', 'oklch(0.532 0.157 131.589)', 'oklch(0.453 0.124 130.933)'],
  },
  orange: {
    primaryLight: 'oklch(0.553 0.195 38.402)',
    primaryForegroundLight: 'oklch(0.98 0.016 73.684)',
    primaryDark: 'oklch(0.705 0.213 47.604)',
    primaryForegroundDark: 'oklch(0.98 0.016 73.684)',
    charts: ['oklch(0.837 0.128 66.29)', 'oklch(0.705 0.213 47.604)', 'oklch(0.646 0.222 41.116)', 'oklch(0.553 0.195 38.402)', 'oklch(0.47 0.157 37.304)'],
  },
  pink: {
    primaryLight: 'oklch(0.525 0.223 3.958)',
    primaryForegroundLight: 'oklch(0.971 0.014 343.198)',
    primaryDark: 'oklch(0.656 0.241 354.308)',
    primaryForegroundDark: 'oklch(0.971 0.014 343.198)',
    charts: ['oklch(0.823 0.12 346.018)', 'oklch(0.656 0.241 354.308)', 'oklch(0.592 0.249 0.584)', 'oklch(0.525 0.223 3.958)', 'oklch(0.459 0.187 3.815)'],
  },
  purple: {
    primaryLight: 'oklch(0.496 0.265 301.924)',
    primaryForegroundLight: 'oklch(0.977 0.014 308.299)',
    primaryDark: 'oklch(0.627 0.265 303.9)',
    primaryForegroundDark: 'oklch(0.977 0.014 308.299)',
    charts: ['oklch(0.827 0.119 306.383)', 'oklch(0.627 0.265 303.9)', 'oklch(0.558 0.288 302.321)', 'oklch(0.496 0.265 301.924)', 'oklch(0.438 0.218 303.724)'],
  },
  red: {
    primaryLight: 'oklch(0.505 0.213 27.518)',
    primaryForegroundLight: 'oklch(0.971 0.013 17.38)',
    primaryDark: 'oklch(0.637 0.237 25.331)',
    primaryForegroundDark: 'oklch(0.971 0.013 17.38)',
    charts: ['oklch(0.808 0.114 19.571)', 'oklch(0.637 0.237 25.331)', 'oklch(0.577 0.245 27.325)', 'oklch(0.505 0.213 27.518)', 'oklch(0.444 0.177 26.899)'],
  },
  rose: {
    primaryLight: 'oklch(0.514 0.222 16.935)',
    primaryForegroundLight: 'oklch(0.969 0.015 12.422)',
    primaryDark: 'oklch(0.645 0.246 16.439)',
    primaryForegroundDark: 'oklch(0.969 0.015 12.422)',
    charts: ['oklch(0.81 0.117 11.638)', 'oklch(0.645 0.246 16.439)', 'oklch(0.586 0.253 17.585)', 'oklch(0.514 0.222 16.935)', 'oklch(0.455 0.188 13.697)'],
  },
  sky: {
    primaryLight: 'oklch(0.5 0.134 242.749)',
    primaryForegroundLight: 'oklch(0.977 0.013 236.62)',
    primaryDark: 'oklch(0.685 0.169 237.323)',
    primaryForegroundDark: 'oklch(0.293 0.066 243.157)',
    charts: ['oklch(0.828 0.111 230.318)', 'oklch(0.685 0.169 237.323)', 'oklch(0.588 0.158 241.966)', 'oklch(0.5 0.134 242.749)', 'oklch(0.443 0.11 240.79)'],
  },
  teal: {
    primaryLight: 'oklch(0.511 0.096 186.391)',
    primaryForegroundLight: 'oklch(0.984 0.014 180.72)',
    primaryDark: 'oklch(0.704 0.14 182.503)',
    primaryForegroundDark: 'oklch(0.277 0.046 192.524)',
    charts: ['oklch(0.855 0.138 181.071)', 'oklch(0.704 0.14 182.503)', 'oklch(0.6 0.118 184.704)', 'oklch(0.511 0.096 186.391)', 'oklch(0.437 0.078 188.216)'],
  },
  yellow: {
    primaryLight: 'oklch(0.852 0.199 91.936)',
    primaryForegroundLight: 'oklch(0.421 0.095 57.708)',
    primaryDark: 'oklch(0.795 0.184 86.047)',
    primaryForegroundDark: 'oklch(0.421 0.095 57.708)',
    charts: ['oklch(0.905 0.182 98.111)', 'oklch(0.795 0.184 86.047)', 'oklch(0.681 0.162 75.834)', 'oklch(0.554 0.135 66.442)', 'oklch(0.476 0.114 61.907)'],
  },
}

export interface ResolvedThemeCssVars {
  light: Record<string, string>
  dark: Record<string, string>
  radius: string
  fontFamily: string
  headingFontFamily: string
}

export function buildVibeThemeCssVars(
  config: VibePresetConfig,
): ResolvedThemeCssVars {
  const base = BASE_COLOR_PALETTES[config.baseColor] ?? BASE_COLOR_PALETTES.neutral
  const accent = ACCENT_THEMES[config.theme] ?? ACCENT_THEMES.neutral
  const chartScale =
    ACCENT_THEMES[config.chartColor] ?? ACCENT_THEMES[config.theme] ?? ACCENT_THEMES.cyan

  const effectiveRadius =
    config.radius === 'default'
      ? config.style === 'retro' || config.style === 'cyberpunk'
        ? '0rem'
        : config.style === 'glass' || config.style === 'glow'
          ? '0.75rem'
          : RADIUS_VALUES.default
      : RADIUS_VALUES[config.radius]

  const light: Record<string, string> = {
    ...base.light,
    radius: effectiveRadius,
    ...(config.theme !== config.baseColor
      ? {
          primary: accent.primaryLight,
          'primary-foreground': accent.primaryForegroundLight,
          ring: accent.primaryLight,
        }
      : {}),
    'chart-1': chartScale.charts[0],
    'chart-2': chartScale.charts[1],
    'chart-3': chartScale.charts[2],
    'chart-4': chartScale.charts[3],
    'chart-5': chartScale.charts[4],
  }

  const dark: Record<string, string> = {
    ...base.dark,
    ...(config.theme !== config.baseColor
      ? {
          primary: accent.primaryDark,
          'primary-foreground': accent.primaryForegroundDark,
          ring: accent.primaryDark,
        }
      : {}),
    'chart-1': chartScale.charts[0],
    'chart-2': chartScale.charts[1],
    'chart-3': chartScale.charts[2],
    'chart-4': chartScale.charts[3],
    'chart-5': chartScale.charts[4],
  }

  if (config.menuAccent === 'bold' && config.theme !== config.baseColor) {
    light.accent = accent.primaryLight
    light['accent-foreground'] = accent.primaryForegroundLight
    dark.accent = accent.primaryDark
    dark['accent-foreground'] = accent.primaryForegroundDark
  }

  const fontMeta = FONT_FAMILY_VALUES[config.font] ?? FONT_FAMILY_VALUES.geist
  const headingMeta =
    config.fontHeading === 'inherit'
      ? fontMeta
      : (FONT_FAMILY_VALUES[config.fontHeading] ?? fontMeta)

  return {
    light,
    dark,
    radius: effectiveRadius,
    fontFamily: fontMeta.stack,
    headingFontFamily: headingMeta.stack,
  }
}

export function generateVibeThemeCss(config: VibePresetConfig): string {
  const vars = buildVibeThemeCssVars(config)
  const fontMeta = FONT_FAMILY_VALUES[config.font] ?? FONT_FAMILY_VALUES.geist
  const headingMeta =
    config.fontHeading !== 'inherit' && config.fontHeading !== config.font
      ? FONT_FAMILY_VALUES[config.fontHeading]
      : null

  const formatVars = (record: Record<string, string>) =>
    Object.entries(record)
      .map(([k, v]) => `  --${k}: ${v};`)
      .join('\n')

  const imports = [
    `@import url("https://fonts.googleapis.com/css2?family=${fontMeta.googleImport}&display=swap");`,
    headingMeta
      ? `@import url("https://fonts.googleapis.com/css2?family=${headingMeta.googleImport}&display=swap");`
      : null,
  ]
    .filter(Boolean)
    .join('\n')

  const presetCode = encodeVibePreset(config)

  return `/* Vibe UI Preset: ${presetCode} (style=${config.style}, base=${config.baseColor}, theme=${config.theme}) */
${imports}
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));

@theme inline {
  --font-sans: ${vars.fontFamily};
  --font-heading: ${vars.headingFontFamily};
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);
  --radius-sm: calc(var(--radius) * 0.6);
  --radius-md: calc(var(--radius) * 0.8);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) * 1.4);
}

:root {
${formatVars(vars.light)}
}

.dark {
${formatVars(vars.dark)}
}

@layer base {
  * {
    border-color: var(--border);
  }
  body {
    background-color: var(--background);
    color: var(--foreground);
    font-family: ${vars.fontFamily};
  }
}
`
}
