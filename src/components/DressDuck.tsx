import type { ReactNode } from 'react'

export function DressDuck({
  children,
  behind,
  className,
}: {
  children?: ReactNode
  behind?: ReactNode
  className?: string
}) {
  return (
    <svg data-duck viewBox="-6 -34 76 100" aria-hidden className={className}>
      {behind}
      <g fill="#FFD60A" stroke="#D99A00" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M13 33C8 38 6 46 11 52C16 59 26 60 35 60C51 60 61 51 61 39C61 34 59 32 56 34C52 38 45 38 39 34Z" />
        <circle cx="25" cy="21" r="16" />
      </g>
      <path d="M14 36C20 38 32 37 37 33L40 35L35 41H17Z" fill="#FFD60A" />
      <path
        d="M33 43l-4 4 4 4M43 43l4 4-4 4M39.5 42l-3 10"
        fill="none"
        stroke="#6B4200"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3 27C4 22.5 12 22 19 25C23 27 22.5 30.5 19 31.5C13 33 5 32 3 27Z"
        fill="#FF8A00"
        stroke="#C95F00"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M4 28.5C9 31 15 31 20 28.5" fill="none" stroke="#C95F00" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="27" cy="17" r="3.1" fill="#1B1530" />
      <circle cx="26" cy="15.8" r="1.1" fill="#fff" />
      <circle cx="14.5" cy="16.5" r="3.1" fill="#1B1530" />
      <circle cx="13.5" cy="15.3" r="1.1" fill="#fff" />
      <path d="M32 9C35 11 37 14 37 17" fill="none" stroke="#FFF3A0" strokeWidth="2.5" strokeLinecap="round" />
      {children}
      <g className="duck-birthday-hat" transform="rotate(-14 25 9)">
        <path d="M25 -13L35 9Q25 12 15 9Z" fill="#ff4d8d" stroke="#c2255c" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M20.5 -1.5L30.5 3M17.5 5L33 6.5" fill="none" stroke="#ffd60a" strokeWidth="2" strokeLinecap="round" />
        <circle cx="25" cy="-13" r="3.2" fill="#ffd60a" stroke="#d99a00" strokeWidth="1" />
      </g>
    </svg>
  )
}
