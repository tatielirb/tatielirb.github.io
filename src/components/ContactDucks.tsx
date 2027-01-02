'use client'

import { useTranslations } from 'next-intl'
import { useEffect, useRef, useState } from 'react'
import { Duck } from '@/components/layout/Logo'
import { useMotionPaused } from '@/lib/motion'

const blue = { body: '#5b9cff', edge: '#2f6fd6', shine: '#dbeafe', mark: '#12306b' }
const purple = { body: '#a78bfa', edge: '#7c5ce0', shine: '#ede9fe', mark: '#3b1d82' }

const chat = [0, 1, 0, 1] as const
const lineTime = 2_200
const pause = 2_000

export function ContactDucks() {
  const t = useTranslations('contact.chat')
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [step, setStep] = useState(0)
  const paused = useMotionPaused()

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!visible || paused || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return

    const wait = step < chat.length ? lineTime : pause
    const timer = setTimeout(() => setStep((current) => (current + 1) % (chat.length + 1)), wait)
    return () => clearTimeout(timer)
  }, [visible, paused, step])

  const speaker = step < chat.length ? chat[step] : null

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-x-0 -top-10 flex justify-center gap-20 sm:gap-32"
    >
      {[blue, purple].map((colors, index) => (
        <div key={index} className="duck-friend relative" style={{ animationDelay: `${index * 0.8}s` }}>
          {speaker === index && (
            <span key={step} className="duck-quack">
              {t(`line${step + 1}` as 'line1')}
            </span>
          )}
          <Duck width={64} height={64} colors={colors} className={index === 0 ? '-scale-x-100' : undefined} />
        </div>
      ))}
    </div>
  )
}
