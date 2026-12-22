'use client'

import { useTranslations } from 'next-intl'
import { useEffect, useMemo, useState, useSyncExternalStore } from 'react'
import { accessories, slots, type Slot } from '@/components/DuckAccessories'
import { DressDuck } from '@/components/DressDuck'
import { cn } from '@/lib/utils'

type Outfit = Partial<Record<Slot, string>>

const storageKey = 'duck-outfit'
const changeEvent = 'duck-outfit-change'

function subscribe(callback: () => void) {
  window.addEventListener(changeEvent, callback)
  return () => window.removeEventListener(changeEvent, callback)
}

function read() {
  try {
    return sessionStorage.getItem(storageKey) ?? ''
  } catch {
    return ''
  }
}

function randomOutfit(): Outfit {
  const pick = (slot: Slot) => {
    const options = accessories.filter((item) => item.slot === slot)
    return options[Math.floor(Math.random() * options.length)].id
  }
  const outfit: Outfit = Object.fromEntries(slots.filter(() => Math.random() < 0.6).map((slot) => [slot, pick(slot)]))
  if (!Object.keys(outfit).length) {
    const slot = slots[Math.floor(Math.random() * slots.length)]
    outfit[slot] = pick(slot)
  }
  return outfit
}

function parse(raw: string): Outfit {
  try {
    const saved = JSON.parse(raw || '{}') as Outfit
    return Object.fromEntries(
      slots.flatMap((slot) =>
        accessories.some((item) => item.slot === slot && item.id === saved[slot]) ? [[slot, saved[slot]]] : [],
      ),
    )
  } catch {
    return {}
  }
}

function save(outfit: Outfit) {
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(outfit))
  } catch {}
  window.dispatchEvent(new Event(changeEvent))
}

export function DressUpDuck() {
  const t = useTranslations('about.dress')
  const raw = useSyncExternalStore(subscribe, read, () => '')
  const outfit = useMemo(() => parse(raw), [raw])
  const [hop, setHop] = useState(0)
  const [bubble, setBubble] = useState(false)
  const [tab, setTab] = useState<Slot>('head')

  useEffect(() => {
    try {
      if (sessionStorage.getItem(storageKey) === null) save(randomOutfit())
    } catch {}
  }, [])

  useEffect(() => {
    if (!bubble) return
    const timer = setTimeout(() => setBubble(false), 1_400)
    return () => clearTimeout(timer)
  }, [bubble])

  const change = (next: Outfit) => {
    save(next)
    setHop((count) => count + 1)
  }

  const toggle = (slot: Slot, id: string) => {
    const next = { ...outfit, [slot]: outfit[slot] === id ? undefined : id }
    change(next)
  }

  const surprise = () => change(randomOutfit())

  const worn = accessories.filter((item) => outfit[item.slot] === item.id)
  const label = (id: string) => t(`items.${id}` as Parameters<typeof t>[0])

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="relative mx-auto">
        <button
          type="button"
          aria-label={t('poke')}
          onClick={() => setBubble(true)}
          className="focus-visible:outline-primary relative block aspect-[76/100] w-52 cursor-pointer rounded-lg"
        >
          {bubble && <span className="duck-quack">{t('quack')}</span>}
          <span
            key={hop}
            data-dressed={outfit.head ? '' : undefined}
            className={cn('block size-full', hop > 0 && 'duck-hop')}
          >
            <DressDuck
              className="size-full overflow-visible"
              behind={worn
                .filter((item) => item.behind)
                .map((item) => (
                  <g key={item.id} data-accessory={item.id}>
                    {item.art}
                  </g>
                ))}
            >
              {worn
                .filter((item) => !item.behind)
                .map((item) => (
                  <g key={item.id} data-accessory={item.id}>
                    {item.art}
                  </g>
                ))}
            </DressDuck>
          </span>
        </button>
      </div>
      <div className="w-full min-w-0 space-y-4">
        <div>
          <p className="font-heading text-xl font-bold">{t('title')}</p>
          <p className="text-muted-foreground text-sm">{t('hint')}</p>
        </div>
        <div role="tablist" aria-label={t('title')} className="flex flex-wrap gap-1 border-b">
          {slots.map((slot) => (
            <button
              key={slot}
              type="button"
              role="tab"
              id={`dress-tab-${slot}`}
              aria-selected={tab === slot}
              aria-controls="dress-panel"
              onClick={() => setTab(slot)}
              className={cn(
                '-mb-px flex items-center gap-1.5 border-b-2 px-3 py-2 text-sm transition-colors',
                tab === slot
                  ? 'border-primary text-foreground'
                  : 'text-muted-foreground hover:text-foreground border-transparent',
              )}
            >
              {t(slot)}
              {outfit[slot] && <span aria-hidden className="bg-primary size-1.5 rounded-full" />}
            </button>
          ))}
        </div>
        <div role="tabpanel" id="dress-panel" aria-labelledby={`dress-tab-${tab}`} className="flex flex-wrap gap-2">
          {accessories
            .filter((item) => item.slot === tab)
            .map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={outfit[tab] === item.id}
                onClick={() => toggle(tab, item.id)}
                className={cn(
                  'rounded-full border px-3 py-1 text-sm transition-colors',
                  outfit[tab] === item.id
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'hover:border-primary',
                )}
              >
                {label(item.id)}
              </button>
            ))}
        </div>
        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={surprise}
            className="hover:border-primary rounded-full border px-4 py-1.5 text-sm"
          >
            {t('surprise')}
          </button>
          <button
            type="button"
            onClick={() => change({})}
            disabled={!worn.length}
            className="hover:border-primary rounded-full border px-4 py-1.5 text-sm disabled:opacity-40"
          >
            {t('clear')}
          </button>
        </div>
      </div>
    </div>
  )
}
