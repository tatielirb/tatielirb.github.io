import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Card } from '@/components/ui/card'
import { Chip } from '@/components/ui/chip'
import type { Project } from '@/content/projects'

export function ProjectCard({ project, position }: { project: Project; position: number }) {
  const t = useTranslations('projects')

  return (
    <Card interactive className="flex h-full flex-col p-5">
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
        <span className="text-muted-foreground font-mono text-sm">
          {String(position).padStart(2, '0')}
        </span>
        <span className="text-highlight before:bg-highlight inline-flex items-center gap-2 text-[15px] font-semibold before:size-2 before:rounded-full">
          {project.company}
        </span>
      </div>
      <h3 className="text-[22px] break-words uppercase">{project.title}</h3>
      <p className="text-muted-foreground mt-1.5">{t(`items.${project.id}`)}</p>
      <ul className="build-chips mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li key={tag}>
            <Chip>{tag === 'Responsive' ? t('responsive') : tag}</Chip>
          </li>
        ))}
      </ul>
    </Card>
  )
}
