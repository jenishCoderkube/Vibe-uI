import { MetadataRoute } from 'next'
import fs from 'fs'
import path from 'path'
import { VALID_BLOCK_SLUGS } from './blocks/[blockName]/blocks-data'

function getFileLastModified(filePath: string, fallback: Date): Date {
  try {
    if (fs.existsSync(filePath)) {
      return fs.statSync(filePath).mtime
    }
  } catch {
    // Fallback to default date if stat fails
  }
  return fallback
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://vibe-ui-kit.vercel.app'
  const defaultLastModified = new Date('2026-10-05T00:00:00Z')
  const appDir = path.join(process.cwd(), 'src/app')

  // 1. Core Top-Level Landing & Hub Routes (excluding duplicate /docs alias for /docs/introduction)
  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: getFileLastModified(
        path.join(appDir, 'landing/page.tsx'),
        defaultLastModified,
      ),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/docs/introduction`,
      lastModified: getFileLastModified(
        path.join(process.cwd(), 'src/content/docs/introduction.mdx'),
        defaultLastModified,
      ),
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/docs/installation`,
      lastModified: getFileLastModified(
        path.join(process.cwd(), 'src/content/docs/installation.mdx'),
        defaultLastModified,
      ),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/docs/cli`,
      lastModified: getFileLastModified(
        path.join(process.cwd(), 'src/content/docs/cli.mdx'),
        defaultLastModified,
      ),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blocks`,
      lastModified: getFileLastModified(
        path.join(appDir, 'blocks/page.tsx'),
        defaultLastModified,
      ),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/charts`,
      lastModified: getFileLastModified(
        path.join(appDir, 'charts/page.tsx'),
        defaultLastModified,
      ),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/studio`,
      lastModified: getFileLastModified(
        path.join(appDir, 'studio/page.tsx'),
        defaultLastModified,
      ),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: getFileLastModified(
        path.join(appDir, 'contact/page.tsx'),
        defaultLastModified,
      ),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ]

  // 2. Add individual Block Preview routes with real block file mtimes
  for (const slug of VALID_BLOCK_SLUGS) {
    routes.push({
      url: `${baseUrl}/blocks/${slug}`,
      lastModified: getFileLastModified(
        path.join(process.cwd(), 'src/components/blocks', slug, 'page.tsx'),
        defaultLastModified,
      ),
      changeFrequency: 'weekly',
      priority: 0.85,
    })
  }

  // 3. Dynamically discover all MDX documentation pages
  const docsDir = path.join(process.cwd(), 'src/content/docs')

  const getMdxFiles = (
    dir: string,
    urlPrefix = '/docs',
  ): { route: string; mtime: Date }[] => {
    let results: { route: string; mtime: Date }[] = []
    if (!fs.existsSync(dir)) return results
    const list = fs.readdirSync(dir)
    for (const file of list) {
      const filePath = path.join(dir, file)
      const stat = fs.statSync(filePath)
      if (stat.isDirectory()) {
        results = results.concat(getMdxFiles(filePath, `${urlPrefix}/${file}`))
      } else if (file.endsWith('.mdx')) {
        const routeName =
          file === 'introduction.mdx' && urlPrefix === '/docs'
            ? '/docs/introduction'
            : `${urlPrefix}/${file.replace('.mdx', '')}`
        results.push({ route: routeName, mtime: stat.mtime })
      }
    }
    return results
  }

  try {
    const docEntries = getMdxFiles(docsDir)
    for (const { route: docPath, mtime } of docEntries) {
      if (routes.some((r) => r.url === `${baseUrl}${docPath}`)) continue

      const isHub =
        docPath === '/docs/components' ||
        docPath === '/docs/animations' ||
        docPath === '/docs/backgrounds'
      const isComponent = docPath.startsWith('/docs/components/')
      const isAnimation = docPath.startsWith('/docs/animations/')
      const isBackground = docPath.startsWith('/docs/backgrounds/')
      const isBlock = docPath.startsWith('/docs/blocks/')

      const priority = isHub
        ? 0.9
        : isComponent || isAnimation || isBackground || isBlock
          ? 0.85
          : 0.75

      routes.push({
        url: `${baseUrl}${docPath}`,
        lastModified: mtime,
        changeFrequency: 'weekly',
        priority,
      })
    }
  } catch (error) {
    console.error('Failed to read docs folder for dynamic sitemap:', error)
  }

  return routes
}
