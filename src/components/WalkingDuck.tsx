'use client'

import { useTranslations } from 'next-intl'
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { PartyHat, SantaHat } from '@/components/DuckHats'
import { Duck } from '@/components/layout/Logo'
import { useMotionPaused } from '@/lib/motion'
import { currentSeason, type Season } from '@/lib/season'
import { modeOf, type Mode } from '@/components/walking-duck/mode'
import { Splash } from '@/components/walking-duck/Splash'

type Direction = 'ltr' | 'rtl'

const between = (min: number, max: number) => min + Math.random() * (max - min)

const firstWait = [5_000, 10_000] as const
const nextWait = [15_000, 40_000] as const
const walkDuration = 16_000
const touchPause = 2_500

const isTouch = (event: PointerEvent<HTMLElement>) => event.pointerType === 'touch' || event.pointerType === 'pen'

type Walk = { mode: Mode; season: Season; directions: Direction[] }

export function WalkingDuck() {
  const [walk, setWalk] = useState<Walk | null>(null)
  const [walks, setWalks] = useState(0)
  const finished = useRef(0)
  const paused = useMotionPaused()

  useEffect(() => {
    if (walk || paused) return

    const [min, max] = walks ? nextWait : firstWait
    const timer = setTimeout(
      () => {
        const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
        if (reduced || document.hidden) return setWalks((count) => count + 1)
        const now = new Date()
        const mode = modeOf(now)
        const season = currentSeason(now)
        const first: Direction = Math.random() < 0.5 ? 'ltr' : 'rtl'
        finished.current = 0
        setWalk({
          mode,
          season,
          directions: mode === 'double' ? [first, first === 'ltr' ? 'rtl' : 'ltr'] : [first],
        })
      },
      between(min, max),
    )

    return () => clearTimeout(timer)
  }, [walk, walks, paused])

  if (!walk || paused) return null

  const onDone = () => {
    finished.current += 1
    if (finished.current < walk.directions.length) return
    setWalk(null)
    setWalks((count) => count + 1)
  }

  return walk.directions.map((direction) => (
    <Walker key={`${walks}-${direction}`} direction={direction} mode={walk.mode} season={walk.season} onDone={onDone} />
  ))
}

export function Walker({
  direction,
  mode,
  season,
  onDone,
}: {
  direction: Direction
  mode: Mode
  season: Season
  onDone: () => void
}) {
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
      data-season={season}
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
        <Splash season={season} />
        <div className={direction === 'ltr' ? 'relative size-14 -scale-x-100' : 'relative size-14'}>
          <Duck width={56} height={56} className="block" />
          {mode === 'christmas' && <SantaHat className="absolute top-[-15px] left-[4px] w-[34px] -rotate-6" />}
          {mode === 'newyear' && <PartyHat className="absolute top-[-16px] left-[12px] w-5 -rotate-12" />}
        </div>
      </div>
    </div>
  )
}
