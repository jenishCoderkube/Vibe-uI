import { describe, it, expect } from 'vitest'
import {
  DEFAULT_VIBE_PRESET,
  encodeVibePreset,
  decodeVibePreset,
  parseSearchParamsToPreset,
  randomizeVibePreset,
  type VibePresetConfig,
} from '../lib/vibe-preset'
import { GET } from '../app/api/init/route'

describe('/create preset builder utilities', () => {
  it('parses search params from preset code or explicit attributes', () => {
    const target: VibePresetConfig = {
      ...DEFAULT_VIBE_PRESET,
      style: 'glow',
      baseColor: 'stone',
      theme: 'emerald',
      chartColor: 'cyan',
      font: 'dm-sans',
      fontHeading: 'space-grotesk',
      radius: 'lg',
    }
    const code = encodeVibePreset(target)
    const fromCode = parseSearchParamsToPreset(
      new URLSearchParams(`preset=${code}`),
    )
    expect(fromCode).toEqual(target)

    const fromFields = parseSearchParamsToPreset(
      new URLSearchParams('style=retro&baseColor=zinc&theme=amber&radius=none'),
    )
    expect(fromFields.style).toBe('retro')
    expect(fromFields.baseColor).toBe('zinc')
    expect(fromFields.theme).toBe('amber')
    expect(fromFields.radius).toBe('none')
  })

  it('respects locked fields when shuffling presets', () => {
    const locked = {
      style: true,
      theme: true,
      font: true,
    }
    for (let i = 0; i < 10; i++) {
      const shuffled = randomizeVibePreset(DEFAULT_VIBE_PRESET, locked)
      expect(shuffled.style).toBe(DEFAULT_VIBE_PRESET.style)
      expect(shuffled.theme).toBe(DEFAULT_VIBE_PRESET.theme)
      expect(shuffled.font).toBe(DEFAULT_VIBE_PRESET.font)
      expect(decodeVibePreset(encodeVibePreset(shuffled))).toEqual(shuffled)
    }
  })

  it('/api/init resolves preset code into CSS vars and CSS text', async () => {
    const code = encodeVibePreset({
      style: 'cyberpunk',
      baseColor: 'zinc',
      theme: 'emerald',
    })
    const res = await GET(
      new Request(`https://vibe-ui-kit.vercel.app/api/init?preset=${code}`),
    )
    expect(res.status).toBe(200)
    const body = await res.json()
    expect(body.preset).toBe(code)
    expect(body.config.style).toBe('cyberpunk')
    expect(body.css).toContain('@theme inline')
    expect(body.cssVars.light.primary).toContain('oklch')
  })
})
