'use client'

import React from 'react'
import { Header } from '../../../components/header'
import { Footer } from '../../../components/footer'
import { BlockCard } from '../../../components/block-card'
import {
  Dashboard01Block,
  Ecommerce01Block,
  Ecommerce02Block,
  Chat01Block,
  Auth01Block,
  CryptoGlass01Block,
  Pricing01Block,
  Kanban01Block,
} from '../../../components/vibe-blocks'
import { BLOCKS_METADATA, VALID_BLOCK_SLUGS } from './blocks-data'

export { BLOCKS_METADATA, VALID_BLOCK_SLUGS }

const BLOCKS_PREVIEW_MAP: Record<string, React.ReactNode> = {
  'dashboard-01': <Dashboard01Block />,
  'ecommerce-01': <Ecommerce01Block />,
  'ecommerce-02': <Ecommerce02Block />,
  'chat-01': <Chat01Block />,
  'auth-01': <Auth01Block />,
  'crypto-glass-01': <CryptoGlass01Block />,
  'pricing-01': <Pricing01Block />,
  'kanban-01': <Kanban01Block />,
}

export function BlockDetailView({
  blockName,
  code,
}: {
  blockName: string
  code?: string | Record<string, string>
}) {
  const meta = BLOCKS_METADATA[blockName]
  const previewComponent = BLOCKS_PREVIEW_MAP[blockName]

  if (!meta || !previewComponent) {
    return null
  }

  return (
    <div className="flex min-h-screen flex-col bg-background font-sans">
      <Header />
      <main className="flex-1 w-full px-2 sm:px-4 py-6 sm:py-8">
        <div className="w-full">
          <BlockCard
            title={meta.title}
            description={meta.description}
            urlPath={blockName}
            code={code ?? ''}
            previewComponent={previewComponent}
            vibeDeps={meta.vibeDeps}
          />
        </div>
      </main>
      <Footer />
    </div>
  )
}
