import { X } from 'lucide-react'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { Button } from '@/components/ui/button'
import { Chip } from '@/components/ui/chip'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import type { Project } from '@/content/projects'
import { track } from '@/lib/analytics'

const sections = ['context', 'role', 'challenge', 'solution', 'result'] as const

type Props = { project: Project | null; onClose: () => void; onCloseAutoFocus: (event: Event) => void }

export function ProjectDialog({ project, onClose, onCloseAutoFocus }: Props) {
  const t = useTranslations('projects')
  const common = useTranslations('common')

  return (
    <Dialog open={project !== null} onOpenChange={(open) => !open && onClose()}>
      {project && (
        <DialogContent onCloseAutoFocus={onCloseAutoFocus}>
          <DialogClose asChild>
            <Button variant="control" size="icon" className="absolute top-3 right-3 z-10" aria-label={t('modal.close')}>
              <X aria-hidden className="size-4" />
            </Button>
          </DialogClose>
          <div className="bg-background relative mb-5 aspect-16/10 overflow-hidden rounded-sm border">
            <Image
              src={project.image}
              alt={t('imageAlt', { name: project.title })}
              fill
              sizes="(min-width: 700px) 640px, 100vw"
              className="object-cover object-top"
            />
          </div>
          <span className="text-highlight before:bg-highlight inline-flex items-center gap-2 text-[15px] font-semibold before:size-2 before:rounded-full">
            {project.company}
          </span>
          <DialogTitle className="mt-2 text-[26px] break-words uppercase">{project.title}</DialogTitle>
          <DialogDescription className="text-muted-foreground mt-1.5">{t(`items.${project.id}`)}</DialogDescription>
          <dl className="mt-6 grid gap-5">
            {sections.map((section) => {
              const key = `details.${project.id}.${section}` as Parameters<typeof t>[0]
              const text = t.has(key) ? t(key) : null
              return text ? (
                <div key={section}>
                  <dt className="text-highlight font-mono text-sm">{t(`modal.${section}`)}</dt>
                  <dd className="mt-1">{text}</dd>
                </div>
              ) : null
            })}
            <div>
              <dt className="text-highlight font-mono text-sm">{t('modal.stack')}</dt>
              <dd className="mt-2">
                <ul className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li key={tag}>
                      <Chip>{tag === 'Responsive' ? t('responsive') : tag}</Chip>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
          {project.href && (
            <Button asChild className="mt-6">
              {/* Link comum, não o do next-intl: o endereço é outro projeto, sem prefixo de idioma. */}
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('project_visited', { project: project.id })}
              >
                {t('modal.visit')} →{' '}
                <span className="sr-only">({common('opensInNewTab')})</span>
              </a>
            </Button>
          )}
        </DialogContent>
      )}
    </Dialog>
  )
}
