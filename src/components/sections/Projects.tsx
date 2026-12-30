'use client'

import { useTranslations } from 'next-intl'
import { useState } from 'react'
import { Duck } from '@/components/layout/Logo'
import { Button } from '@/components/ui/button'
import { SectionHeader } from '@/components/ui/section-header'
import { filterProjects, filters } from '@/content/projects'
import type { Project } from '@/content/projects'
import { track } from '@/lib/analytics'
import { ProjectCard } from './ProjectCard'
import { ProjectDialog } from './ProjectDialog'
import { Section } from './Section'

const STEP = 6

export function Projects() {
  const t = useTranslations('projects')
  const [count, setCount] = useState(STEP)
  const [selected, setSelected] = useState<Project | null>(null)
  const [filter, setFilter] = useState(filters[0])
  const projects = filterProjects(filter)
  const total = projects.length
  const shown = Math.min(count, total)

  return (
    <Section id="projects" alt>
      <SectionHeader eyebrow={t('eyebrow')} title={t('title')} />
      <div role="group" aria-label={t('filterLabel')} className="mb-8 flex flex-wrap gap-2">
        {filters.map((item) => (
          <Button
            key={item.id}
            variant="control"
            size="sm"
            aria-pressed={item === filter}
            className="aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground rounded-full"
            onClick={() => {
              setFilter(item)
              setCount(STEP)
            }}
          >
            {item.label ?? t('filterAll')}
            <span className="font-mono text-xs">{filterProjects(item).length}</span>
          </Button>
        ))}
      </div>
      <ul className="grid-cards build-grid">
        {projects.slice(0, shown).map((project, index) => (
          <li key={project.id}>
            <ProjectCard
              project={project}
              position={index + 1}
              onOpen={() => {
                track('project_opened', { project: project.id })
                setSelected(project)
              }}
            />
          </li>
        ))}
      </ul>
      <div className="mt-12 flex flex-col items-center gap-4">
        <div className="bg-border relative mt-5 h-1 w-60 rounded">
          <div
            className="from-primary to-highlight h-full rounded bg-linear-to-r transition-[width] duration-500"
            style={{ width: `${(shown / total) * 100}%` }}
          />
          <Duck
            width={28}
            height={28}
            className="absolute bottom-0.5 -translate-x-1/2 -scale-x-100 transition-[left] duration-500"
            style={{ left: `${(shown / total) * 100}%` }}
          />
        </div>
        <p className="text-muted-foreground font-mono text-sm" aria-live="polite">
          {t('counter', { shown, total })}
        </p>
        {shown < total ? (
          <Button variant="outline" onClick={() => setCount(count + STEP)}>
            {t('loadMore')}
          </Button>
        ) : (
          <>
            <p className="text-muted-foreground">{t('allShown')}</p>
            <Button
              variant="outline"
              onClick={() => {
                setCount(STEP)
                requestAnimationFrame(() => document.getElementById('projects')?.scrollIntoView())
              }}
            >
              {t('showLess')}
            </Button>
          </>
        )}
      </div>
      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </Section>
  )
}
