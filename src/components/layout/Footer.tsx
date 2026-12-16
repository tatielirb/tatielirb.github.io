import { useTranslations } from 'next-intl'

export function Footer() {
  const t = useTranslations('footer')

  return (
    <footer className="container-page text-muted-foreground pt-6 pb-12 text-sm">
      {t('text', { year: String(new Date().getFullYear()) })}
    </footer>
  )
}
