import { NextResponse } from 'next/server'
import {
  DEFAULT_VIBE_PRESET,
  buildVibeThemeCssVars,
  encodeVibePreset,
  generateVibeThemeCss,
  parseSearchParamsToPreset,
} from '../../../lib/vibe-preset'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const hasParams = Array.from(searchParams.keys()).length > 0
  const config = hasParams
    ? parseSearchParamsToPreset(searchParams)
    : DEFAULT_VIBE_PRESET

  const presetCode = encodeVibePreset(config)
  const cssVars = buildVibeThemeCssVars(config)
  const css = generateVibeThemeCss(config)

  return NextResponse.json(
    {
      name: `vibe-ui-${presetCode}`,
      preset: presetCode,
      config,
      cssVars,
      css,
    },
    {
      headers: {
        'Cache-Control': 'public, max-age=300, s-maxage=3600',
      },
    },
  )
}
