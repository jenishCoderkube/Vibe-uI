import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Header } from '../../components/header'
import { Footer } from '../../components/footer'
import { BLOCKS_METADATA, VALID_BLOCK_SLUGS } from './[blockName]/blocks-data'
import { Sparkles, Layout } from 'lucide-react'

export default function BlocksPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background font-sans">
      <Header />

      {/* Page Header */}
      <main className="flex-1 pb-20">
        <div className="border-b border-border bg-muted/20 py-8 sm:py-12 md:py-16">
          <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10 text-center flex flex-col items-center justify-center space-y-4">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-2.5 py-0.5 sm:px-3 sm:py-1 text-[10px] sm:text-xs font-semibold text-primary select-none w-fit">
              <Sparkles className="h-3 w-3" />
              <span>Building Blocks for the Web</span>
            </div>

            <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 text-center">
              <Layout className="h-6 w-6 sm:h-8 sm:w-8 text-primary shrink-0" />
              <span>Vibe Workspace Blocks</span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed mx-auto px-2 sm:px-0">
              Beautifully aligned mock browser dashboard layouts constructed
              entirely using our own component library primitives.
            </p>
          </div>
        </div>

        {/* Blocks Showcase Grid */}
        <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10 py-10 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {VALID_BLOCK_SLUGS.map((slug) => {
              const block = BLOCKS_METADATA[slug]
              if (!block) return null
              const deps = block.vibeDeps.split(',')

              return (
                <Link
                  key={slug}
                  href={`/blocks/${slug}`}
                  data-slot="card"
                  className="group relative flex flex-col rounded-xl border border-border bg-card hover:bg-muted/10 p-5 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 text-left"
                >
                  {/* Visual Image Preview */}
                  <div className="w-full h-44 bg-zinc-950 border border-border/70 rounded-lg overflow-hidden relative select-none mb-4 group-hover:border-primary/50 transition-colors">
                    <Image
                      src={block.image}
                      alt={block.title}
                      fill
                      className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 to-transparent pointer-events-none" />
                  </div>

                  <div className="flex flex-1 flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span
                          data-slot="badge"
                          className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-primary/10 text-primary"
                        >
                          {block.category}
                        </span>
                        <span className="text-[10px] text-muted-foreground font-mono">
                          vibe-ui-kit
                        </span>
                      </div>

                      <h2 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                        {block.title}
                      </h2>

                      <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                        {block.description}
                      </p>
                    </div>

                    <div className="space-y-3 pt-2">
                      {/* Dependencies tags */}
                      <div className="flex flex-wrap gap-1">
                        {deps.slice(0, 4).map((d) => (
                          <span
                            key={d}
                            className="text-[9px] font-mono bg-muted text-muted-foreground px-1.5 py-0.5 rounded border border-border/40"
                          >
                            {d.trim()}
                          </span>
                        ))}
                        {deps.length > 4 && (
                          <span className="text-[9px] font-mono bg-muted text-muted-foreground px-1.5 py-0.5 rounded border border-border/40 font-bold">
                            +{deps.length - 4} more
                          </span>
                        )}
                      </div>

                      {/* Action label */}
                      <span className="w-full text-xs font-bold py-2 rounded-lg bg-primary text-primary-foreground group-hover:bg-primary/95 transition-all text-center flex items-center justify-center gap-1.5 group-hover:shadow-sm">
                        <span>Open Block View</span>
                        <span className="transition-transform group-hover:translate-x-0.5">
                          &rarr;
                        </span>
                      </span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
