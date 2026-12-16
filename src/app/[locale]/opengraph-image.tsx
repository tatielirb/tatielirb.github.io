import { ImageResponse } from 'next/og'
import { hasLocale } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Tatieli Ramos — Full Stack'

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const t = await getTranslations({ locale, namespace: 'hero' })
  const blue = '#7db0ff'
  const purple = '#bca4ff'
  const title = t.markup('title', { blue: (text) => text, purple: (text) => text })

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 96,
          background: '#0b0b14',
          color: '#f2f2fa',
        }}
      >
        <div style={{ fontSize: 34, color: blue }}>Tatieli Ramos</div>
        <div style={{ fontSize: 72, lineHeight: 1.15, marginTop: 24 }}>{title}</div>
        <div
          style={{
            width: 240,
            height: 8,
            marginTop: 48,
            background: `linear-gradient(90deg, ${blue}, ${purple})`,
          }}
        />
      </div>
    ),
    size,
  )
}
