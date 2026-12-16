import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export function Section({
  alt = false,
  className,
  children,
  ...props
}: ComponentProps<'section'> & { alt?: boolean }) {
  return (
    <section className={cn('scroll-mt-18 overflow-x-clip border-t', alt && 'bg-alt', className)} {...props}>
      <div className="container-page py-24">{children}</div>
    </section>
  )
}
