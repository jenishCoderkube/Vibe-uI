import {
  DEFAULT_VIBE_PRESET,
  FONT_FAMILY_VALUES,
  RADIUS_VALUES,
  STYLE_DEFAULT_PRESETS,
  VIBE_BASE_COLORS,
  VIBE_CHART_COLORS,
  VIBE_FONTS,
  VIBE_FONT_HEADINGS,
  VIBE_MENU_ACCENTS,
  VIBE_MENU_COLORS,
  VIBE_RADII,
  VIBE_STYLES,
  VIBE_THEMES,
  ACCENT_THEMES,
  BASE_COLOR_PALETTES,
  buildVibeThemeCssVars,
  decodeVibePreset,
  encodeVibePreset,
  generateVibeThemeCss,
  isVibePresetCode,
  resolveVibePresetInput,
  type VibeBaseColorName,
  type VibeChartColorName,
  type VibeFontHeadingName,
  type VibeFontName,
  type VibeMenuAccentName,
  type VibeMenuColorName,
  type VibePresetConfig,
  type VibeRadiusName,
  type VibeStyleName,
  type VibeThemeName,
} from '../../../../packages/cli/src/utils/preset'

export {
  DEFAULT_VIBE_PRESET,
  FONT_FAMILY_VALUES,
  RADIUS_VALUES,
  STYLE_DEFAULT_PRESETS,
  VIBE_BASE_COLORS,
  VIBE_CHART_COLORS,
  VIBE_FONTS,
  VIBE_FONT_HEADINGS,
  VIBE_MENU_ACCENTS,
  VIBE_MENU_COLORS,
  VIBE_RADII,
  VIBE_STYLES,
  VIBE_THEMES,
  ACCENT_THEMES,
  BASE_COLOR_PALETTES,
  buildVibeThemeCssVars,
  decodeVibePreset,
  encodeVibePreset,
  generateVibeThemeCss,
  isVibePresetCode,
  resolveVibePresetInput,
}

export type {
  VibeBaseColorName,
  VibeChartColorName,
  VibeFontHeadingName,
  VibeFontName,
  VibeMenuAccentName,
  VibeMenuColorName,
  VibePresetConfig,
  VibeRadiusName,
  VibeStyleName,
  VibeThemeName,
}

export type LockablePresetKey = keyof VibePresetConfig

export const STYLE_META: Record<
  VibeStyleName,
  { label: string; badge: string; description: string }
> = {
  default: {
    label: 'Default',
    badge: 'Clean',
    description: 'Balanced contrast, refined surfaces, and crisp elevation.',
  },
  glass: {
    label: 'Glass',
    badge: 'Frosted',
    description: 'Translucent cards with atmospheric backdrop blur.',
  },
  glow: {
    label: 'Glow',
    badge: 'Radiant',
    description: 'Soft ambient halos and interactive spotlight borders.',
  },
  retro: {
    label: 'Retro',
    badge: 'Brutalist',
    description: 'Bold 2px borders, zero radius, and hard offset shadows.',
  },
  cyberpunk: {
    label: 'Cyberpunk',
    badge: 'Terminal',
    description: 'Precision sharp corners, monospace cadence, and HUD glow.',
  },
}

export const TITLE_MAP: Record<string, string> = {
  inherit: 'Inherit',
  default: 'Default',
  none: 'None (0px)',
  sm: 'Small',
  md: 'Medium',
  lg: 'Large',
  xl: 'Extra Large',
  subtle: 'Subtle',
  bold: 'Bold',
  inverted: 'Inverted',
  neutral: 'Neutral',
  stone: 'Stone',
  zinc: 'Zinc',
  gray: 'Gray',
  mauve: 'Mauve',
  olive: 'Olive',
  mist: 'Mist',
  taupe: 'Taupe',
  violet: 'Violet',
  emerald: 'Emerald',
  blue: 'Blue',
  amber: 'Amber',
  cyan: 'Cyan',
  fuchsia: 'Fuchsia',
  green: 'Green',
  indigo: 'Indigo',
  lime: 'Lime',
  orange: 'Orange',
  pink: 'Pink',
  purple: 'Purple',
  red: 'Red',
  rose: 'Rose',
  sky: 'Sky',
  teal: 'Teal',
  yellow: 'Yellow',
}

export function formatOptionTitle(value: string): string {
  if (TITLE_MAP[value]) return TITLE_MAP[value]
  if (value in FONT_FAMILY_VALUES) {
    return FONT_FAMILY_VALUES[value as VibeFontName].label
  }
  return value.charAt(0).toUpperCase() + value.slice(1)
}

export function getSwatchColor(themeName: string): string {
  if (themeName in ACCENT_THEMES) {
    return ACCENT_THEMES[themeName as VibeThemeName].primaryLight
  }
  if (themeName in BASE_COLOR_PALETTES) {
    return BASE_COLOR_PALETTES[themeName as VibeBaseColorName].light['muted-foreground']
  }
  return 'oklch(0.5 0 0)'
}

