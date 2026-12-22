import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { NextIntlClientProvider } from 'next-intl'
import type { ReactNode } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import pt from '@messages/pt.json'
import { WalkingDuck } from '@/components/WalkingDuck'

const wrapper = ({ children }: { children: ReactNode }) => (
  <NextIntlClientProvider locale="pt" messages={pt}>
    {children}
  </NextIntlClientProvider>
)
const walking = (container: HTMLElement) => container.querySelector('.duck-walk')

const at = (month: number, day: number) => vi.setSystemTime(new Date(2026, month - 1, day, 12))

beforeEach(() => {
  vi.useFakeTimers()
  at(6, 15)
})
afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.restoreAllMocks()
})

describe('WalkingDuck', () => {
  it('começa escondido e passeia depois de alguns segundos', () => {
    const { container } = render(<WalkingDuck />, { wrapper })
    expect(walking(container)).toBeNull()

    act(() => void vi.advanceTimersByTime(10_000))
    expect(walking(container)).not.toBeNull()
    expect(container.querySelectorAll('.duck-drop').length).toBeGreaterThan(2)
  })

  it('sorteia o sentido e some ao terminar a caminhada', () => {
    const random = vi.spyOn(Math, 'random')

    random.mockReturnValue(0.1)
    const first = render(<WalkingDuck />, { wrapper })
    act(() => void vi.advanceTimersByTime(10_000))
    expect(walking(first.container)?.className).toContain('duck-walk-ltr')
    first.unmount()

    random.mockReturnValue(0.9)
    const second = render(<WalkingDuck />, { wrapper })
    act(() => void vi.advanceTimersByTime(10_000))
    const duck = walking(second.container)!
    expect(duck.className).toContain('duck-walk-rtl')

    act(() => void vi.advanceTimersByTime(16_000))
    expect(walking(second.container)).toBeNull()
  })

  it('não aparece para quem prefere menos animação', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }))
    const { container } = render(<WalkingDuck />, { wrapper })

    act(() => void vi.advanceTimersByTime(60_000))
    expect(walking(container)).toBeNull()
    vi.unstubAllGlobals()
  })

  it('para e faz quack quando o mouse encosta, e retoma de onde parou', () => {
    const { container } = render(<WalkingDuck />, { wrapper })
    act(() => void vi.advanceTimersByTime(10_000))
    const duck = walking(container)!
    expect(screen.queryByText(pt.common.quack)).toBeNull()

    act(() => void vi.advanceTimersByTime(10_000))
    fireEvent.pointerEnter(duck)
    expect(screen.getByText(pt.common.quack)).toBeTruthy()
    expect(duck.hasAttribute('data-stopped')).toBe(true)

    // Parado, o tempo não corre: o pato não some mesmo depois de muito tempo.
    act(() => void vi.advanceTimersByTime(60_000))
    expect(walking(container)).not.toBeNull()

    fireEvent.pointerLeave(duck)
    expect(screen.queryByText(pt.common.quack)).toBeNull()
    act(() => void vi.advanceTimersByTime(16_000))
    expect(walking(container)).toBeNull()
  })

  it('no toque, para por um tempo e volta a andar sozinho, sem precisar segurar', () => {
    const { container } = render(<WalkingDuck />, { wrapper })
    act(() => void vi.advanceTimersByTime(10_000))
    const duck = walking(container)!

    fireEvent.pointerDown(duck, { pointerType: 'touch' })
    fireEvent.pointerUp(duck, { pointerType: 'touch' })
    fireEvent.pointerLeave(duck, { pointerType: 'touch' })
    expect(screen.getByText(pt.common.quack)).toBeTruthy()
    expect(duck.hasAttribute('data-stopped')).toBe(true)

    act(() => void vi.advanceTimersByTime(2_600))
    expect(screen.queryByText(pt.common.quack)).toBeNull()
    expect(duck.hasAttribute('data-stopped')).toBe(false)
  })

  it.each(Array.from({ length: 12 }, (_, index) => [index + 1, 22]))(
    'dia 22 (mês %i): dois patinhos andando em sentidos opostos',
    (month, day) => {
      at(month, day)
      const { container } = render(<WalkingDuck />, { wrapper })
      act(() => void vi.advanceTimersByTime(10_000))

      const ducks = [...container.querySelectorAll('.duck-walk')]
      expect(ducks.map((duck) => duck.className.includes('duck-walk-ltr')).sort()).toEqual([false, true])

      act(() => void vi.advanceTimersByTime(16_000))
      expect(walking(container)).toBeNull()
    },
  )

  it.each([
    [12, 23],
    [12, 25],
  ])('dia %i/%i: patinho de chapéu de Natal', (month, day) => {
    at(month, day)
    const { container } = render(<WalkingDuck />, { wrapper })
    act(() => void vi.advanceTimersByTime(10_000))

    expect(container.querySelectorAll('.duck-walk').length).toBe(1)
    expect(container.querySelector('[data-hat="santa"]')).not.toBeNull()
  })

  it.each([
    [12, 26],
    [1, 1],
  ])('dia %i/%i: patinho de chapéu de festa falando feliz ano novo', (month, day) => {
    at(month, day)
    const { container } = render(<WalkingDuck />, { wrapper })
    act(() => void vi.advanceTimersByTime(10_000))

    expect(container.querySelector('[data-hat="party"]')).not.toBeNull()
    expect(container.querySelector('.duck-quack')?.textContent).toBe(pt.common.newYear)
  })

  it('a partir de 2 de janeiro volta ao patinho de sempre', () => {
    at(1, 2)
    const { container } = render(<WalkingDuck />, { wrapper })
    act(() => void vi.advanceTimersByTime(10_000))

    expect(container.querySelectorAll('.duck-walk').length).toBe(1)
    expect(container.querySelector('[data-hat]')).toBeNull()
    expect(container.querySelector('.duck-quack')).toBeNull()
  })
})
