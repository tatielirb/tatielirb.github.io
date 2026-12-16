import { useId, type ComponentProps } from 'react'

/** Pato de borracha com código. Sem `title`, é decorativo. */
export function Duck({ title, ...props }: ComponentProps<'svg'> & { title?: string }) {
  const gradient = useId()

  return (
    <svg
      viewBox="0 0 64 64"
      {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true })}
      {...props}
    >
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--primary)" />
          <stop offset="1" stopColor="var(--highlight)" />
        </linearGradient>
      </defs>
      <path d="M8 40c0-9 7-15 16-15h14c10 0 18 6 18 15 0 8-8 14-18 14H26C15 54 8 48 8 40z" fill={`url(#${gradient})`} />
      <circle cx="24" cy="18" r="11" fill={`url(#${gradient})`} />
      <path d="M14 15l-9 4 9 4z" fill="var(--highlight)" />
      <circle cx="27" cy="15" r="2" fill="var(--background)" />
      <path d="M24 39l-5 5 5 5M40 39l5 5-5 5M35 37l-3 14" fill="none" stroke="var(--background)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
