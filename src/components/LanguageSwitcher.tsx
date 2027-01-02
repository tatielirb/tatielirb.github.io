'use client'

import { hasLocale, useLocale, useTranslations } from 'next-intl'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { usePathname, useRouter } from '@/i18n/navigation'
import { htmlLang, routing } from '@/i18n/routing'
import { track } from '@/lib/analytics'

const names = { pt: 'Português', en: 'English', es: 'Español' }

export function LanguageSwitcher() {
  const t = useTranslations('common')
  const locale = useLocale()
  const pathname = usePathname()
  const router = useRouter()

  return (
    <ToggleGroup
      type="single"
      value={locale}
      aria-label={t('language')}
      onValueChange={(next) => {
        if (hasLocale(routing.locales, next)) {
          track('language_changed', { language: next })
          router.replace(pathname, { locale: next, scroll: false })
        }
      }}
    >
      {routing.locales.map((item) => (
        <ToggleGroupItem key={item} value={item} lang={htmlLang[item]} aria-label={`${item.toUpperCase()}: ${names[item]}`}>
          {item.toUpperCase()}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}
