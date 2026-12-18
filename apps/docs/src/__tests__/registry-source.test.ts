import { describe, it, expect } from 'vitest'
import {
  getRegistryComponentSource,
  getRegistryBlockFiles,
} from '../lib/registry-source'

describe('Registry Source Loader', () => {
  it('loads live component source and dependencies from registry JSON', () => {
    const resolved = getRegistryComponentSource('border-beam')
    expect(resolved.code).toBeDefined()
    expect(resolved.code).toContain("// @/components/ui/border-beam.tsx")
    expect(resolved.code).toContain("from '@/lib/utils'")
    expect(resolved.code).not.toContain("from '../lib/utils'")
    expect(resolved.npmDeps).toContain('tailwind-variants')
  })

  it('rejects path traversal slugs safely', () => {
    expect(getRegistryComponentSource('../package')).toEqual({})
    expect(getRegistryBlockFiles('../../etc/passwd')).toBeUndefined()
  })

  it('loads live block files keyed by relative block file path', () => {
    const files = getRegistryBlockFiles('pricing-01')
    expect(files).toBeDefined()
    expect(files?.['page.tsx']).toBeTruthy()
  })
})
