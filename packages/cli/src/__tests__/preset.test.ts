import { describe, it, expect } from 'vitest'
import {
  DEFAULT_VIBE_PRESET,
  VIBE_STYLES,
  VIBE_BASE_COLORS,
  VIBE_THEMES,
  VIBE_FONTS,
  VIBE_RADII,
  encodeVibePreset,
  decodeVibePreset,
  isVibePresetCode,
  resolveVibePresetInput,
  buildVibeThemeCssVars,
  generateVibeThemeCss,
  type VibePresetConfig,
} from '../utils/preset'

describe('Vibe UI Preset Codec & Theme Resolver', () => {
  it('encodes and decodes default preset round-trip cleanly', () => {
    const code = encodeVibePreset(DEFAULT_VIBE_PRESET)
    expect(isVibePresetCode(code)).toBe(true)
    expect(code.startsWith('v')).toBe(true)
    expect(decodeVibePreset(code)).toEqual(DEFAULT_VIBE_PRESET)
  })

  it('encodes and decodes arbitrary combinations losslessly', () => {
    const sample: VibePresetConfig = {
      style: 'cyberpunk',
      baseColor: 'mauve',
      theme: 'emerald',
      chartColor: 'fuchsia',
      font: 'jetbrains-mono',
      fontHeading: 'oxanium',
      radius: 'xl',
      menuAccent: 'bold',
      menuColor: 'inverted',
    }
    const code = encodeVibePreset(sample)
    expect(decodeVibePreset(code)).toEqual(sample)
  })

  it('maintains round-trip integrity across every style, baseColor, font, and radius', () => {
    for (const style of VIBE_STYLES) {
      for (const baseColor of VIBE_BASE_COLORS) {
        for (const radius of VIBE_RADII) {
          const config: VibePresetConfig = {
            ...DEFAULT_VIBE_PRESET,
            style,
            baseColor,
            radius,
          }
          expect(decodeVibePreset(encodeVibePreset(config))).toEqual(config)
        }
      }
    }

    for (const theme of VIBE_THEMES) {
      const config: VibePresetConfig = {
        ...DEFAULT_VIBE_PRESET,
        theme,
        chartColor: theme,
      }
      expect(decodeVibePreset(encodeVibePreset(config))).toEqual(config)
    }

    for (const font of VIBE_FONTS) {
      const config: VibePresetConfig = {
        ...DEFAULT_VIBE_PRESET,
        font,
        fontHeading: font,
      }
      expect(decodeVibePreset(encodeVibePreset(config))).toEqual(config)
    }
  })

  it('resolves both legacy style names and encoded v-codes', () => {
    const legacy = resolveVibePresetInput('glass')
    expect(legacy?.style).toBe('glass')
    expect(legacy?.radius).toBe('lg')

    const code = encodeVibePreset({
      style: 'retro',
      theme: 'amber',
      baseColor: 'stone',
    })
    const fromCode = resolveVibePresetInput(code)
    expect(fromCode?.style).toBe('retro')
    expect(fromCode?.theme).toBe('amber')
    expect(fromCode?.baseColor).toBe('stone')

    const fromUrl = resolveVibePresetInput(
      `https://vibe-ui-kit.vercel.app/create?preset=${code}`,
    )
    expect(fromUrl).toEqual(fromCode)
    expect(resolveVibePresetInput('invalid-preset-xyz')).toBeNull()
  })

  it('builds complete light and dark CSS vars and Tailwind v4 CSS output', () => {
    const vars = buildVibeThemeCssVars({
      ...DEFAULT_VIBE_PRESET,
      style: 'retro',
      baseColor: 'stone',
      theme: 'emerald',
      chartColor: 'amber',
      font: 'dm-sans',
      fontHeading: 'space-grotesk',
      radius: 'default',
    })
    expect(vars.radius).toBe('0rem')
    expect(vars.light.primary).toContain('oklch')
    expect(vars.dark['chart-1']).toContain('oklch')
    expect(vars.fontFamily).toContain('DM Sans')
    expect(vars.headingFontFamily).toContain('Space Grotesk')

    const css = generateVibeThemeCss({
      ...DEFAULT_VIBE_PRESET,
      style: 'glow',
      theme: 'violet',
    })
    expect(css).toContain('@theme inline')
    expect(css).toContain(':root {')
    expect(css).toContain('.dark {')
  })
})
