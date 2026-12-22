import { act, cleanup, render } from '@testing-library/react'
import { NextIntlClientProvider } from 'next-intl'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import pt from '@messages/pt.json'
import { ContactDucks } from '@/components/ContactDucks'

const show = () =>
  render(
    <NextIntlClientProvider locale="pt" messages={pt}>
      <ContactDucks />
    </NextIntlClientProvider>,
  )
const bubbles = (container: HTMLElement) =>
  [...container.querySelectorAll('.duck-quack')].map((node) => node.textContent)

beforeEach(() => {
  vi.useFakeTimers()
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(private callback: (entries: { isIntersecting: boolean }[]) => void) {}
      observe() {
        this.callback([{ isIntersecting: true }])
      }
      disconnect() {}
    },
  )
})
afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('ContactDucks', () => {
  it('mostra dois patinhos de cores diferentes', () => {
    const { container } = show()
    const bodies = [...container.querySelectorAll('svg g[fill]')].map((group) => group.getAttribute('fill'))

    expect(bodies).toHaveLength(2)
    expect(new Set(bodies).size).toBe(2)
  })

  it('conversam um de cada vez e fazem uma pausa no fim', () => {
    const { container } = show()
    const { line1, line2, line3, line4 } = pt.contact.chat

    expect(bubbles(container)).toEqual([line1])
    act(() => void vi.advanceTimersByTime(2_200))
    expect(bubbles(container)).toEqual([line2])
    act(() => void vi.advanceTimersByTime(2_200))
    expect(bubbles(container)).toEqual([line3])
    act(() => void vi.advanceTimersByTime(2_200))
    expect(bubbles(container)).toEqual([line4])
    act(() => void vi.advanceTimersByTime(2_200))
    expect(bubbles(container)).toEqual([])
    act(() => void vi.advanceTimersByTime(2_000))
    expect(bubbles(container)).toEqual([line1])
  })

  it('não troca de fala para quem prefere menos animação', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }))
    const { container } = show()

    act(() => void vi.advanceTimersByTime(10_000))
    expect(bubbles(container)).toEqual([pt.contact.chat.line1])
  })
})
