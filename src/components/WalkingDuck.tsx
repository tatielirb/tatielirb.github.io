'use client'

import { useTranslations } from 'next-intl'
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { Duck } from '@/components/layout/Logo'

type Direction = 'ltr' | 'rtl'

const between = (min: number, max: number) => min + Math.random() * (max - min)

const firstWait = [5_000, 10_000] as const
const nextWait = [15_000, 40_000] as const
const walkDuration = 16_000
const touchPause = 2_500

type Shape = 'drop' | 'blade'

const shapes: Record<Shape, { viewBox: string; ratio: number; path: string; tip: number }> = {
  drop: {
    viewBox: '0 0 10 14',
    ratio: 1.4,
    path: 'M6.2 0C6.6 3.2 10 5.4 10 9A5 5 0 1 1 0 9C0 6 4.6 5.2 6.2 0Z',
    tip: 180,
  },
  blade: { viewBox: '0 0 16 8', ratio: 0.5, path: 'M1.5 8C-0.5 4 4 0.4 16 0C13.4 5.2 8.4 8.4 1.5 8Z', tip: 90 },
}

const bursts = [
  { x: 3, y: 49, side: -1, delay: 0 },
  { x: 53, y: 45, side: 1, delay: 0.5 },
]

const fan = [
  { shape: 'drop', angle: 48, reach: 18, size: 8, wait: 0 },
  { shape: 'blade', angle: 24, reach: 25, size: 13, wait: 0.07 },
  { shape: 'drop', angle: 2, reach: 19, size: 5, wait: 0.14 },
] as const

const splashes = bursts.flatMap(({ x, y, side, delay }) =>
  fan.map(({ shape, angle, reach, size, wait }) => {
    const a = (side * angle * Math.PI) / 180
    const { ratio, tip } = shapes[shape]
    return {
      shape,
      left: x - size / 2,
      top: y - (size * ratio) / 2,
      size,
      dx: Math.round(Math.sin(a) * reach),
      dy: -Math.round(Math.cos(a) * reach),
      rot: side * angle + tip,
      delay: delay + wait,
    }
  }),
)

const isTouch = (event: PointerEvent<HTMLElement>) => event.pointerType === 'touch' || event.pointerType === 'pen'

export function WalkingDuck() {
  const t = useTranslations('common')
  const [direction, setDirection] = useState<Direction | null>(null)
  const [walks, setWalks] = useState(0)
  const [stopped, setStopped] = useState(false)
  const remaining = useRef(walkDuration)
  const resume = useRef<ReturnType<typeof setTimeout>>(undefined)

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

  useEffect(() => () => clearTimeout(resume.current), [])

  if (!direction) return null

  return (
    <div
      aria-hidden
      data-stopped={stopped || undefined}
      className={`duck-walk duck-walk-${direction}`}
      style={{ '--walk-duration': `${walkDuration}ms` } as CSSProperties}
      onPointerEnter={(event) => !isTouch(event) && setStopped(true)}
      onPointerLeave={(event) => !isTouch(event) && setStopped(false)}
      onPointerDown={(event) => {
        if (!isTouch(event)) return
        setStopped(true)
        clearTimeout(resume.current)
        resume.current = setTimeout(() => setStopped(false), touchPause)
      }}
    >
      {stopped && <span className="duck-quack">{t('quack')}</span>}
      <div className="duck-waddle">
        {splashes.map(({ shape, left, top, size, dx, dy, rot, delay }, i) => (
          <svg
            key={i}
            className="duck-drop"
            viewBox={shapes[shape].viewBox}
            width={size}
            height={size * shapes[shape].ratio}
            style={
              {
                left,
                top,
                '--dx': `${dx}px`,
                '--dy': `${dy}px`,
                '--rot': `${rot}deg`,
                '--delay': `${delay}s`,
              } as CSSProperties
            }
          >
            <path d={shapes[shape].path} />
          </svg>
        ))}
        {/* O pato olha para a esquerda; ao andar para a direita ele vira. */}
        <Duck width={56} height={56} className={direction === 'ltr' ? '-scale-x-100' : undefined} />
      </div>
    </div>
  )
}
