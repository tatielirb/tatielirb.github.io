import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export function Chip({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      className={cn(
        'hover:border-highlight inline-block rounded-full border px-3 py-1 font-mono text-[13px] transition-colors',
        className,
      )}
      {...props}
    />
  )
}
