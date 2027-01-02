import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Card } from '@/components/ui/card'
import { Chip } from '@/components/ui/chip'
import type { Project } from '@/content/projects'
import { cn } from '@/lib/utils'

type Props = { project: Project; position: number; onOpen: (trigger: HTMLElement) => void }

export function ProjectCard({ project, position, onOpen }: Props) {
  const t = useTranslations('projects')
  const hasDetails = t.has(`details.${project.id}.context` as Parameters<typeof t>[0])
  const descriptionId = `project-${project.id}-description`

  return (
    <Card interactive={hasDetails} className="relative flex h-full flex-col p-5">
      <div className="bg-background relative mb-5 aspect-16/10 overflow-hidden rounded-sm border">
        <Image
          src={project.image}
          alt={t('imageAlt', { name: project.title })}
          fill
          sizes="(min-width: 1120px) 340px, (min-width: 700px) 50vw, 100vw"
          className="object-cover object-top"
        />
      </div>
      <div className="mb-2.5 flex items-center justify-between gap-3">
        <span className="text-muted-foreground font-mono text-sm">{String(position).padStart(2, '0')}</span>
        <span className="text-highlight before:bg-highlight inline-flex items-center gap-2 text-[15px] font-semibold before:size-2 before:rounded-full">
          {project.company}
        </span>
      </div>
      <h3
        tabIndex={hasDetails ? undefined : 0}
        aria-describedby={hasDetails ? undefined : descriptionId}
        className={cn(
          'text-[22px] break-words uppercase',
          !hasDetails &&
            'focus-visible:outline-none after:pointer-events-none after:absolute after:inset-0 after:rounded-lg focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-primary',
        )}
      >
        {hasDetails ? (
          <button
            type="button"
            onClick={(event) => onOpen(event.currentTarget)}
            aria-describedby={descriptionId}
            className="cursor-pointer text-left uppercase after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-primary"
          >
            {project.title}
          </button>
        ) : (
          project.title
        )}
      </h3>
      <p id={descriptionId} className="text-muted-foreground mt-1.5">
        {t(`items.${project.id}`)}
      </p>
      <ul className="build-chips mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li key={tag}>
            <Chip>{tag === 'Responsive' ? t('responsive') : tag}</Chip>
          </li>
        ))}
      </ul>
      {hasDetails && <span className="text-primary mt-auto pt-5 font-mono text-sm">{t('modal.open')} →</span>}
    </Card>
  )
}
