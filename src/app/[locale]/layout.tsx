import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { notFound } from 'next/navigation'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Analytics } from '@/components/Analytics'
import { BirthdayMode } from '@/components/BirthdayMode'
import { ThemeProvider } from '@/components/ThemeProvider'
import { htmlLang, routing } from '@/i18n/routing'
import { siteUrl } from '@/lib/site'
import '../globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk' })

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

// Regera as páginas uma vez por dia, para o ano do rodapé virar sem novo deploy.
export const revalidate = 86400

export const viewport: Viewport = { themeColor: '#0b0b14' }

export async function generateMetadata({
  params,
}: LayoutProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const t = await getTranslations({ locale, namespace: 'meta' })

  return {
    title: t('title'),
    description: t('description'),
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ...Object.fromEntries(routing.locales.map((l) => [htmlLang[l], `/${l}`])),
        'x-default': `/${routing.defaultLocale}`,
      },
    },
    openGraph: {
      type: 'website',
      siteName: 'Tatieli Ramos',
      title: t('title'),
      description: t('description'),
      url: `/${locale}`,
      locale: htmlLang[locale],
    },
    twitter: { card: 'summary_large_image' },
    manifest: '/manifest.json',
    icons: { icon: '/favicon-32x32.png', apple: '/android-chrome-192x192.png' },
  }
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<'/[locale]'>) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)

  return (
    <html
      lang={htmlLang[locale]}
      className={`${inter.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <body>
        <BirthdayMode />
        <ThemeProvider>
          <NextIntlClientProvider>{children}</NextIntlClientProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
