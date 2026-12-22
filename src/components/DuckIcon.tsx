import { useId, type ComponentProps } from 'react'

export function DuckIcon({ sleeping = false, ...props }: ComponentProps<'svg'> & { sleeping?: boolean }) {
  const mask = useId()

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <mask id={mask} maskUnits="userSpaceOnUse" x="-10" y="-10" width="90" height="90">
        <rect x="-10" y="-10" width="90" height="90" fill="#fff" stroke="none" />
        <circle cx="25" cy="21" r="16" fill="#000" stroke="none" />
      </mask>
      <path
        mask={`url(#${mask})`}
        d="M13 33C8 38 6 46 11 52C16 59 26 60 35 60C51 60 61 51 61 39C61 34 59 32 56 34C52 38 45 38 39 34Z"
      />
      <circle cx="25" cy="21" r="16" />
      <path d="M13 22C8 23 3 22 2 24C1 29 7 33 12 32C16 31 18 28 17 25C16 23 15 22 13 22Z" />
      <path d="M30 47Q38 53 47 46" />
      {sleeping ? (
        <>
          <path d="M18 17.5Q22 22 26 17.5" />
          <path d="M45 7h9l-9 10h9" strokeWidth="2.6" />
          <path d="M55 0.5h6l-6 7h6" strokeWidth="2.2" />
        </>
      ) : (
        <circle cx="22" cy="17" r="2.6" fill="currentColor" stroke="none" />
      )}
    </svg>
  )
}
