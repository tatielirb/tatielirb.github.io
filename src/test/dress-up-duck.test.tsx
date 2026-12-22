import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { NextIntlClientProvider } from 'next-intl'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import pt from '@messages/pt.json'
import { DressUpDuck } from '@/components/DressUpDuck'

const renderDuck = () =>
  render(
    <NextIntlClientProvider locale="pt" messages={pt}>
      <DressUpDuck />
    </NextIntlClientProvider>,
  )

beforeEach(() => sessionStorage.setItem('duck-outfit', '{}'))
afterEach(() => {
  cleanup()
  sessionStorage.clear()
  vi.restoreAllMocks()
})

describe('patinho vestível', () => {
  it('sorteia um visual quando a pessoa chega ao site', () => {
    sessionStorage.clear()
    const { container } = renderDuck()
    expect(container.querySelectorAll('[data-accessory]').length).toBeGreaterThan(0)
    expect(sessionStorage.getItem('duck-outfit')).not.toBeNull()
  })

  it('sempre sorteia pelo menos um acessório', () => {
    sessionStorage.clear()
    vi.spyOn(Math, 'random').mockReturnValue(0.99)
    const { container } = renderDuck()
    expect(container.querySelectorAll('[data-accessory]').length).toBeGreaterThan(0)
  })

  it('mantém o visual durante a visita, sem sortear de novo', () => {
    sessionStorage.clear()
    const first = renderDuck()
    const saved = sessionStorage.getItem('duck-outfit')
    first.unmount()

    renderDuck()
    expect(sessionStorage.getItem('duck-outfit')).toBe(saved)
  })

  it('respeita quando a pessoa tira tudo, sem sortear de novo', () => {
    const { container } = renderDuck()
    expect(container.querySelectorAll('[data-accessory]')).toHaveLength(0)
  })

  it('começa sem acessórios', () => {
    const { container } = renderDuck()
    expect(container.querySelectorAll('[data-accessory]')).toHaveLength(0)
  })

  it('veste e tira um acessório ao clicar', () => {
    const { container } = renderDuck()
    const bow = screen.getByRole('button', { name: 'Laço' })

    fireEvent.click(bow)
    expect(bow.getAttribute('aria-pressed')).toBe('true')
    expect(container.querySelector('[data-accessory="bow"]')).not.toBeNull()

    fireEvent.click(bow)
    expect(bow.getAttribute('aria-pressed')).toBe('false')
    expect(container.querySelector('[data-accessory="bow"]')).toBeNull()
  })

  it('só aceita um acessório por categoria', () => {
    const { container } = renderDuck()
    fireEvent.click(screen.getByRole('button', { name: 'Laço' }))
    fireEvent.click(screen.getByRole('button', { name: 'Coroa' }))

    expect(container.querySelector('[data-accessory="bow"]')).toBeNull()
    expect(container.querySelector('[data-accessory="crown"]')).not.toBeNull()
  })

  it('lembra da escolha ao voltar', () => {
    renderDuck()
    fireEvent.click(screen.getByRole('tab', { name: 'Pescoço' }))
    fireEvent.click(screen.getByRole('button', { name: 'Pérolas' }))
    cleanup()

    const { container } = renderDuck()
    expect(container.querySelector('[data-accessory="pearls"]')).not.toBeNull()
  })

  it('ignora valores inválidos guardados', () => {
    sessionStorage.setItem('duck-outfit', '{"head":"capacete"}')
    const { container } = renderDuck()
    expect(container.querySelectorAll('[data-accessory]')).toHaveLength(0)
  })

  it('troca de categoria pelas abas', () => {
    renderDuck()
    expect(screen.queryByRole('button', { name: 'Laço' })).not.toBeNull()
    expect(screen.queryByRole('button', { name: 'Gravata' })).toBeNull()

    fireEvent.click(screen.getByRole('tab', { name: 'Pescoço' }))
    expect(screen.queryByRole('button', { name: 'Gravata' })).not.toBeNull()
    expect(screen.queryByRole('button', { name: 'Laço' })).toBeNull()
  })

  it('limpa tudo', () => {
    const { container } = renderDuck()
    fireEvent.click(screen.getByRole('button', { name: 'Coroa' }))
    fireEvent.click(screen.getByRole('tab', { name: 'Rosto' }))
    fireEvent.click(screen.getByRole('button', { name: 'Batom e blush' }))
    fireEvent.click(screen.getByRole('button', { name: 'Limpar' }))

    expect(container.querySelectorAll('[data-accessory]')).toHaveLength(0)
  })

  it('o patinho fala ao ser clicado', () => {
    renderDuck()
    fireEvent.click(screen.getByRole('button', { name: 'Clique no patinho' }))
    expect(screen.queryByText('Quá!')).not.toBeNull()
  })
})

describe('acessórios', () => {
  it('todos têm nome em português, inglês e espanhol', async () => {
    const { accessories } = await import('@/components/DuckAccessories')
    const en = (await import('@messages/en.json')).default
    const es = (await import('@messages/es.json')).default

    for (const { id } of accessories) {
      for (const messages of [pt, en, es]) {
        expect(messages.about.dress.items).toHaveProperty(id)
      }
    }
  })

  it('não repete identificadores', async () => {
    const { accessories } = await import('@/components/DuckAccessories')
    const ids = accessories.map((item) => item.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
})
