'use client'

import * as React from 'react'
import * as AccordionPrimitive from '@radix-ui/react-accordion'
import { FileIcon, FolderIcon, FolderOpenIcon } from 'lucide-react'
import { tv, type VariantProps } from 'tailwind-variants'
import { cn } from '../lib/utils'
import { Button, type ButtonProps } from './button'
import { ScrollArea } from './scroll-area'

export type TreeViewElement = {
  id: string
  name: string
  type?: 'file' | 'folder'
  isSelectable?: boolean
  children?: TreeViewElement[]
}

export type TreeSortMode =
  | 'default'
  | 'none'
  | ((a: TreeViewElement, b: TreeViewElement) => number)

export type FileTreeVariant =
  | 'default'
  | 'glass'
  | 'glow'
  | 'retro'
  | 'cyberpunk'

const treeVariants = tv({
  base: 'size-full rounded-lg border p-2 text-sm transition-colors',
  variants: {
    variant: {
      default: 'border-border bg-card text-card-foreground shadow-xs',
      glass:
        'border-white/25 dark:border-white/15 bg-white/10 dark:bg-black/25 backdrop-blur-md text-foreground shadow-sm',
      glow: 'border-primary/35 bg-primary/[0.02] text-foreground shadow-[0_0_20px_rgba(168,85,247,0.14)]',
      retro:
        'rounded-none border-2 border-foreground bg-background text-foreground shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]',
      cyberpunk:
        'rounded-none border border-emerald-500/70 bg-black text-emerald-400 font-mono shadow-[0_0_16px_rgba(16,185,129,0.2)]',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

type TreeContextValue = {
  selectedId: string | undefined
  expandedItems: string[]
  indicator: boolean
  handleExpand: (id: string) => void
  selectItem: (id: string) => void
  setExpandedItems: React.Dispatch<React.SetStateAction<string[]>>
  openIcon?: React.ReactNode
  closeIcon?: React.ReactNode
  direction: 'rtl' | 'ltr'
  variant: FileTreeVariant
}

const TreeContext = React.createContext<TreeContextValue | null>(null)

function useTree() {
  const context = React.useContext(TreeContext)
  if (!context) {
    throw new Error('useTree must be used within <Tree />')
  }
  return context
}

const isFolderElement = (element: TreeViewElement) =>
  element.type ? element.type === 'folder' : Array.isArray(element.children)

const mergeExpandedItems = (
  currentItems: string[] | undefined,
  nextItems: string[],
) => [...new Set([...(currentItems ?? []), ...nextItems])]

const treeCollator = new Intl.Collator('en', {
  numeric: true,
  sensitivity: 'base',
})

const defaultTreeComparator = (a: TreeViewElement, b: TreeViewElement) => {
  const aIsFolder = isFolderElement(a)
  const bIsFolder = isFolderElement(b)
  if (aIsFolder !== bIsFolder) {
    return aIsFolder ? -1 : 1
  }
  return treeCollator.compare(a.name, b.name)
}

const getTreeComparator = (sort: TreeSortMode) => {
  if (sort === 'none') return undefined
  if (sort === 'default') return defaultTreeComparator
  return sort
}

const sortTreeElements = (
  elements: TreeViewElement[],
  sort: TreeSortMode,
): TreeViewElement[] => {
  const comparator = getTreeComparator(sort)
  const nextElements = elements.map((element) =>
    Array.isArray(element.children)
      ? { ...element, children: sortTreeElements(element.children, sort) }
      : element,
  )
  return comparator ? [...nextElements].sort(comparator) : nextElements
}

const renderTreeElements = (
  elements: TreeViewElement[],
  sort: TreeSortMode,
): React.ReactNode =>
  sortTreeElements(elements, sort).map((element) => {
    if (isFolderElement(element)) {
      return (
        <Folder
          key={element.id}
          value={element.id}
          element={element.name}
          isSelectable={element.isSelectable}
        >
          {Array.isArray(element.children)
            ? renderTreeElements(element.children, sort)
            : null}
        </Folder>
      )
    }

    return (
      <File
        key={element.id}
        value={element.id}
        isSelectable={element.isSelectable}
      >
        <span>{element.name}</span>
      </File>
    )
  })

export interface TreeViewProps
  extends
    VariantProps<typeof treeVariants>,
    Omit<
      React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Root>,
      'defaultValue' | 'onValueChange' | 'type' | 'value'
    > {
  initialSelectedId?: string
  indicator?: boolean
  elements?: TreeViewElement[]
  initialExpandedItems?: string[]
  openIcon?: React.ReactNode
  closeIcon?: React.ReactNode
  sort?: TreeSortMode
}

const Tree = React.forwardRef<HTMLDivElement, TreeViewProps>(
  (
    {
      className,
      variant = 'default',
      elements,
      initialSelectedId,
      initialExpandedItems,
      children,
      indicator = true,
      openIcon,
      closeIcon,
      sort = 'default',
      dir,
      ...props
    },
    ref,
  ) => {
    const [selectedId, setSelectedId] = React.useState<string | undefined>(
      initialSelectedId,
    )
    const [expandedItems, setExpandedItems] = React.useState<string[]>(
      initialExpandedItems ?? [],
    )

    const selectItem = React.useCallback((id: string) => {
      setSelectedId(id)
    }, [])

    const handleExpand = React.useCallback((id: string) => {
      setExpandedItems((prev) =>
        prev?.includes(id)
          ? prev.filter((item) => item !== id)
          : [...(prev ?? []), id],
      )
    }, [])

    const expandSpecificTargetedElements = React.useCallback(
      (list?: TreeViewElement[], selectId?: string) => {
        if (!list || !selectId) return
        const findParent = (
          currentElement: TreeViewElement,
          currentPath: string[] = [],
        ) => {
          const isSelectable = currentElement.isSelectable ?? true
          const newPath = [...currentPath, currentElement.id]
          if (currentElement.id === selectId) {
            if (!isSelectable) {
              newPath.pop()
            }
            setExpandedItems((prev) => mergeExpandedItems(prev, newPath))
            return
          }
          if (Array.isArray(currentElement.children)) {
            currentElement.children.forEach((child) =>
              findParent(child, newPath),
            )
          }
        }
        list.forEach((element) => findParent(element))
      },
      [],
    )

    React.useEffect(() => {
      if (initialSelectedId) {
        expandSpecificTargetedElements(elements, initialSelectedId)
      }
    }, [initialSelectedId, elements, expandSpecificTargetedElements])

    const direction = dir === 'rtl' ? 'rtl' : 'ltr'
    const treeChildren =
      children ?? (elements ? renderTreeElements(elements, sort) : null)

    return (
      <TreeContext.Provider
        value={{
          selectedId,
          expandedItems,
          handleExpand,
          selectItem,
          setExpandedItems,
          indicator,
          openIcon,
          closeIcon,
          direction,
          variant: variant ?? 'default',
        }}
      >
        <div
          data-slot="file-tree"
          data-variant={variant}
          className={cn(treeVariants({ variant }), className)}
        >
          <ScrollArea
            ref={ref}
            className="relative h-full px-1.5"
            dir={dir as 'rtl' | 'ltr' | undefined}
          >
            <AccordionPrimitive.Root
              {...props}
              type="multiple"
              value={expandedItems}
              className="flex flex-col gap-1"
              dir={dir as 'rtl' | 'ltr' | undefined}
            >
              {treeChildren}
            </AccordionPrimitive.Root>
          </ScrollArea>
        </div>
      </TreeContext.Provider>
    )
  },
)
Tree.displayName = 'Tree'

const TreeIndicator = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { direction, variant } = useTree()

  return (
    <div
      dir={direction}
      ref={ref}
      data-slot="file-tree-indicator"
      className={cn(
        'absolute left-1.5 h-full w-px rounded-md py-3 duration-300 ease-in-out rtl:right-1.5',
        variant === 'cyberpunk'
          ? 'bg-emerald-500/35'
          : variant === 'glow'
            ? 'bg-primary/35'
            : 'bg-border',
        className,
      )}
      {...props}
    />
  )
})
TreeIndicator.displayName = 'TreeIndicator'

export interface FolderProps
  extends React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item> {
  expandedItems?: string[]
  element: string
  isSelectable?: boolean
  isSelect?: boolean
}

const Folder = React.forwardRef<HTMLDivElement, FolderProps>(
  (
    {
      className,
      element,
      value,
      isSelectable = true,
      isSelect,
      children,
      ...props
    },
    ref,
  ) => {
    const {
      direction,
      handleExpand,
      expandedItems,
      indicator,
      selectedId,
      selectItem,
      openIcon,
      closeIcon,
      variant,
    } = useTree()
    const isSelected = isSelect ?? selectedId === value

    return (
      <AccordionPrimitive.Item
        ref={ref}
        data-slot="file-tree-folder"
        {...props}
        value={value}
        className="relative overflow-hidden"
      >
        <AccordionPrimitive.Trigger
          className={cn(
            'flex w-full items-center gap-1.5 rounded-md px-1.5 py-1 text-left text-sm transition-colors',
            isSelected &&
              isSelectable &&
              (variant === 'cyberpunk'
                ? 'bg-emerald-500/15 text-emerald-300'
                : variant === 'glow'
                  ? 'bg-primary/15 text-primary'
                  : 'bg-muted'),
            isSelectable ? 'cursor-pointer hover:bg-muted/60' : 'cursor-not-allowed opacity-50',
            className,
          )}
          disabled={!isSelectable}
          onClick={() => {
            selectItem(value)
            handleExpand(value)
          }}
        >
          {expandedItems?.includes(value)
            ? (openIcon ?? <FolderOpenIcon className="size-4 shrink-0" />)
            : (closeIcon ?? <FolderIcon className="size-4 shrink-0" />)}
          <span className="truncate">{element}</span>
        </AccordionPrimitive.Trigger>
        <AccordionPrimitive.Content className="data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down relative overflow-hidden text-sm">
          {element && indicator && <TreeIndicator aria-hidden="true" />}
          <AccordionPrimitive.Root
            dir={direction}
            type="multiple"
            className="ml-5 flex flex-col gap-1 py-1 rtl:mr-5"
            value={expandedItems}
          >
            {children}
          </AccordionPrimitive.Root>
        </AccordionPrimitive.Content>
      </AccordionPrimitive.Item>
    )
  },
)
Folder.displayName = 'Folder'

export interface FileProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string
  handleSelect?: (id: string) => void
  isSelectable?: boolean
  isSelect?: boolean
  fileIcon?: React.ReactNode
}

const File = React.forwardRef<HTMLButtonElement, FileProps>(
  (
    {
      value,
      className,
      handleSelect,
      onClick,
      isSelectable = true,
      isSelect,
      fileIcon,
      children,
      ...props
    },
    ref,
  ) => {
    const { direction, selectedId, selectItem, variant } = useTree()
    const isSelected = isSelect ?? selectedId === value

    return (
      <button
        ref={ref}
        type="button"
        data-slot="file-tree-file"
        data-selected={isSelected ? 'true' : 'false'}
        disabled={!isSelectable}
        className={cn(
          'flex w-fit items-center gap-1.5 rounded-md px-1.5 py-1 text-sm duration-200 ease-in-out rtl:pr-1 rtl:pl-1.5',
          isSelected &&
            isSelectable &&
            (variant === 'cyberpunk'
              ? 'bg-emerald-500/20 text-emerald-300'
              : variant === 'glow'
                ? 'bg-primary/15 text-primary'
                : 'bg-muted'),
          isSelectable
            ? 'cursor-pointer hover:bg-muted/60'
            : 'cursor-not-allowed opacity-50',
          direction === 'rtl' ? 'rtl' : 'ltr',
          className,
        )}
        onClick={(event) => {
          selectItem(value)
          handleSelect?.(value)
          onClick?.(event)
        }}
        {...props}
      >
        {fileIcon ?? <FileIcon className="size-4 shrink-0" />}
        {children}
      </button>
    )
  },
)
File.displayName = 'File'

export interface CollapseButtonProps extends ButtonProps {
  elements: TreeViewElement[]
  expandAll?: boolean
}

const CollapseButton = React.forwardRef<HTMLButtonElement, CollapseButtonProps>(
  ({ className, elements, expandAll = false, children, ...props }, ref) => {
    const { expandedItems, setExpandedItems } = useTree()

    const expandAllTree = React.useCallback((list: TreeViewElement[]) => {
      const expandedIds: string[] = []
      const walk = (element: TreeViewElement) => {
        const isSelectable = element.isSelectable ?? true
        if (isSelectable && element.children && element.children.length > 0) {
          expandedIds.push(element.id)
          element.children.forEach(walk)
        }
      }
      list.forEach(walk)
      return [...new Set(expandedIds)]
    }, [])

    const closeAll = React.useCallback(() => {
      setExpandedItems([])
    }, [setExpandedItems])

    React.useEffect(() => {
      if (expandAll) {
        setExpandedItems(expandAllTree(elements))
      }
    }, [expandAll, elements, expandAllTree, setExpandedItems])

    return (
      <Button
        ref={ref}
        type="button"
        variant="ghost"
        size="sm"
        data-slot="file-tree-collapse"
        className={cn('absolute right-2 bottom-2 h-7 px-2 text-xs', className)}
        onClick={
          expandedItems && expandedItems.length > 0
            ? closeAll
            : () => setExpandedItems(expandAllTree(elements))
        }
        {...props}
      >
        {children ??
          (expandedItems && expandedItems.length > 0
            ? 'Collapse All'
            : 'Expand All')}
      </Button>
    )
  },
)
CollapseButton.displayName = 'CollapseButton'

export {
  Tree,
  Folder,
  File,
  CollapseButton,
  TreeIndicator,
  treeVariants,
  useTree,
}
