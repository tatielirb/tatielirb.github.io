'use client'

import { useTranslations } from 'next-intl'
import { useTheme } from 'next-themes'
import { useSyncExternalStore } from 'react'
import { DuckIcon } from '@/components/DuckIcon'
import { Button } from '@/components/ui/button'
import { track } from '@/lib/analytics'
import { cn } from '@/lib/utils'

const noSubscription = () => () => {}

export function ThemeToggle() {
  const t = useTranslations('common')
  const { resolvedTheme, setTheme } = useTheme()
  const hydrated = useSyncExternalStore(
    noSubscription,
    () => true,
    () => false,
  )
  const action = resolvedTheme === 'light' ? 'activateDark' : 'activateLight'
  const label = t(hydrated ? action : 'toggleTheme')
  const icon = 'col-start-1 row-start-1 motion-safe:transition-all motion-safe:duration-500'

  return (
    <Button
      variant="control"
      size="icon"
      aria-label={label}
      title={label}
      onClick={() => {
        const theme = resolvedTheme === 'light' ? 'dark' : 'light'
        track('theme_changed', { theme })
        setTheme(theme)
      }}
    >
      <span className="grid" aria-hidden>
        <DuckIcon
          sleeping
          width={20}
          height={20}
          className={cn(icon, 'light:-rotate-90 light:scale-0 light:opacity-0')}
        />
        <DuckIcon
          width={20}
          height={20}
          className={cn(icon, 'light:rotate-0 light:scale-100 light:opacity-100 rotate-90 scale-0 opacity-0')}
        />
      </span>
    </Button>
  )
}
