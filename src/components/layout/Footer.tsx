import { useTranslations } from 'next-intl'
import { Duck } from './Logo'

export function Footer() {
  const t = useTranslations('footer')

  return (
    <footer className="container-page text-muted-foreground flex items-center gap-2 pt-6 pb-12 text-sm">
      {t('text', { year: String(new Date().getFullYear()) })}
      <Duck width={28} height={28} className="duck-bob" />
    </footer>
  )
}
