'use client'

import * as React from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { cn } from '../lib/utils'

export function AnimatedListItem({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <motion.div
      data-slot="animated-list-item"
      initial={{ scale: 0.92, opacity: 0, y: -12 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0.92, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 350, damping: 32 }}
      layout
      className="mx-auto w-full"
    >
      {children}
    </motion.div>
  )
}

export interface AnimatedListProps
  extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  delay?: number
}

export const AnimatedList = React.memo(
  ({
    children,
    className,
    delay = 1000,
    ...props
  }: AnimatedListProps) => {
    const [index, setIndex] = React.useState(0)
    const childrenArray = React.useMemo(
      () => React.Children.toArray(children),
      [children],
    )

    React.useEffect(() => {
      if (index < childrenArray.length - 1) {
        const timeout = setTimeout(() => {
          setIndex((prevIndex) => (prevIndex + 1) % childrenArray.length)
        }, delay)
        return () => clearTimeout(timeout)
      }
    }, [index, delay, childrenArray.length])

    const itemsToShow = React.useMemo(() => {
      return childrenArray.slice(0, index + 1).reverse()
    }, [index, childrenArray])

    return (
      <div
        data-slot="animated-list"
        className={cn('flex flex-col items-center gap-3', className)}
        {...props}
      >
        <AnimatePresence>
          {itemsToShow.map((item) => (
            <AnimatedListItem
              key={(item as React.ReactElement).key ?? String(index)}
            >
              {item}
            </AnimatedListItem>
          ))}
        </AnimatePresence>
      </div>
    )
  },
)
AnimatedList.displayName = 'AnimatedList'
