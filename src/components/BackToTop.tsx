'use client'

import { ArrowUp } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useSyncExternalStore } from 'react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

function subscribe(onChange: () => void) {
  window.addEventListener('scroll', onChange, { passive: true })
  return () => window.removeEventListener('scroll', onChange)
}

/** Atalho flutuante para o topo; aparece depois de rolar uma tela. */
export function BackToTop() {
  const t = useTranslations('common')
  const visible = useSyncExternalStore(
    subscribe,
    () => window.scrollY > window.innerHeight,
    () => false,
  )

  // `invisible` também tira o link da ordem do teclado enquanto está escondido.
  return (
    <a
      href="#top"
      aria-label={t('backToTop')}
      title={t('backToTop')}
      className={cn(
        buttonVariants({ variant: 'control', size: 'sm' }),
        'fixed right-4 bottom-4 z-10 size-11 px-0 shadow-lg motion-safe:transition-all motion-safe:duration-300',
        visible ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-3 opacity-0',
      )}
    >
      <ArrowUp size={20} aria-hidden />
    </a>
  )
}
