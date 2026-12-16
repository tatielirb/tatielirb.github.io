'use client'

import { Moon, Sun } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function ThemeToggle() {
  const t = useTranslations('common')
  const { resolvedTheme, setTheme } = useTheme()

  // Os dois ícones ficam empilhados e a troca é feita por CSS, para o HTML do
  // servidor não divergir.
  const icon = 'col-start-1 row-start-1 motion-safe:transition-all motion-safe:duration-500'

  return (
    <Button
      variant="control"
      size="icon"
      aria-label={t('toggleTheme')}
      title={t('toggleTheme')}
      onClick={() => setTheme(resolvedTheme === 'light' ? 'dark' : 'light')}
    >
      <span className="grid" aria-hidden>
        <Moon size={17} className={cn(icon, 'light:-rotate-90 light:scale-0 light:opacity-0')} />
        <Sun size={17} className={cn(icon, 'light:rotate-0 light:scale-100 light:opacity-100 rotate-90 scale-0 opacity-0')} />
      </span>
    </Button>
  )
}
