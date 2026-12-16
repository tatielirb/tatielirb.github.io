import type { MetadataRoute } from 'next'
import { htmlLang, routing } from '@/i18n/routing'
import { siteUrl } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    routing.locales.map((locale) => [htmlLang[locale], `${siteUrl}/${locale}`]),
  )

  return routing.locales.map((locale) => ({
    url: `${siteUrl}/${locale}`,
    alternates: { languages },
  }))
}
