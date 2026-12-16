'use client'

import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { SectionHeader } from '@/components/ui/section-header'
import { projects } from '@/content/projects'
import { ProjectCard } from './ProjectCard'
import { Section } from './Section'

const STEP = 6

export function Projects() {
  const t = useTranslations('projects')
  const [count, setCount] = useState(STEP)
  const total = projects.length
  const shown = Math.min(count, total)

  return (
    <Section id="projects" alt>
      <SectionHeader eyebrow={t('eyebrow')} title={t('title')} />
      <ul className="grid-cards">
        {projects.slice(0, shown).map((project, index) => (
          <li key={project.id} className="reveal">
            <ProjectCard project={project} position={index + 1} />
          </li>
        ))}
      </ul>
      <div className="mt-12 flex flex-col items-center gap-4">
        <p className="text-muted-foreground font-mono text-sm" aria-live="polite">
          {t('counter', { shown, total })}
        </p>
        <div className="bg-border h-1 w-60 overflow-hidden rounded">
          <div
            className="from-primary to-highlight h-full bg-linear-to-r transition-[width] duration-500"
            style={{ width: `${(shown / total) * 100}%` }}
          />
        </div>
        {shown < total ? (
          <Button variant="outline" onClick={() => setCount(count + STEP)}>
            {t('loadMore')}
          </Button>
        ) : (
          <p className="text-muted-foreground">{t('allShown')}</p>
        )}
      </div>
    </Section>
  )
}
