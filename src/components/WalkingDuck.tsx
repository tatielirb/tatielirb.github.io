'use client'

import { useTranslations } from 'next-intl'
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { PartyHat, SantaHat } from '@/components/DuckHats'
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

type Mode = 'default' | 'double' | 'christmas' | 'newyear'

const modeOf = (date: Date): Mode => {
  const month = date.getMonth() + 1
  const day = date.getDate()
  if (month === 12 && day === 22) return 'double'
  if (month === 12 && day >= 23 && day <= 25) return 'christmas'
  if ((month === 12 && day >= 26) || (month === 1 && day === 1)) return 'newyear'
  return 'default'
}

const isTouch = (event: PointerEvent<HTMLElement>) => event.pointerType === 'touch' || event.pointerType === 'pen'

type Walk = { mode: Mode; directions: Direction[] }

export function WalkingDuck() {
  const [walk, setWalk] = useState<Walk | null>(null)
  const [walks, setWalks] = useState(0)
  const finished = useRef(0)

  useEffect(() => {
    if (walk) return

    const [min, max] = walks ? nextWait : firstWait
    const timer = setTimeout(
      () => {
        const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
        if (reduced || document.hidden) return setWalks((count) => count + 1)
        const mode = modeOf(new Date())
        const first: Direction = Math.random() < 0.5 ? 'ltr' : 'rtl'
        finished.current = 0
        setWalk({ mode, directions: mode === 'double' ? [first, first === 'ltr' ? 'rtl' : 'ltr'] : [first] })
      },
      between(min, max),
    )

    return () => clearTimeout(timer)
  }, [walk, walks])

  if (!walk) return null

  const onDone = () => {
    finished.current += 1
    if (finished.current < walk.directions.length) return
    setWalk(null)
    setWalks((count) => count + 1)
  }

  return walk.directions.map((direction) => (
    <Walker key={`${walks}-${direction}`} direction={direction} mode={walk.mode} onDone={onDone} />
  ))
}

function Walker({ direction, mode, onDone }: { direction: Direction; mode: Mode; onDone: () => void }) {
  const t = useTranslations('common')
  const [stopped, setStopped] = useState(false)
  const remaining = useRef(walkDuration)
  const resume = useRef<ReturnType<typeof setTimeout>>(undefined)
  const done = useRef(onDone)

  useEffect(() => {
    done.current = onDone
  })

  useEffect(() => {
    if (stopped) return

    const startedAt = Date.now()
    const timer = setTimeout(() => done.current(), remaining.current)

    return () => {
      clearTimeout(timer)
      remaining.current -= Date.now() - startedAt
    }
  }, [stopped])

  useEffect(() => () => clearTimeout(resume.current), [])

  return (
    <div
      aria-hidden
      data-stopped={stopped || undefined}
      data-mode={mode}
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
      {(stopped || mode === 'newyear') && <span className="duck-quack">{stopped ? t('quack') : t('newYear')}</span>}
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
        <div className={direction === 'ltr' ? 'relative size-14 -scale-x-100' : 'relative size-14'}>
          <Duck width={56} height={56} className="block" />
          {mode === 'christmas' && <SantaHat className="absolute top-[-15px] left-[4px] w-[34px] -rotate-6" />}
          {mode === 'newyear' && <PartyHat className="absolute top-[-16px] left-[12px] w-5 -rotate-12" />}
        </div>
      </div>
    </div>
  )
}
