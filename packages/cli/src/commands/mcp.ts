import { Command } from 'commander'
import readline from 'readline'
import { REGISTRY_URL } from '../utils/constants.js'

interface JsonRpcRequest {
  jsonrpc?: string
  id?: string | number | null
  method: string
  params?: Record<string, any>
}

interface RegistryIndexItem {
  name: string
  title?: string
  type?: string
  category?: string
  dependencies?: string[]
  registryDependencies?: string[]
  files?: string[]
}

const MCP_TOOLS = [
  {
    name: 'list_components',
    description:
      'List all Vibe UI components, animations, WebGL backgrounds, and application blocks from the registry.',
    inputSchema: {
      type: 'object',
      properties: {
        category: {
          type: 'string',
          enum: ['components', 'animations', 'backgrounds', 'blocks'],
          description: 'Optional category filter',
        },
      },
    },
  },
  {
    name: 'search_components',
    description:
      'Search Vibe UI registry items by keyword across names, titles, and categories.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Search keyword (e.g. button, dialog, glass, kanban)',
        },
      },
      required: ['query'],
    },
  },
  {
    name: 'get_component',
    description:
      'Fetch full source code, npm dependencies, registry dependencies, and CSS keyframes for a Vibe UI component or block.',
    inputSchema: {
      type: 'object',
      properties: {
        name: {
          type: 'string',
          description: 'Component or block slug (e.g. button, border-beam, pricing-01)',
        },
      },
      required: ['name'],
    },
  },
  {
    name: 'get_install_command',
    description:
      'Generate the CLI command to install one or more Vibe UI components or blocks.',
    inputSchema: {
      type: 'object',
      properties: {
        names: {
          type: 'array',
          items: { type: 'string' },
          description: 'List of component/block slugs to install',
        },
        packageManager: {
          type: 'string',
          enum: ['pnpm', 'npx', 'yarn', 'bun'],
          description: 'Package manager runner (defaults to npx)',
        },
        dryRun: {
          type: 'boolean',
          description: 'Include --dry-run flag to preview without modifying files',
        },
      },
      required: ['names'],
    },
  },
]

async function fetchRegistryIndex(): Promise<RegistryIndexItem[]> {
  const res = await fetch(`${REGISTRY_URL}/index.json`)
  if (!res.ok) {
    throw new Error(`Failed to fetch registry index (${res.status})`)
  }
  return (await res.json()) as RegistryIndexItem[]
}

export async function handleMcpRequest(
  req: JsonRpcRequest,
  cliVersion = '0.1.35',
): Promise<Record<string, any> | null> {
  const id = req.id ?? null

  if (req.method === 'notifications/initialized' || req.method === 'initialized') {
    return null
  }

  if (req.method === 'initialize') {
    return {
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: '2024-11-05',
        capabilities: { tools: {} },
        serverInfo: {
          name: 'vibe-ui-kit',
          version: cliVersion,
        },
      },
    }
  }

  if (req.method === 'tools/list') {
    return {
      jsonrpc: '2.0',
      id,
      result: { tools: MCP_TOOLS },
    }
  }

  if (req.method === 'tools/call') {
    const toolName = req.params?.name as string
    const args = (req.params?.arguments || {}) as Record<string, any>

    try {
      if (toolName === 'list_components') {
        const items = await fetchRegistryIndex()
        const filtered = args.category
          ? items.filter((i) => i.category === args.category)
          : items
        return {
          jsonrpc: '2.0',
          id,
          result: {
            content: [{ type: 'text', text: JSON.stringify(filtered, null, 2) }],
          },
        }
      }

      if (toolName === 'search_components') {
        const query = String(args.query || '').toLowerCase().trim()
        const items = await fetchRegistryIndex()
        const matches = items.filter(
          (i) =>
            i.name.toLowerCase().includes(query) ||
            (i.title || '').toLowerCase().includes(query) ||
            (i.category || '').toLowerCase().includes(query),
        )
        return {
          jsonrpc: '2.0',
          id,
          result: {
            content: [{ type: 'text', text: JSON.stringify(matches, null, 2) }],
          },
        }
      }

      if (toolName === 'get_component') {
        const name = String(args.name || '').trim()
        if (!/^[a-z0-9-]+$/i.test(name)) {
          throw new Error(`Invalid component slug "${name}"`)
        }
        const res = await fetch(`${REGISTRY_URL}/components/${name}.json`)
        if (!res.ok) {
          throw new Error(`Component "${name}" not found (${res.status})`)
        }
        const payload = await res.json()
        return {
          jsonrpc: '2.0',
          id,
          result: {
            content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }],
          },
        }
      }

      if (toolName === 'get_install_command') {
        const names = Array.isArray(args.names)
          ? args.names.map((n) => String(n).trim()).filter(Boolean)
          : []
        if (names.length === 0) {
          throw new Error('At least one component name is required')
        }
        const pm = String(args.packageManager || 'npx')
        const runner =
          pm === 'pnpm'
            ? 'pnpm dlx'
            : pm === 'yarn'
              ? 'yarn dlx'
              : pm === 'bun'
                ? 'bunx'
                : 'npx'
        const dryFlag = args.dryRun ? ' --dry-run' : ''
        const command = `${runner} vibe-ui-kit@latest add ${names.join(' ')}${dryFlag}`
        return {
          jsonrpc: '2.0',
          id,
          result: {
            content: [{ type: 'text', text: command }],
          },
        }
      }

      return {
        jsonrpc: '2.0',
        id,
        error: { code: -32601, message: `Unknown tool: ${toolName}` },
      }
    } catch (err: any) {
      return {
        jsonrpc: '2.0',
        id,
        result: {
          isError: true,
          content: [{ type: 'text', text: err?.message || String(err) }],
        },
      }
    }
  }

  if (req.id !== undefined) {
    return {
      jsonrpc: '2.0',
      id,
      error: { code: -32601, message: `Method not found: ${req.method}` },
    }
  }

  return null
}

export function registerMcpCommand(program: Command): void {
  program
    .command('mcp')
    .description('Start the Vibe UI Model Context Protocol (MCP) stdio server')
    .action(() => {
      const rl = readline.createInterface({
        input: process.stdin,
        crlfDelay: Infinity,
      })

      rl.on('line', async (line) => {
        const trimmed = line.trim()
        if (!trimmed) return
        try {
          const req = JSON.parse(trimmed) as JsonRpcRequest
          const response = await handleMcpRequest(req, program.version())
          if (response) {
            process.stdout.write(JSON.stringify(response) + '\n')
          }
        } catch (err: any) {
          process.stdout.write(
            JSON.stringify({
              jsonrpc: '2.0',
              id: null,
              error: { code: -32700, message: err?.message || 'Parse error' },
            }) + '\n',
          )
        }
      })
    })
}
