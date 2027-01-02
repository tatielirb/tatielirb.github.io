import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export function Eyebrow({ className, children, ...props }: ComponentProps<'p'>) {
  const slashes = typeof children === 'string' && children.startsWith('// ')

  return (
    <p
      className={cn(
        'eyebrow text-primary before:from-primary before:to-highlight mb-3 font-mono text-sm before:mr-3 before:inline-block before:h-0.5 before:w-8 before:bg-linear-to-r before:align-middle',
        className,
      )}
      {...props}
    >
      {slashes ? (
        <>
          <span aria-hidden>{'// '}</span>
          {children.slice(3)}
        </>
      ) : (
        children
      )}
    </p>
  )
}

export function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <header className="mb-10">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="reveal text-[40px]">{title}</h2>
    </header>
  )
}
