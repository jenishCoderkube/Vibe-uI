'use client'

import React, { useState } from 'react'
import { CreateProvider } from './components/create-context'
import { CustomizerSidebar } from './components/customizer-sidebar'
import { ShowcaseCanvas } from './components/showcase-canvas'
import { GetCodeDialog } from './components/get-code-dialog'

function CreateWorkspace() {
  const [getCodeOpen, setGetCodeOpen] = useState(false)

  return (
    <div className="mx-auto w-full max-w-[1600px] flex-1 flex flex-col p-2.5 sm:p-4 lg:p-6">
      <div className="flex flex-1 flex-col-reverse md:flex-row gap-3 sm:gap-4 lg:gap-6 items-stretch">
        <CustomizerSidebar onOpenGetCode={() => setGetCodeOpen(true)} />
        <ShowcaseCanvas />
      </div>
      <GetCodeDialog
        open={getCodeOpen}
        onClose={() => setGetCodeOpen(false)}
      />
    </div>
  )
}

export default function CreatePage() {
  return (
    <CreateProvider>
      <CreateWorkspace />
    </CreateProvider>
  )
}
