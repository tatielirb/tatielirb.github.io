'use client'

import { ThemeProvider as NextThemesProvider } from 'next-themes'
import type { ReactNode } from 'react'

// O script do next-themes só precisa rodar no HTML do servidor. No cliente ele é
// marcado como dado, o que evita o aviso do React 19 ao trocar de idioma.
const scriptProps =
  typeof window === 'undefined' ? undefined : { type: 'application/json' }

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange
      scriptProps={scriptProps}
    >
      {children}
    </NextThemesProvider>
  )
}
