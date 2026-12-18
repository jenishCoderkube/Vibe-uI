'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Check, ChevronDown, Lock, Unlock } from 'lucide-react'
import { cn } from '../../../lib/utils'

export interface PickerOption {
  value: string
  label: string
  description?: string
  swatch?: string
  badge?: string
}

interface PickerRowProps {
  label: string
  value: string
  displayValue: string
  options: PickerOption[]
  locked?: boolean
  onToggleLock?: () => void
  onSelect: (value: string) => void
  onHover?: (value: string | null) => void
  renderPreview?: () => React.ReactNode
}

interface DropdownCoords {
  top?: number
  bottom?: number
  left: number
  width: number
  maxHeight: number
}

export function PickerRow({
  label,
  value,
  displayValue,
  options,
  locked = false,
  onToggleLock,
  onSelect,
  onHover,
  renderPreview,
}: PickerRowProps) {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [highlighted, setHighlighted] = useState<string | null>(null)
  const [coords, setCoords] = useState<DropdownCoords>({
    top: 0,
    left: 0,
    width: 260,
    maxHeight: 300,
  })
  const triggerBoxRef = useRef<HTMLDivElement>(null)
  const portalRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  const updateCoords = useCallback(() => {
    if (!triggerBoxRef.current || typeof window === 'undefined') return
    const rect = triggerBoxRef.current.getBoundingClientRect()
    const viewportW = window.innerWidth
    const viewportH = window.innerHeight
    const isDesktop = viewportW >= 768
    const preferredHeight = Math.min(320, viewportH - 24)

    if (isDesktop) {
      const panelWidth = 264
      const left = Math.min(rect.right + 10, viewportW - panelWidth - 12)
      const top = Math.max(
        12,
        Math.min(rect.top, viewportH - preferredHeight - 12),
      )
      setCoords({
        top,
        left,
        width: panelWidth,
        maxHeight: preferredHeight,
      })
    } else {
      const panelWidth = Math.min(Math.max(rect.width, 240), viewportW - 24)
      const left = Math.max(
        12,
        Math.min(rect.left, viewportW - panelWidth - 12),
      )
      const spaceBelow = viewportH - rect.bottom - 12
      const spaceAbove = rect.top - 12
      const openAbove = spaceBelow < 200 && spaceAbove >= spaceBelow

      if (openAbove) {
        setCoords({
          bottom: Math.max(12, viewportH - rect.top + 6),
          left,
          width: panelWidth,
          maxHeight: Math.min(preferredHeight, Math.max(140, spaceAbove - 6)),
        })
      } else {
        setCoords({
          top: rect.bottom + 6,
          left,
          width: panelWidth,
          maxHeight: Math.min(preferredHeight, Math.max(140, spaceBelow - 6)),
        })
      }
    }
  }, [])

  useEffect(() => {
    if (!open) return
    updateCoords()

    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node
      if (
        triggerBoxRef.current &&
        !triggerBoxRef.current.contains(target) &&
        (!portalRef.current || !portalRef.current.contains(target))
      ) {
        setOpen(false)
        onHover?.(null)
      }
    }
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        onHover?.(null)
      }
    }
    const handleReposition = () => updateCoords()

    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('keydown', handleEsc)
    window.addEventListener('resize', handleReposition)
    window.addEventListener('scroll', handleReposition, true)

    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('keydown', handleEsc)
      window.removeEventListener('resize', handleReposition)
      window.removeEventListener('scroll', handleReposition, true)
    }
  }, [open, onHover, updateCoords])

  return (
    <div
      ref={triggerBoxRef}
      className="relative group/picker shrink-0 min-w-[136px] md:min-w-0 md:w-full"
    >
      <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/[0.05] hover:bg-white/[0.09] hover:border-white/20 transition-colors px-2.5 py-1.5">
        <button
          type="button"
          onClick={() => {
            if (!open) updateCoords()
            setOpen((prev) => !prev)
          }}
          aria-expanded={open}
          className="flex flex-1 min-w-0 items-center justify-between gap-2 text-left cursor-pointer"
        >
          <div className="min-w-0">
            <div className="text-[10px] font-medium text-zinc-400 leading-tight">
              {label}
            </div>
            <div className="text-xs font-semibold text-zinc-100 truncate mt-0.5 leading-tight">
              {displayValue}
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {renderPreview ? renderPreview() : null}
            <ChevronDown
              className={cn(
                'h-3.5 w-3.5 text-zinc-400 transition-transform duration-150',
                open && 'rotate-180 text-zinc-100',
              )}
            />
          </div>
        </button>

        {onToggleLock && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onToggleLock()
            }}
            aria-label={locked ? `Unlock ${label}` : `Lock ${label}`}
            title={locked ? `Unlock ${label}` : `Lock ${label}`}
            className={cn(
              'p-1 rounded-md transition-opacity cursor-pointer shrink-0',
              locked
                ? 'opacity-100 text-amber-400 bg-amber-400/15'
                : 'opacity-0 group-hover/picker:opacity-100 focus:opacity-100 text-zinc-400 hover:text-zinc-100 hover:bg-white/10',
            )}
          >
            {locked ? (
              <Lock className="h-3 w-3" />
            ) : (
              <Unlock className="h-3 w-3" />
            )}
          </button>
        )}
      </div>

      {mounted &&
        open &&
        createPortal(
          <div
            ref={portalRef}
            role="listbox"
            aria-label={label}
            style={{
              position: 'fixed',
              ...(coords.top !== undefined ? { top: coords.top } : {}),
              ...(coords.bottom !== undefined ? { bottom: coords.bottom } : {}),
              left: coords.left,
              width: coords.width,
              maxHeight: coords.maxHeight,
              zIndex: 9999,
              backgroundColor: 'rgba(17, 17, 20, 0.98)',
              color: '#f4f4f5',
            }}
            onMouseLeave={() => {
              setHighlighted(null)
              onHover?.(null)
            }}
            className="overflow-y-auto rounded-xl border border-white/15 p-1.5 shadow-2xl backdrop-blur-xl"
          >
            <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
              Select {label}
            </div>
            <div className="space-y-0.5">
              {options.map((option) => {
                const isSelected = option.value === value
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => {
                      setHighlighted(option.value)
                      onHover?.(option.value)
                    }}
                    onClick={() => {
                      onSelect(option.value)
                      onHover?.(null)
                      setOpen(false)
                    }}
                    className={cn(
                      'w-full flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors cursor-pointer',
                      isSelected
                        ? 'bg-white/15 text-white font-semibold'
                        : highlighted === option.value
                          ? 'bg-white/10 text-zinc-100'
                          : 'text-zinc-300 hover:bg-white/10 hover:text-zinc-100',
                    )}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      {option.swatch && (
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-white/25 shrink-0"
                          style={{ background: option.swatch }}
                        />
                      )}
                      <div className="min-w-0">
                        <div className="truncate flex items-center gap-1.5">
                          <span>{option.label}</span>
                          {option.badge && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-zinc-300 font-normal">
                              {option.badge}
                            </span>
                          )}
                        </div>
                        {option.description && (
                          <div className="text-[10px] text-zinc-400 truncate font-normal">
                            {option.description}
                          </div>
                        )}
                      </div>
                    </div>
                    {isSelected && (
                      <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    )}
                  </button>
                )
              })}
            </div>
          </div>,
          document.body,
        )}
    </div>
  )
}
