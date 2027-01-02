import { useTranslations } from 'next-intl'
import { Card } from '@/components/ui/card'
import { Chip } from '@/components/ui/chip'
import { SectionHeader } from '@/components/ui/section-header'
import { aiPractices, aiTools, differentials, hardSkills, languages, softSkills } from '@/content/skills'
import { cn } from '@/lib/utils'
import { Section } from './Section'

export function Skills() {
  const t = useTranslations('skills')
  const groups = [
    { tag: 'hard', title: t('groups.hard'), items: hardSkills },
    { tag: 'ai', title: t('groups.ai'), items: [...aiTools, ...aiPractices.map((id) => t(`ai.${id}`))] },
    { tag: 'soft', title: t('groups.soft'), items: softSkills.map((id) => t(`soft.${id}`)) },
    { tag: 'diff', title: t('groups.differentials'), items: differentials.map((id) => t(`differentials.${id}`)) },
    { tag: 'lang', title: t('groups.languages'), items: languages.map((id) => t(`languages.${id}`)) },
  ]

  return (
    <Section id="skills">
      <SectionHeader eyebrow={t('eyebrow')} title={t('title')} />
      <div className="grid-cards">
        {groups.map((group, index) => (
          <Card key={group.tag} interactive className={cn('reveal', (group.tag === 'hard' || group.tag === 'lang') && 'col-span-full')}>
            <span className="text-muted-foreground font-mono text-[13px]">
              <span aria-hidden>{'// '}</span>
              {group.tag}
            </span>
            <h3 className={cn('mt-1 mb-4.5 text-[22px]', index % 2 ? 'text-highlight' : 'text-primary')}>
              {group.title}
            </h3>
            <ul className="build-chips flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item}>
                  <Chip>{item}</Chip>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  )
}
