import { DressUpDuck } from '@tatielirb/rubber-duck-dressup'
import '@tatielirb/rubber-duck-dressup/style.css'
import { useLocale, useTranslations } from 'next-intl'
import { Card } from '@/components/ui/card'
import { SectionHeader } from '@/components/ui/section-header'
import { Section } from './Section'

export function About() {
  const t = useTranslations('about')
  const locale = useLocale()
  const experience = [
    { value: t('frontYears'), label: t('frontLabel'), color: 'text-primary' },
    { value: t('backStatus'), label: t('backLabel'), color: 'text-highlight' },
  ]

  return (
    <Section id="about">
      <SectionHeader eyebrow={t('eyebrow')} title={t('title')} />
      <div className="grid items-start gap-14 lg:grid-cols-[1.15fr_1fr]">
        <div className="min-w-0 space-y-10">
          <div className="reveal text-muted-foreground space-y-4 text-[17px]">
            <p>{t('intro')}</p>
            <p>{t('front')}</p>
            <p>{t('ai')}</p>
            <p>{t('background')}</p>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2">
            {experience.map((item) => (
              <li key={item.label} className="reveal">
                <Card interactive className="h-full">
                  <p className={`font-heading text-3xl font-bold lg:max-[1099px]:text-2xl ${item.color}`}>
                    {item.value}
                  </p>
                  <p className="text-muted-foreground mt-1 font-mono text-sm">{item.label}</p>
                </Card>
              </li>
            ))}
          </ul>
        </div>
        {/* Sem `reveal` aqui: a animação usa transform, que desloca o menu "Salvar imagem" (position: fixed). */}
        <Card className="min-w-0">
          <DressUpDuck locale={locale} />
        </Card>
      </div>
    </Section>
  )
}
