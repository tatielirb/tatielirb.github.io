import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

type CardProps = ComponentProps<'div'> & {
  /** Destaca o card no hover. Não torna o card clicável. */
  interactive?: boolean
}

export function Card({ className, interactive = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'bg-card rounded-lg border p-7',
        interactive &&
          'hover:border-primary transition-[translate,border-color] duration-200 motion-safe:hover:-translate-y-1.5',
        className,
      )}
      {...props}
    />
  )
}
