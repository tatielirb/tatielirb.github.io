import { cleanup, render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { BirthdayMode, isBirthday } from '@/components/BirthdayMode'
import { Duck } from '@/components/layout/Logo'

beforeEach(() => vi.useFakeTimers())
afterEach(() => {
  cleanup()
  vi.useRealTimers()
  delete document.documentElement.dataset.birthday
})

describe('aniversário', () => {
  it('é só dia 21 de março, em qualquer ano', () => {
    expect(isBirthday(new Date(2026, 2, 21))).toBe(true)
    expect(isBirthday(new Date(2031, 2, 21))).toBe(true)
    expect(isBirthday(new Date(2026, 2, 20))).toBe(false)
    expect(isBirthday(new Date(2026, 2, 22))).toBe(false)
    expect(isBirthday(new Date(2026, 3, 21))).toBe(false)
  })

  it('marca a página no dia 21 de março e desmarca ao sair', () => {
    vi.setSystemTime(new Date(2026, 2, 21, 12))
    const { unmount } = render(<BirthdayMode />)
    expect(document.documentElement.dataset.birthday).toBe('')

    unmount()
    expect(document.documentElement.dataset.birthday).toBeUndefined()
  })

  it('não marca nos outros dias', () => {
    vi.setSystemTime(new Date(2026, 5, 15, 12))
    render(<BirthdayMode />)
    expect(document.documentElement.dataset.birthday).toBeUndefined()
  })

  it('todo patinho carrega o chapéu, que o CSS só mostra no aniversário', () => {
    const { container } = render(<Duck />)
    expect(container.querySelector('svg[data-duck] .duck-birthday-hat')).not.toBeNull()
  })
})
