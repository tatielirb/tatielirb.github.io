import { useSyncExternalStore } from 'react'

const key = 'motion'
const changed = 'motion-change'
let fallback: string | null = null

function read() {
  try {
    return localStorage.getItem(key)
  } catch {
    return fallback
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(changed, onChange)
  window.addEventListener('storage', onChange)
  return () => {
    window.removeEventListener(changed, onChange)
    window.removeEventListener('storage', onChange)
  }
}

export function setMotionPaused(paused: boolean) {
  const value = paused ? 'paused' : 'running'
  try {
    localStorage.setItem(key, value)
  } catch {
    fallback = value
  }
  window.dispatchEvent(new Event(changed))
}

export function useMotionPaused() {
  return useSyncExternalStore(
    subscribe,
    () => read() === 'paused',
    () => false,
  )
}
