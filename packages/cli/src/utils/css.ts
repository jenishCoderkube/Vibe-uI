import fs from 'fs-extra'
import type { RegistryComponentPayload } from './fs.js'

function formatCssBlock(
  selector: string,
  rules: Record<string, Record<string, string> | string>,
  indent = '',
): string {
  const lines: string[] = [`${indent}${selector} {`]
  for (const [key, value] of Object.entries(rules)) {
    if (typeof value === 'string') {
      lines.push(`${indent}  ${key}: ${value};`)
    } else if (value && typeof value === 'object') {
      lines.push(`${indent}  ${key} {`)
      for (const [prop, propVal] of Object.entries(value)) {
        lines.push(`${indent}    ${prop}: ${propVal};`)
      }
      lines.push(`${indent}  }`)
    }
  }
  lines.push(`${indent}}`)
  return lines.join('\n')
}

export async function applyComponentCss(
  cssPath: string,
  componentData: RegistryComponentPayload,
  dryRun = false,
): Promise<{ addedVars: string[]; addedRules: string[] }> {
  const addedVars: string[] = []
  const addedRules: string[] = []

  const themeVars = componentData.cssVars?.theme
  const cssRules = componentData.css

  if (
    (!themeVars || Object.keys(themeVars).length === 0) &&
    (!cssRules || Object.keys(cssRules).length === 0)
  ) {
    return { addedVars, addedRules }
  }

  if (!fs.existsSync(cssPath)) {
    return { addedVars, addedRules }
  }

  let cssContent = await fs.readFile(cssPath, 'utf8')
  const isTailwindV3 = cssContent.includes('@tailwind')

  // 1. Collect missing --animate-* theme variables (Tailwind v4)
  if (themeVars && !isTailwindV3) {
    const missingThemeLines: string[] = []
    for (const [key, val] of Object.entries(themeVars)) {
      const varName = key.startsWith('--') ? key : `--${key}`
      if (!cssContent.includes(`${varName}:`)) {
        addedVars.push(varName)
        missingThemeLines.push(`  ${varName}: ${val};`)
      }
    }

    if (missingThemeLines.length > 0 && !dryRun) {
      const themeMatch = cssContent.match(/@theme(?:\s+inline)?\s*\{/)
      if (themeMatch && themeMatch.index !== undefined) {
        const insertPos = themeMatch.index + themeMatch[0].length
        cssContent =
          cssContent.slice(0, insertPos) +
          '\n' +
          missingThemeLines.join('\n') +
          cssContent.slice(insertPos)
      } else {
        cssContent += `\n@theme inline {\n${missingThemeLines.join('\n')}\n}\n`
      }
    }
  }

  // 2. Collect missing @keyframes / CSS rules
  if (cssRules) {
    const missingRuleBlocks: string[] = []
    for (const [selector, body] of Object.entries(cssRules)) {
      if (!cssContent.includes(selector)) {
        addedRules.push(selector)
        missingRuleBlocks.push(formatCssBlock(selector, body))
      }
    }

    if (missingRuleBlocks.length > 0 && !dryRun) {
      cssContent = `${cssContent.trimEnd()}\n\n${missingRuleBlocks.join('\n\n')}\n`
    }
  }

  if (!dryRun && (addedVars.length > 0 || addedRules.length > 0)) {
    await fs.writeFile(cssPath, cssContent, 'utf8')
  }

  return { addedVars, addedRules }
}
