'use client'

import { Moon, Sun } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'

export function ThemeToggle() {
  const t = useTranslations('common')
  const { resolvedTheme, setTheme } = useTheme()

  // O ícone e o rótulo mudam por CSS, para o HTML do servidor não divergir.
  return (
    <Button
      variant="control"
      size="sm"
      aria-label={t('toggleTheme')}
      onClick={() => setTheme(resolvedTheme === 'light' ? 'dark' : 'light')}
    >
      <span className="light:hidden inline-flex items-center gap-2">
        <Moon size={18} aria-hidden />
        {t('dark')}
      </span>
      <span className="light:inline-flex hidden items-center gap-2">
        <Sun size={18} aria-hidden />
        {t('light')}
      </span>
    </Button>
  )
}
