'use client'

import { Pause, Play } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { setMotionPaused, useMotionPaused } from '@/lib/motion'

export function MotionToggle() {
  const t = useTranslations('common')
  const paused = useMotionPaused()
  const label = t(paused ? 'resumeAnimations' : 'pauseAnimations')
  const Icon = paused ? Play : Pause

  useEffect(() => {
    if (paused) document.documentElement.dataset.motion = 'paused'
    else delete document.documentElement.dataset.motion
  }, [paused])

  return (
    <Button
      variant="control"
      size="icon"
      className="motion-reduce:hidden"
      aria-label={label}
      title={label}
      onClick={() => setMotionPaused(!paused)}
    >
      <Icon size={16} aria-hidden />
    </Button>
  )
}
