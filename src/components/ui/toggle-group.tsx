'use client'

import { ToggleGroup as Primitive } from 'radix-ui'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export function ToggleGroup({ className, ...props }: ComponentProps<typeof Primitive.Root>) {
  return (
    <Primitive.Root
      className={cn('border-input inline-flex rounded-md border p-0', className)}
      {...props}
    />
  )
}

export function ToggleGroupItem({ className, ...props }: ComponentProps<typeof Primitive.Item>) {
  return (
    <Primitive.Item
      className={cn(
        'text-muted-foreground hover:text-foreground data-[state=on]:bg-primary data-[state=on]:text-primary-foreground min-h-[34px] min-w-9 cursor-pointer text-xs font-semibold first:rounded-l-[11px] last:rounded-r-[11px]',
        className,
      )}
      {...props}
    />
  )
}
