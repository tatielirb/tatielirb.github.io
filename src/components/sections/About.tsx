import { useTranslations } from 'next-intl'
import { Card } from '@/components/ui/card'
import { SectionHeader } from '@/components/ui/section-header'
import { Section } from './Section'

export function About() {
  const t = useTranslations('about')
  const experience = [
    { value: t('frontYears'), label: t('frontLabel'), color: 'text-primary' },
    { value: t('backStatus'), label: t('backLabel'), color: 'text-highlight' },
  ]

  return (
    <Section id="about">
      <SectionHeader eyebrow={t('eyebrow')} title={t('title')} />
      <div className="flex flex-wrap gap-14">
        <div className="reveal text-muted-foreground min-w-0 flex-[2_1_420px] space-y-4 text-[17px]">
          <p>{t('intro')}</p>
          <p>{t('front')}</p>
          <p>{t('ai')}</p>
          <p>{t('background')}</p>
        </div>
        <ul className="flex min-w-0 flex-[1_1_220px] flex-col gap-5">
          {experience.map((item) => (
            <li key={item.label} className="reveal">
              <Card interactive>
                <p className={`font-heading text-4xl font-bold ${item.color}`}>{item.value}</p>
                <p className="text-muted-foreground mt-1 font-mono text-sm">{item.label}</p>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
