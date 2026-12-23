import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { NextIntlClientProvider } from 'next-intl'
import { afterEach, describe, expect, it } from 'vitest'
import pt from '@messages/pt.json'
import { Projects } from '@/components/sections/Projects'

afterEach(cleanup)

describe('Projects', () => {
  it('mostra 6 por vez até os 46', () => {
    render(
      <NextIntlClientProvider locale="pt" messages={pt}>
        <Projects />
      </NextIntlClientProvider>,
    )
    const cards = () => screen.getAllByRole('heading', { level: 3 }).length
    const more = () => screen.queryByRole('button', { name: pt.projects.loadMore })

    expect(cards()).toBe(6)
    fireEvent.click(more()!)
    expect(cards()).toBe(12)

    while (more()) fireEvent.click(more()!)

    expect(cards()).toBe(46)
    expect(screen.getByText(pt.projects.allShown)).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: pt.projects.showLess }))
    expect(cards()).toBe(6)
    expect(more()).not.toBeNull()
  })

  it('filtra por tecnologia e volta aos 6 primeiros', () => {
    render(
      <NextIntlClientProvider locale="pt" messages={pt}>
        <Projects />
      </NextIntlClientProvider>,
    )
    const cards = () => screen.getAllByRole('heading', { level: 3 }).length
    const filter = (name: RegExp) => screen.getByRole('button', { name })

    fireEvent.click(screen.getByRole('button', { name: pt.projects.loadMore }))
    fireEvent.click(filter(/^Vue\.js/))

    expect(filter(/^Vue\.js/).getAttribute('aria-pressed')).toBe('true')
    expect(cards()).toBe(6)

    fireEvent.click(filter(/^Python/))
    expect(cards()).toBe(2)

    fireEvent.click(filter(/^Todos/))
    expect(cards()).toBe(6)
  })

  it('abre os detalhes do projeto num modal e fecha', () => {
    render(
      <NextIntlClientProvider locale="pt" messages={pt}>
        <Projects />
      </NextIntlClientProvider>,
    )

    fireEvent.click(screen.getAllByRole('button', { name: 'Tatieli Ramos' })[0])
    const dialog = screen.getByRole('dialog')

    expect(dialog.textContent).toContain(pt.projects.details['portfolio-2026'].challenge)

    fireEvent.click(screen.getByRole('button', { name: pt.projects.modal.close }))
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('só os projetos com detalhes são clicáveis', () => {
    render(
      <NextIntlClientProvider locale="pt" messages={pt}>
        <Projects />
      </NextIntlClientProvider>,
    )

    expect(screen.queryByRole('button', { name: 'Sharelink' })).toBeNull()
    expect(screen.getAllByText(`${pt.projects.modal.open} →`).length).toBe(5)
  })

  it('o projeto do patinho tem um link para o site', () => {
    render(
      <NextIntlClientProvider locale="pt" messages={pt}>
        <Projects />
      </NextIntlClientProvider>,
    )

    fireEvent.click(screen.getAllByRole('button', { name: 'Rubber Duck Dress-Up' })[0])
    const link = screen.getByRole('link', { name: new RegExp(pt.projects.modal.visit) })

    expect(link.getAttribute('href')).toBe('https://www.tatielirb.com.br/rubber-duck-dress-up')
    expect(link.getAttribute('target')).toBe('_blank')
    expect(link.getAttribute('rel')).toContain('noopener')
  })

  it('projetos sem link não mostram o botão', () => {
    render(
      <NextIntlClientProvider locale="pt" messages={pt}>
        <Projects />
      </NextIntlClientProvider>,
    )

    fireEvent.click(screen.getAllByRole('button', { name: 'Tatieli Ramos' })[0])

    expect(screen.queryByRole('link', { name: new RegExp(pt.projects.modal.visit) })).toBeNull()
  })
})
