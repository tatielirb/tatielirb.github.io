'use client'

import { useEffect, useRef, useState } from 'react'
import { Walker } from '@/components/WalkingDuck'

const cases = [
  { id: 'summer', label: 'Verão: gotas', mode: 'default', season: 'summer' },
  { id: 'autumn', label: 'Outono: folhas de bordo', mode: 'default', season: 'autumn' },
  { id: 'winter', label: 'Inverno: neve', mode: 'default', season: 'winter' },
  { id: 'spring', label: 'Primavera: flores', mode: 'default', season: 'spring' },
  { id: 'christmas-south', label: 'Natal no sul (verão)', mode: 'christmas', season: 'summer' },
  { id: 'christmas-north', label: 'Natal no norte (inverno)', mode: 'christmas', season: 'winter' },
  { id: 'newyear-north', label: 'Ano Novo no norte (inverno)', mode: 'newyear', season: 'winter' },
  { id: 'newyear-south', label: 'Ano Novo no sul (verão)', mode: 'newyear', season: 'summer' },
  {
    id: 'birthday-south',
    label: 'Aniversário 21/03 (Brasil, outono)',
    mode: 'default',
    season: 'autumn',
    birthday: true,
  },
  {
    id: 'birthday-north',
    label: 'Aniversário 21/03 (Europa, primavera)',
    mode: 'default',
    season: 'spring',
    birthday: true,
  },
  { id: 'double-summer', label: 'Dia 22: dois patinhos (verão)', mode: 'double', season: 'summer' },
  { id: 'double-autumn', label: 'Dia 22: dois patinhos (outono)', mode: 'double', season: 'autumn' },
  { id: 'double-winter', label: 'Dia 22: dois patinhos (inverno)', mode: 'double', season: 'winter' },
  { id: 'double-spring', label: 'Dia 22: dois patinhos (primavera)', mode: 'double', season: 'spring' },
] as const

const all = 'all'

export function SeasonPreview() {
  const [choice, setChoice] = useState<string>(all)
  const [index, setIndex] = useState(0)
  const [round, setRound] = useState(0)
  const finished = useRef(0)

  const playing = choice === all ? cases[index] : cases.find((item) => item.id === choice)
  const birthday = playing && 'birthday' in playing

  useEffect(() => {
    if (!birthday) return
    document.documentElement.dataset.birthday = ''
    return () => void delete document.documentElement.dataset.birthday
  }, [birthday])

  const directions = playing?.mode === 'double' ? (['ltr', 'rtl'] as const) : (['rtl'] as const)

  const choose = (next: string) => {
    finished.current = 0
    setChoice(next)
    setIndex(0)
    setRound((current) => current + 1)
  }

  const onDone = () => {
    finished.current += 1
    if (finished.current < directions.length) return
    finished.current = 0
    if (choice === all) setIndex((current) => current + 1)
    else setRound((current) => current + 1)
  }

  return (
    <main className="min-h-screen p-8">
      <nav aria-label="Escolher o que passa" className="relative z-10 flex flex-wrap justify-center gap-2">
        {[{ id: all, label: 'Todos em sequência' }, ...cases].map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={choice === item.id}
            className="rounded-full border px-3 py-1 font-mono text-sm aria-pressed:bg-primary aria-pressed:text-primary-foreground"
            onClick={() => choose(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
      <p className="mt-6 text-center font-mono text-sm" aria-live="polite">
        {playing ? playing.label : 'Fim da sequência'}
      </p>
      {playing ? (
        directions.map((direction) => (
          <Walker
            key={`${choice}-${index}-${round}-${direction}`}
            direction={direction}
            mode={playing.mode}
            season={playing.season}
            onDone={onDone}
          />
        ))
      ) : (
        <button type="button" className="mx-auto mt-4 block rounded-full border px-4 py-2" onClick={() => choose(all)}>
          Ver de novo
        </button>
      )}
    </main>
  )
}
