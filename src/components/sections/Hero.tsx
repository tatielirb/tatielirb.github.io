import { useTranslations } from 'next-intl'
import { Duck } from '@/components/layout/Logo'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Chip } from '@/components/ui/chip'
import { Eyebrow } from '@/components/ui/section-header'
import { heroStack } from '@/content/skills'
import { CodeSnippet } from './CodeSnippet'

export function Hero() {
  const t = useTranslations('hero')
  const common = useTranslations('common')

  return (
    <section id="top" className="relative scroll-mt-20 overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--border)_1px,transparent_1px)] mask-b-from-10% mask-b-to-90% bg-size-[26px_26px]"
      />
      <div className="container-page relative flex flex-wrap items-center gap-14 pt-18 pb-24">
        <div className="hero-in min-w-0 flex-[1_1_440px]">
          <Eyebrow className="text-balance">{t('eyebrow')}</Eyebrow>
          <h1 className="text-[clamp(32px,10.5vw,40px)] sm:text-[clamp(40px,6vw,64px)]">
            {t.rich('title', {
              blue: (chunks) => <span className="text-primary">{chunks}</span>,
              purple: (chunks) => <span className="text-highlight">{chunks}</span>,
            })}
          </h1>
          <p className="text-muted-foreground mt-6 mb-8 max-w-[640px] text-[17px]">{t('text')}</p>
          <div className="mb-8 flex flex-wrap gap-4">
            <Button asChild>
              <a href="#projects" data-umami-event="cta_clicked" data-umami-event-cta="projects">
                {t('viewProjects')}
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href="#contact" data-umami-event="cta_clicked" data-umami-event-cta="contact">
                {t('talk')}
              </a>
            </Button>
          </div>
          <ul className="flex flex-wrap gap-2">
            {heroStack.map((tech) => (
              <li key={tech}>
                <Chip>{tech}</Chip>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-in-late relative mb-11 min-w-0 flex-[1_1_400px]">
          <Card role="img" aria-label={t('codeLabel')} className="overflow-hidden p-0 font-mono text-[15px] leading-[1.8]">
            <div className="flex items-center justify-between border-b px-5 py-3">
              <span className="flex gap-1.5">
                <span className="bg-primary size-3 rounded-full" />
                <span className="bg-highlight size-3 rounded-full" />
                <span className="bg-border size-3 rounded-full" />
              </span>
              <span className="text-muted-foreground text-[13px]">tati.ts</span>
            </div>
            <div className="px-6 pt-5 pb-7 break-words">
              <CodeSnippet comment={t('duckComment')} />
            </div>
          </Card>
          <div className="duck-spot absolute right-7 -bottom-11">
            <span aria-hidden className="duck-quack">
              {common('quack')}
            </span>
            <Duck width={84} height={84} className="duck-bob" />
          </div>
        </div>
      </div>
    </section>
  )
}
