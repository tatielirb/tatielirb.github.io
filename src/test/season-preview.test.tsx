import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { NextIntlClientProvider } from 'next-intl'
import type { ReactNode } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import pt from '@messages/pt.json'
import Page from '@/app/[locale]/preview-estacoes/page'
import { SeasonPreview } from '@/app/[locale]/preview-estacoes/preview'

const wrapper = ({ children }: { children: ReactNode }) => (
  <NextIntlClientProvider locale="pt" messages={pt}>
    {children}
  </NextIntlClientProvider>
)

const walkers = (container: HTMLElement) => [...container.querySelectorAll('.duck-walk')]
const seasonOf = (container: HTMLElement) => walkers(container).map((walker) => walker.getAttribute('data-season'))

beforeEach(() => vi.useFakeTimers())
afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.unstubAllEnvs()
  delete document.documentElement.dataset.birthday
})

describe('página de demonstração das estações', () => {
  it('por padrão passa todos em sequência, começando pelo verão', () => {
    const { container } = render(<SeasonPreview />, { wrapper })
    expect(seasonOf(container)).toEqual(['summer'])

    act(() => void vi.advanceTimersByTime(16_000))
    expect(seasonOf(container)).toEqual(['autumn'])
    act(() => void vi.advanceTimersByTime(16_000))
    expect(seasonOf(container)).toEqual(['winter'])
  })

  it('deixa escolher qual passa, e repete esse até escolher outro', () => {
    const { container } = render(<SeasonPreview />, { wrapper })

    fireEvent.click(screen.getByRole('button', { name: /Inverno/ }))
    expect(seasonOf(container)).toEqual(['winter'])

    act(() => void vi.advanceTimersByTime(16_000))
    expect(seasonOf(container)).toEqual(['winter'])

    fireEvent.click(screen.getByRole('button', { name: /Primavera/ }))
    expect(seasonOf(container)).toEqual(['spring'])
  })

  it('marca a opção escolhida', () => {
    render(<SeasonPreview />, { wrapper })
    const winter = screen.getByRole('button', { name: /Inverno/ })
    fireEvent.click(winter)
    expect(winter.getAttribute('aria-pressed')).toBe('true')
    expect(screen.getByRole('button', { name: /Todos em sequência/ }).getAttribute('aria-pressed')).toBe('false')
  })

  it('o Natal escolhido mostra o chapéu com a estação do hemisfério', () => {
    const { container } = render(<SeasonPreview />, { wrapper })
    fireEvent.click(screen.getByRole('button', { name: /Natal no norte/ }))
    expect(container.querySelector('[data-hat="santa"]')).not.toBeNull()
    expect(seasonOf(container)).toEqual(['winter'])
  })

  it.each([
    ['Verão', 'summer'],
    ['Outono', 'autumn'],
    ['Inverno', 'winter'],
    ['Primavera', 'spring'],
  ])('o dia 22 de %s mostra os dois patinhos, ambos na estação', (name, season) => {
    const { container } = render(<SeasonPreview />, { wrapper })
    fireEvent.click(screen.getByRole('button', { name: new RegExp(`Dia 22.*${name}`, 'i') }))
    expect(walkers(container).length).toBe(2)
    expect(seasonOf(container)).toEqual([season, season])
  })

  it('voltar a Todos em sequência recomeça do verão', () => {
    const { container } = render(<SeasonPreview />, { wrapper })
    fireEvent.click(screen.getByRole('button', { name: /Inverno/ }))
    fireEvent.click(screen.getByRole('button', { name: /Todos em sequência/ }))
    expect(seasonOf(container)).toEqual(['summer'])
  })
})

describe('aniversário na demonstração', () => {
  it('o aniversário no sul (outono) liga o chapéu de aniversário', () => {
    const { container } = render(<SeasonPreview />, { wrapper })
    fireEvent.click(screen.getByRole('button', { name: /Aniversário.*Brasil/ }))

    expect(document.documentElement.dataset.birthday).toBe('')
    expect(seasonOf(container)).toEqual(['autumn'])
  })

  it('o aniversário no norte (primavera) também', () => {
    const { container } = render(<SeasonPreview />, { wrapper })
    fireEvent.click(screen.getByRole('button', { name: /Aniversário.*Europa/ }))

    expect(document.documentElement.dataset.birthday).toBe('')
    expect(seasonOf(container)).toEqual(['spring'])
  })

  it('o chapéu some quando escolhe outro caso e quando sai da página', () => {
    const { unmount } = render(<SeasonPreview />, { wrapper })
    fireEvent.click(screen.getByRole('button', { name: /Aniversário.*Brasil/ }))
    fireEvent.click(screen.getByRole('button', { name: /Inverno/ }))
    expect(document.documentElement.dataset.birthday).toBeUndefined()

    fireEvent.click(screen.getByRole('button', { name: /Aniversário.*Brasil/ }))
    unmount()
    expect(document.documentElement.dataset.birthday).toBeUndefined()
  })
})

describe('página em produção', () => {
  it('não existe: devolve 404', () => {
    vi.stubEnv('NODE_ENV', 'production')
    expect(() => Page()).toThrow()
  })

  it('em desenvolvimento aparece normalmente', () => {
    vi.stubEnv('NODE_ENV', 'development')
    expect(() => Page()).not.toThrow()
  })
})
