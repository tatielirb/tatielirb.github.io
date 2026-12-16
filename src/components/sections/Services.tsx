import {
  Accessibility,
  AppWindow,
  Layers,
  LayoutGrid,
  LifeBuoy,
  MessageCircle,
  MonitorSmartphone,
  Pencil,
  Zap,
} from 'lucide-react'
import { useTranslations } from 'next-intl'
import { Card } from '@/components/ui/card'
import { SectionHeader } from '@/components/ui/section-header'
import { services, type ServiceIcon } from '@/content/services'
import { cn } from '@/lib/utils'
import { Section } from './Section'

const icons: Record<ServiceIcon, typeof Zap> = {
  'app-window': AppWindow,
  layers: Layers,
  'layout-grid': LayoutGrid,
  'message-circle': MessageCircle,
  pencil: Pencil,
  accessibility: Accessibility,
  zap: Zap,
  'life-buoy': LifeBuoy,
  'monitor-smartphone': MonitorSmartphone,
}

export function Services() {
  const t = useTranslations('services')

  return (
    <Section id="services" alt>
      <SectionHeader eyebrow={t('eyebrow')} title={t('title')} />
      <ul className="grid-cards build-grid build-zoom-grid">
        {services.map(({ id, icon }, index) => {
          const Icon = icons[icon]

          return (
            <li key={id}>
              <Card interactive className="h-full">
                <div
                  className={cn(
                    'mb-5 flex size-12 items-center justify-center rounded-md border',
                    index % 2 ? 'text-highlight' : 'text-primary',
                  )}
                >
                  <Icon aria-hidden />
                </div>
                <h3 className="text-[22px]">{t(`items.${id}.title`)}</h3>
                <p className="text-muted-foreground mt-3">{t(`items.${id}.description`)}</p>
              </Card>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
