import fs from 'fs-extra'
import path from 'path'
import { spawnSync } from 'child_process'

const VALID_NPM_PKG_RE =
  /^(?:@[a-z0-9-~][a-z0-9-._~]*\/)?[a-z0-9-~][a-z0-9-._~]*(?:@[a-z0-9-._^~>=<*]+)?$/i

export function validateNpmPackageName(pkg: string): boolean {
  return typeof pkg === 'string' && VALID_NPM_PKG_RE.test(pkg.trim())
}

export function getPackageManager(): string {
  const userAgent = process.env.npm_config_user_agent || ''
  if (userAgent.includes('pnpm')) return 'pnpm'
  if (userAgent.includes('yarn')) return 'yarn'
  if (userAgent.includes('bun')) return 'bun'

  const baseDir = process.cwd()
  if (fs.existsSync(path.join(baseDir, 'pnpm-lock.yaml'))) return 'pnpm'
  if (fs.existsSync(path.join(baseDir, 'yarn.lock'))) return 'yarn'
  if (
    fs.existsSync(path.join(baseDir, 'bun.lockb')) ||
    fs.existsSync(path.join(baseDir, 'bun.lock'))
  )
    return 'bun'
  if (fs.existsSync(path.join(baseDir, 'package-lock.json'))) return 'npm'

  return 'npm'
}

export function filterMissingDependencies(
  dependencies: string[],
  baseDir: string = process.cwd(),
): string[] {
  try {
    const pkgPath = path.join(baseDir, 'package.json')
    if (fs.existsSync(pkgPath)) {
      const pkg = fs.readJsonSync(pkgPath)
      const allDeps = {
        ...(pkg.dependencies || {}),
        ...(pkg.devDependencies || {}),
      }
      return dependencies.filter((dep) => !allDeps[dep])
    }
  } catch {
    // If we can't read package.json, return all dependencies
  }
  return dependencies
}

export async function installDependencies(
  dependencies: string[],
  _options?: { yes?: boolean; dryRun?: boolean },
) {
  const missingDeps = filterMissingDependencies(dependencies)
  if (missingDeps.length === 0) {
    return
  }

  const invalidDeps = missingDeps.filter((dep) => !validateNpmPackageName(dep))
  if (invalidDeps.length > 0) {
    throw new Error(
      `Refusing to install invalid dependency name(s): ${invalidDeps.join(', ')}`,
    )
  }

  const pm = getPackageManager()
  const subcommand = pm === 'npm' ? 'install' : 'add'
  const args = [subcommand, ...missingDeps]
  const displayCmd = `${pm} ${args.join(' ')}`

  if (_options?.dryRun) {
    console.log(`[dry-run] Would install dependencies: ${displayCmd}`)
    return
  }

  console.log(
    `\nInstalling required dependencies (${missingDeps.join(', ')})...`,
  )
  const result = spawnSync(pm, args, {
    stdio: 'ignore',
    shell: process.platform === 'win32',
  })

  if (result.error || result.status !== 0) {
    const msg = result.error?.message || `exit code ${result.status}`
    console.error(`\nFailed to install dependencies: ${msg}`)
    console.log(`Please run manually: ${displayCmd}\n`)
    return
  }

  console.log('✓ Successfully installed dependencies.\n')
}