export const CURATED_PRESETS: Array<{
  name: string
  description: string
  config: Partial<VibePresetConfig>
}> = [
  {
    name: 'Vibe Violet',
    description: 'Signature Vibe UI studio aesthetic',
    config: { style: 'default', baseColor: 'neutral', theme: 'violet', chartColor: 'cyan', font: 'geist', fontHeading: 'inherit', radius: 'default' },
  },
  {
    name: 'Stone Emerald',
    description: 'Crisp warm stone surfaces with emerald charts',
    config: { style: 'default', baseColor: 'stone', theme: 'emerald', chartColor: 'cyan', font: 'inter', fontHeading: 'space-grotesk', radius: 'md' },
  },
  {
    name: 'Arctic Glass',
    description: 'Frosted translucent cards with sky accents',
    config: { style: 'glass', baseColor: 'mist', theme: 'sky', chartColor: 'blue', font: 'dm-sans', fontHeading: 'outfit', radius: 'lg' },
  },
  {
    name: 'Violet Glow',
    description: 'Neon spotlight borders over dark zinc',
    config: { style: 'glow', baseColor: 'zinc', theme: 'violet', chartColor: 'fuchsia', font: 'plus-jakarta-sans', fontHeading: 'space-grotesk', radius: 'lg' },
  },
  {
    name: 'Brutalist Amber',
    description: 'Sharp edges and warm amber high contrast',
    config: { style: 'retro', baseColor: 'stone', theme: 'amber', chartColor: 'orange', font: 'space-grotesk', fontHeading: 'inherit', radius: 'none' },
  },
  {
    name: 'Matrix Terminal',
    description: 'Monospace HUD cards with cyberpunk emerald',
    config: { style: 'cyberpunk', baseColor: 'zinc', theme: 'emerald', chartColor: 'teal', font: 'jetbrains-mono', fontHeading: 'oxanium', radius: 'none' },
  },
]

function pickRandom<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)]
}

const VIBRANT_THEMES: VibeThemeName[] = [
  'violet',
  'emerald',
  'blue',
  'amber',
  'cyan',
  'fuchsia',
  'indigo',
  'orange',
  'rose',
  'sky',
  'teal',
  'purple',
]

export function randomizeVibePreset(
  current: VibePresetConfig,
  locks: Partial<Record<LockablePresetKey, boolean>>,
): VibePresetConfig {
  const nextStyle = locks.style ? current.style : pickRandom(VIBE_STYLES)
  const nextBaseColor = locks.baseColor
    ? current.baseColor
    : pickRandom(VIBE_BASE_COLORS)
  const nextTheme = locks.theme ? current.theme : pickRandom(VIBRANT_THEMES)
  const nextChartColor = locks.chartColor
    ? current.chartColor
    : pickRandom(VIBRANT_THEMES)
  const nextFont = locks.font
    ? current.font
    : pickRandom(['geist', 'inter', 'dm-sans', 'plus-jakarta-sans', 'space-grotesk', 'manrope', 'outfit', 'jetbrains-mono'] as VibeFontName[])
  const nextFontHeading = locks.fontHeading
    ? current.fontHeading
    : Math.random() < 0.55
      ? 'inherit'
      : pickRandom(['space-grotesk', 'outfit', 'playfair-display', 'oxanium', 'lora'] as VibeFontHeadingName[])
  const nextRadius = locks.radius
    ? current.radius
    : nextStyle === 'retro' || nextStyle === 'cyberpunk'
      ? 'none'
      : pickRandom(['default', 'sm', 'md', 'lg', 'xl'] as VibeRadiusName[])

  return {
    style: nextStyle,
    baseColor: nextBaseColor,
    theme: nextTheme,
    chartColor: nextChartColor,
    font: nextFont,
    fontHeading: nextFontHeading,
    radius: nextRadius,
    menuAccent: locks.menuAccent ? current.menuAccent : pickRandom(VIBE_MENU_ACCENTS),
    menuColor: locks.menuColor ? current.menuColor : pickRandom(VIBE_MENU_COLORS),
  }
}

export function parseSearchParamsToPreset(
  params: URLSearchParams,
): VibePresetConfig {
  const presetParam = params.get('preset')
  if (presetParam) {
    const decoded = resolveVibePresetInput(presetParam)
    if (decoded) return decoded
  }

  const pick = <T extends string>(
    key: string,
    allowed: readonly T[],
    fallback: T,
  ): T => {
    const raw = params.get(key)
    return raw && (allowed as readonly string[]).includes(raw)
      ? (raw as T)
      : fallback
  }

  return {
    style: pick('style', VIBE_STYLES, DEFAULT_VIBE_PRESET.style),
    baseColor: pick('baseColor', VIBE_BASE_COLORS, DEFAULT_VIBE_PRESET.baseColor),
    theme: pick('theme', VIBE_THEMES, DEFAULT_VIBE_PRESET.theme),
    chartColor: pick('chartColor', VIBE_CHART_COLORS, DEFAULT_VIBE_PRESET.chartColor),
    font: pick('font', VIBE_FONTS, DEFAULT_VIBE_PRESET.font),
    fontHeading: pick('fontHeading', VIBE_FONT_HEADINGS, DEFAULT_VIBE_PRESET.fontHeading),
    radius: pick('radius', VIBE_RADII, DEFAULT_VIBE_PRESET.radius),
    menuAccent: pick('menuAccent', VIBE_MENU_ACCENTS, DEFAULT_VIBE_PRESET.menuAccent),
    menuColor: pick('menuColor', VIBE_MENU_COLORS, DEFAULT_VIBE_PRESET.menuColor),
  }
}
