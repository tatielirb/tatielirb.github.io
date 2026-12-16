import type { ComponentProps } from 'react'

/** Pato de borracha com código. Sem `title`, é decorativo. As cores são as do pato nos dois temas. */
export function Duck({ title, ...props }: ComponentProps<'svg'> & { title?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true })}
      {...props}
    >
      {/* corpo com o rabinho para cima e cabeça */}
      <g fill="#FFD60A" stroke="#D99A00" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M13 33C8 38 6 46 11 52C16 59 26 60 35 60C51 60 61 51 61 39C61 34 59 32 56 34C52 38 45 38 39 34Z" />
        <circle cx="25" cy="21" r="16" />
      </g>
      <path d="M14 36C20 38 32 37 37 33L40 35L35 41H17Z" fill="#FFD60A" />
      <path d="M33 43l-4 4 4 4M43 43l4 4-4 4M39.5 42l-3 10" fill="none" stroke="#6B4200" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      {/* bico */}
      <path d="M13 22C8 23 3 22 2 24C1 29 7 33 12 32C16 31 18 28 17 25C16 23 15 22 13 22Z" fill="#FF8A00" stroke="#C95F00" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M3 26C7 28 12 28 16 25.5" fill="none" stroke="#C95F00" strokeWidth="1.2" strokeLinecap="round" />
      {/* olho e brilho */}
      <circle cx="22" cy="17" r="3.2" fill="#1B1530" />
      <circle cx="21" cy="15.8" r="1.1" fill="#fff" />
      <path d="M31 10C34 12 36 15 36 18" fill="none" stroke="#FFF3A0" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}
