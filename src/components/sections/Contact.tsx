import { useTranslations } from 'next-intl'
import { ContactDucks } from '@/components/ContactDucks'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Eyebrow } from '@/components/ui/section-header'
import { socialLinks } from '@/content/social'
import { Section } from './Section'

export function Contact() {
  const t = useTranslations('contact')
  const common = useTranslations('common')

  return (
    <Section id="contact">
      <Card className="build-zoom border-highlight relative px-8 py-14 text-center">
        <ContactDucks />
        <Eyebrow>{t('eyebrow')}</Eyebrow>
        <h2 className="text-[44px]">{t('title')}</h2>
        <p className="text-muted-foreground mx-auto mt-4 mb-7 max-w-[480px] text-lg">{t('text')}</p>
        <ul className="flex flex-wrap justify-center gap-4">
          {socialLinks.map((link, index) => (
            <li key={link.name}>
              <Button asChild variant={index === 0 ? 'primary' : 'outline'}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-umami-event="contact_clicked"
                  data-umami-event-network={link.name}
                >
                  {link.name}{' '}
                  <span className="sr-only">({common('opensInNewTab')})</span>
                </a>
              </Button>
            </li>
          ))}
        </ul>
      </Card>
    </Section>
  )
}
