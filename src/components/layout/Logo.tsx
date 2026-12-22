import type { ComponentProps } from 'react'

type DuckColors = { body: string; edge: string; shine: string; mark: string }

const yellow: DuckColors = { body: '#FFD60A', edge: '#D99A00', shine: '#FFF3A0', mark: '#6B4200' }

export function Duck({
  title,
  colors = yellow,
  ...props
}: ComponentProps<'svg'> & { title?: string; colors?: DuckColors }) {
  return (
    <svg
      data-duck
      viewBox="0 0 64 64"
      {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true })}
      {...props}
    >
      <g fill={colors.body} stroke={colors.edge} strokeWidth="1.5" strokeLinejoin="round">
        <path d="M13 33C8 38 6 46 11 52C16 59 26 60 35 60C51 60 61 51 61 39C61 34 59 32 56 34C52 38 45 38 39 34Z" />
        <circle cx="25" cy="21" r="16" />
      </g>
      <path d="M14 36C20 38 32 37 37 33L40 35L35 41H17Z" fill={colors.body} />
      <path
        d="M33 43l-4 4 4 4M43 43l4 4-4 4M39.5 42l-3 10"
        fill="none"
        stroke={colors.mark}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13 22C8 23 3 22 2 24C1 29 7 33 12 32C16 31 18 28 17 25C16 23 15 22 13 22Z"
        fill="#FF8A00"
        stroke="#C95F00"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M3 26C7 28 12 28 16 25.5" fill="none" stroke="#C95F00" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="22" cy="17" r="3.2" fill="#1B1530" />
      <circle cx="21" cy="15.8" r="1.1" fill="#fff" />
      <path d="M31 10C34 12 36 15 36 18" fill="none" stroke={colors.shine} strokeWidth="2.5" strokeLinecap="round" />
      <g className="duck-birthday-hat" transform="rotate(-14 25 9)">
        <path d="M25 -13L35 9Q25 12 15 9Z" fill="#ff4d8d" stroke="#c2255c" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M20.5 -1.5L30.5 3M17.5 5L33 6.5" fill="none" stroke="#ffd60a" strokeWidth="2" strokeLinecap="round" />
        <circle cx="25" cy="-13" r="3.2" fill="#ffd60a" stroke="#d99a00" strokeWidth="1" />
      </g>
    </svg>
  )
}
