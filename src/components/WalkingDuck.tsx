'use client'

import { useTranslations } from 'next-intl'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Duck } from '@/components/layout/Logo'

type Direction = 'ltr' | 'rtl'

const between = (min: number, max: number) => min + Math.random() * (max - min)

// Pausa entre uma passada e outra; a primeira vem mais cedo para quem acabou de chegar.
const firstWait = [5_000, 10_000] as const
const nextWait = [15_000, 40_000] as const
const walkDuration = 16_000

export function WalkingDuck() {
  const t = useTranslations('common')
  const [direction, setDirection] = useState<Direction | null>(null)
  const [walks, setWalks] = useState(0)
  const [stopped, setStopped] = useState(false)
  const remaining = useRef(walkDuration)

  useEffect(() => {
    if (direction) return

    const [min, max] = walks ? nextWait : firstWait
    const timer = setTimeout(
      () => {
        const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
        if (reduced || document.hidden) return setWalks((count) => count + 1)
        remaining.current = walkDuration
        setDirection(Math.random() < 0.5 ? 'ltr' : 'rtl')
      },
      between(min, max),
    )

    return () => clearTimeout(timer)
  }, [direction, walks])

  useEffect(() => {
    if (!direction || stopped) return

    // Não depende de `animationend`: se a animação não rodar, o pato sai da tela mesmo assim.
    // Enquanto o mouse segura o pato, o tempo que falta fica guardado.
    const startedAt = Date.now()
    const timer = setTimeout(() => {
      setDirection(null)
      setWalks((count) => count + 1)
    }, remaining.current)

    return () => {
      clearTimeout(timer)
      remaining.current -= Date.now() - startedAt
    }
  }, [direction, stopped])

  if (!direction) return null

  return (
    <div
      aria-hidden
      data-stopped={stopped || undefined}
      className={`duck-walk duck-walk-${direction}`}
      style={{ '--walk-duration': `${walkDuration}ms` } as CSSProperties}
      onPointerEnter={() => setStopped(true)}
      onPointerLeave={() => setStopped(false)}
    >
      {stopped && <span className="duck-quack">{t('quack')}</span>}
      <div className="duck-waddle">
        {/* O pato olha para a esquerda; ao andar para a direita ele vira. */}
        <Duck width={56} height={56} className={direction === 'ltr' ? '-scale-x-100' : undefined} />
      </div>
    </div>
  )
}
