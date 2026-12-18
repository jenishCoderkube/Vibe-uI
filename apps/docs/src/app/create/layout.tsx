import type { Metadata } from 'next'
import { Header } from '../../components/header'

export const metadata: Metadata = {
  title: 'Create Design System',
  description:
    'Customize everything in Vibe UI. Pick your aesthetic style, base color, accent theme, chart palette, fonts, and radius — then export a shareable --preset code or globals.css.',
}

export default function CreateLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 flex flex-col">{children}</main>
    </div>
  )
}
