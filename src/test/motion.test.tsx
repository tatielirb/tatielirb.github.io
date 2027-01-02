import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { NextIntlClientProvider } from 'next-intl'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import pt from '@messages/pt.json'
import { ContactDucks } from '@/components/ContactDucks'
import { MotionToggle } from '@/components/MotionToggle'
import { WalkingDuck } from '@/components/WalkingDuck'

const show = (ui: React.ReactNode) =>
  render(
    <NextIntlClientProvider locale="pt" messages={pt}>
      {ui}
    </NextIntlClientProvider>,
  )
const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms))
const press = (name: string) => fireEvent.click(screen.getByRole('button', { name }))
const walkingDuck = () => document.querySelector('.duck-walk')

beforeEach(() => {
  vi.useFakeTimers()
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(private notify: (entries: { isIntersecting: boolean }[]) => void) {}
      observe() {
        this.notify([{ isIntersecting: true }])
      }
      disconnect() {}
    },
  )
})
afterEach(() => {
  cleanup()
  localStorage.clear()
  delete document.documentElement.dataset.motion
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('pausar animações', () => {
  it('alterna entre pausar e retomar, marcando a página', () => {
    show(<MotionToggle />)

    press(pt.common.pauseAnimations)
    expect(document.documentElement.dataset.motion).toBe('paused')

    press(pt.common.resumeAnimations)
    expect(document.documentElement.dataset.motion).toBeUndefined()
  })

  it('lembra a escolha na próxima visita', () => {
    show(<MotionToggle />)
    press(pt.common.pauseAnimations)
    cleanup()

    show(<MotionToggle />)

    expect(screen.getByRole('button', { name: pt.common.resumeAnimations })).toBeTruthy()
    expect(document.documentElement.dataset.motion).toBe('paused')
  })

  it('para a conversa dos patos no contato', () => {
    show(
      <>
        <MotionToggle />
        <ContactDucks />
      </>,
    )
    press(pt.common.pauseAnimations)

    wait(20_000)

    expect(screen.getByText(pt.contact.chat.line1)).toBeTruthy()
  })

  it('tira o pato andando e não deixa voltar enquanto estiver pausado', () => {
    show(
      <>
        <MotionToggle />
        <WalkingDuck />
      </>,
    )
    wait(10_000)
    expect(walkingDuck()).not.toBeNull()

    press(pt.common.pauseAnimations)
    expect(walkingDuck()).toBeNull()
    wait(60_000)
    expect(walkingDuck()).toBeNull()

    press(pt.common.resumeAnimations)
    wait(10_000)
    expect(walkingDuck()).not.toBeNull()
  })
})
