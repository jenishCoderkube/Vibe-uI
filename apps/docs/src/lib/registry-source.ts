import fs from 'fs'
import path from 'path'

const SAFE_SLUG_RE = /^[a-z0-9-]+$/i

interface RegistryJsonFile {
  name: string
  content: string
}

interface RegistryJsonEntry {
  name: string
  dependencies?: string[]
  registryDependencies?: string[]
  files?: RegistryJsonFile[]
}

function readRegistryJson(name: string): RegistryJsonEntry | null {
  if (!SAFE_SLUG_RE.test(name)) return null
  try {
    const filePath = path.join(
      process.cwd(),
      'public/registry/components',
      `${name}.json`,
    )
    if (!fs.existsSync(filePath)) return null
    return JSON.parse(fs.readFileSync(filePath, 'utf8')) as RegistryJsonEntry
  } catch {
    return null
  }
}

function normalizeManualImports(code: string): string {
  return code
    .replace(/from\s+['"]\.\.\/lib\/utils['"]/g, "from '@/lib/utils'")
    .replace(/from\s+['"]\.\/hooks\/use-mobile['"]/g, "from '@/hooks/use-mobile'")
    .replace(/from\s+['"]\.\/([a-zA-Z0-9_-]+)['"]/g, "from '@/components/ui/$1'")
}

export function getRegistryComponentSource(name: string): {
  code?: string
  npmDeps?: string
  vibeDeps?: string
} {
  const entry = readRegistryJson(name)
  if (!entry || !entry.files || entry.files.length === 0) {
    return {}
  }

  const primaryFile = entry.files[0]
  const code = `// @/components/ui/${primaryFile.name}\n${normalizeManualImports(primaryFile.content).trimEnd()}`

  const npmList = (entry.dependencies || []).filter(
    (d) => d !== 'clsx' && d !== 'tailwind-merge',
  )
  const vibeList = (entry.registryDependencies || []).filter(
    (d) => d !== 'utils',
  )

  return {
    code,
    npmDeps: npmList.length > 0 ? npmList.join(', ') : undefined,
    vibeDeps: vibeList.length > 0 ? vibeList.join(', ') : undefined,
  }
}

export function getRegistryBlockFiles(
  blockName: string,
): Record<string, string> | undefined {
  const entry = readRegistryJson(blockName)
  if (!entry || !entry.files || entry.files.length === 0) {
    return undefined
  }

  const result: Record<string, string> = {}
  const prefix = `${blockName}/`
  for (const file of entry.files) {
    const cleanPath = file.name.startsWith(prefix)
      ? file.name.slice(prefix.length)
      : file.name
    result[cleanPath] = file.content
  }
  return result
}
