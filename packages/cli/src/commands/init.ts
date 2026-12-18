import { Command } from 'commander'
import fs from 'fs-extra'
import path from 'path'
import prompts from 'prompts'
import { REGISTRY_URL } from '../utils/constants.js'
import { transpileToJs } from '../utils/transpile.js'
import { installDependencies } from '../utils/pm.js'
import { validateSafePath, validateRegistryPayload } from '../utils/fs.js'
import {
  DEFAULT_VIBE_PRESET,
  VIBE_STYLES,
  buildVibeThemeCssVars,
  encodeVibePreset,
  generateVibeThemeCss,
  resolveVibePresetInput,
  type VibePresetConfig,
} from '../utils/preset.js'

export function registerInitCommand(program: Command): void {
  program
    .command('init')
    .description('Initialize Vibe UI theme and workspace utilities configuration')
    .option('-y, --yes', 'Skip confirmation prompts and use default paths', false)
    .option('-f, --force', 'Force overwrite of existing configuration and styles', false)
    .option(
      '-p, --preset <preset>',
      'Aesthetic style (default, glass, glow, retro, cyberpunk) or custom /create preset code (e.g. v...)',
    )
    .action(async (options) => {
      try {
        console.log('Initializing Vibe UI workspace configuration...')

        const baseDir = process.cwd()
        const hasSrc = fs.existsSync(path.join(baseDir, 'src'))

        // 1. Determine language
        let language = 'typescript'
        const hasTsConfig = fs.existsSync(path.join(baseDir, 'tsconfig.json'))
        if (!options.yes) {
          const answers = await prompts({
            type: 'select',
            name: 'language',
            message: 'Which language would you like to use?',
            choices: [
              { title: 'TypeScript', value: 'typescript' },
              { title: 'JavaScript', value: 'javascript' },
            ],
            initial: hasTsConfig ? 0 : 1,
          })
          language = answers.language || 'typescript'
        } else {
          language = hasTsConfig ? 'typescript' : 'javascript'
        }

        const ext = language === 'typescript' ? 'ts' : 'js'
        const defaultComponentPath = hasSrc
          ? './src/components/ui'
          : './components/ui'
        const defaultUtilsPath = hasSrc
          ? `./src/lib/utils.${ext}`
          : `./lib/utils.${ext}`

        // Auto-detect stylesheet
        let defaultCssPath = './src/index.css'
        if (fs.existsSync(path.join(baseDir, 'src/app/globals.css'))) {
          defaultCssPath = './src/app/globals.css'
        } else if (fs.existsSync(path.join(baseDir, 'src/globals.css'))) {
          defaultCssPath = './src/globals.css'
        } else if (fs.existsSync(path.join(baseDir, 'src/main.css'))) {
          defaultCssPath = './src/main.css'
        } else if (
          !hasSrc &&
          fs.existsSync(path.join(baseDir, 'app/globals.css'))
        ) {
          defaultCssPath = './app/globals.css'
        }

        let componentPathInput = defaultComponentPath
        let utilsPathInput = defaultUtilsPath
        let cssPathInput = defaultCssPath
        let presetConfig: VibePresetConfig = { ...DEFAULT_VIBE_PRESET }

        if (options.preset) {
          const resolved = resolveVibePresetInput(options.preset)
          if (!resolved) {
            throw new Error(
              `Invalid preset "${options.preset}". Choose one of: ${VIBE_STYLES.join(', ')} or pass a valid preset code from /create.`,
            )
          }
          presetConfig = resolved
        }

        if (!options.yes) {
          const promptQuestions: prompts.PromptObject[] = [
            {
              type: 'text',
              name: 'componentPath',
              message: 'Where would you like to install Vibe UI components?',
              initial: defaultComponentPath,
            },
            {
              type: 'text',
              name: 'utilsPath',
              message: 'Where would you like to install the utilities helper?',
              initial: defaultUtilsPath,
            },
            {
              type: 'text',
              name: 'cssPath',
              message: 'Where is your global CSS stylesheet located?',
              initial: defaultCssPath,
            },
          ]

          if (!options.preset) {
            promptQuestions.push({
              type: 'select',
              name: 'preset',
              message: 'Which aesthetic preset would you like as your default?',
              choices: [
                { title: 'Default (Clean modern)', value: 'default' },
                { title: 'Glass (Frosted translucent)', value: 'glass' },
                { title: 'Glow (Neon purple radiance)', value: 'glow' },
                { title: 'Retro (Brutalist hard shadows)', value: 'retro' },
                { title: 'Cyberpunk (Monospace matrix)', value: 'cyberpunk' },
              ],
              initial: 0,
            })
          }

          const answers = await prompts(promptQuestions)
          componentPathInput = answers.componentPath || defaultComponentPath
          utilsPathInput = answers.utilsPath || defaultUtilsPath
          cssPathInput = answers.cssPath || defaultCssPath
          if (!options.preset && answers.preset) {
            const resolved = resolveVibePresetInput(answers.preset)
            if (resolved) presetConfig = resolved
          }
        }

        const componentPath = validateSafePath(baseDir, componentPathInput)
        const utilsPath = validateSafePath(baseDir, utilsPathInput)
        const cssPath = validateSafePath(baseDir, cssPathInput)

        // Ensure directory structures exist
        await fs.ensureDir(componentPath)
        await fs.ensureDir(path.dirname(utilsPath))
        await fs.ensureDir(path.dirname(cssPath))

        // 2. Fetch and write utils.ts
        console.log('Fetching utilities helper schema...')
        const utilsRes = await fetch(`${REGISTRY_URL}/utils.json`)
        if (!utilsRes.ok) {
          throw new Error(
            'Failed to fetch utilities helper schema from registry.',
          )
        }
        const rawUtilsData = await utilsRes.json()
        if (!validateRegistryPayload(rawUtilsData)) {
          throw new Error('Invalid registry payload received for utilities helper.')
        }
        const utilsData = rawUtilsData
        const utilFile = utilsData.files[0]
        let utilsContent = utilFile.content

        if (language === 'javascript') {
          utilsContent = transpileToJs(utilsContent, false)
        }

        await fs.writeFile(utilsPath, utilsContent)
        console.log(`✓ Created utilities helper at ${utilsPathInput}`)

        // 3. Configure Tailwind Theme in CSS file
        let isTailwindV3 = false
        if (fs.existsSync(cssPath)) {
          const existingCss = await fs.readFile(cssPath, 'utf8')
          if (existingCss.includes('@tailwind')) {
            isTailwindV3 = true
          }
        }
        try {
          const projectPkgPath = path.join(baseDir, 'package.json')
          if (fs.existsSync(projectPkgPath)) {
            const projectPkg = fs.readJsonSync(projectPkgPath)
            const allDeps = {
              ...(projectPkg.dependencies || {}),
              ...(projectPkg.devDependencies || {}),
            }
            const twVer = allDeps['tailwindcss'] || ''
            if (
              !allDeps['@tailwindcss/postcss'] &&
              (twVer.startsWith('3') ||
                twVer.startsWith('^3') ||
                twVer.startsWith('~3'))
            ) {
              isTailwindV3 = true
            }
          }
        } catch {
          // ignore
        }

        const resolvedCssVars = buildVibeThemeCssVars(presetConfig)
        const formatV3Vars = (vars: Record<string, string>) =>
          Object.entries(vars)
            .map(([k, v]) => `    --${k}: ${v};`)
            .join('\n')

        const v3ThemeContent = `@import url("https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap");

@tailwind base;
@tailwind components;
@tailwind utilities;

/* Vibe UI Preset: ${encodeVibePreset(presetConfig)} (style=${presetConfig.style}) */
@layer base {
  :root {
${formatV3Vars(resolvedCssVars.light)}
  }

  .dark {
${formatV3Vars(resolvedCssVars.dark)}
  }

  * {
    border-color: var(--border);
  }
  body {
    background-color: var(--background);
    color: var(--foreground);
    font-family: ${resolvedCssVars.fontFamily};
    min-height: 100vh;
  }
}
`

        const themeContent = isTailwindV3
          ? v3ThemeContent
          : generateVibeThemeCss(presetConfig)

        let shouldWriteCss = true
        if (fs.existsSync(cssPath)) {
          const existingCss = await fs.readFile(cssPath, 'utf8')
          if (
            existingCss.includes('@theme') ||
            existingCss.includes('--color-background')
          ) {
            console.log(
              `\nNote: Tailwind v4 @theme values detected in ${cssPathInput}.`,
            )
            if (options.force) {
              shouldWriteCss = true
            } else if (!options.yes) {
              const cssResponse = await prompts({
                type: 'confirm',
                name: 'overwrite',
                message:
                  'Do you want to overwrite your stylesheet with the Vibe UI preset theme?',
                initial: false,
              })
              shouldWriteCss = cssResponse.overwrite
            } else {
              shouldWriteCss = false // Skip overwriting on silent default run
            }
          }
        }

        if (shouldWriteCss) {
          await fs.writeFile(cssPath, themeContent)
          console.log(
            `✓ Configured Vibe UI theme inside stylesheet at ${cssPathInput}`,
          )
        } else {
          console.log(`○ Skipped configuring stylesheet themes.`)
        }

        // Save the configuration to components.json
        const configPath = path.join(baseDir, 'components.json')
        const configData = {
          language,
          preset: presetConfig.style,
          presetCode: encodeVibePreset(presetConfig),
          theme: presetConfig.theme,
          baseColor: presetConfig.baseColor,
          paths: {
            components: componentPathInput,
            utils: utilsPathInput,
            css: cssPathInput,
          },
        }
        try {
          fs.writeJsonSync(configPath, configData, { spaces: 2 })
          console.log(`✓ Saved workspace configuration to components.json`)
        } catch {
          // ignore
        }

        console.log(
          '\n✓ Success! Vibe UI successfully initialized in this project.\n',
        )
        const baseDeps = [
          'clsx',
          'tailwind-merge',
          'tailwind-variants',
          '@radix-ui/react-slot',
          'lucide-react',
        ]
        await installDependencies(baseDeps, options)
      } catch (err: any) {
        console.error('Error during workspace initialization:', err.message)
        process.exit(1)
      }
    })
}
