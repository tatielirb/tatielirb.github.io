import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { NextIntlClientProvider } from 'next-intl'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import pt from '@messages/pt.json'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import { Header } from '@/components/layout/Header'
import { Projects } from '@/components/sections/Projects'

vi.mock('@/i18n/navigation', () => ({ usePathname: () => '/', useRouter: () => ({ replace: vi.fn() }) }))
vi.mock('next-themes', () => ({ useTheme: () => ({ resolvedTheme: 'dark', setTheme: vi.fn() }) }))

const show = (ui: React.ReactNode) =>
  render(
    <NextIntlClientProvider locale="pt" messages={pt}>
      {ui}
    </NextIntlClientProvider>,
  )
const button = (name: string | RegExp) => screen.getByRole('button', { name })
const press = (element: HTMLElement) => {
  element.focus()
  fireEvent.click(element)
}

beforeEach(() => {
  Element.prototype.scrollIntoView = vi.fn()
})
afterEach(cleanup)

describe('foco nos projetos', () => {
  it('volta ao card quando o modal fecha', async () => {
    show(<Projects />)
    const card = screen.getAllByRole('button', { name: 'Tatieli Ramos' })[0]
    press(card)

    fireEvent.click(button(pt.projects.modal.close))

    await waitFor(() => expect(document.activeElement).toBe(card))
  })

  it('leva o foco ao primeiro projeto carregado, do começo ao fim da lista', () => {
    show(<Projects />)
    const titles = () => screen.getAllByRole('heading', { level: 3 })
    const focusedTitle = () => document.activeElement?.closest('h3')

    for (let first = 6; first < 46; first += 6) {
      press(button(pt.projects.loadMore))
      expect(focusedTitle()).toBe(titles()[first])
    }

    expect(titles()).toHaveLength(46)
    expect(button(pt.projects.showLess)).toBeTruthy()
  })

  it('vai para o filtro escolhido depois de ver menos', async () => {
    show(<Projects />)
    fireEvent.click(button(/^Vue\.js/))
    press(button(/^Python/))
    press(button(pt.projects.showLess))

    await waitFor(() => expect(document.activeElement).toBe(button(/^Python/)))
  })
})

describe('navegação por Tab nos projetos', () => {
  it('para em todos os cards, com ou sem detalhes', () => {
    show(<Projects />)
    const more = button(pt.projects.loadMore)
    for (let click = 0; click < 10 && more.textContent === pt.projects.loadMore; click++) fireEvent.click(more)

    const stops = screen.getAllByRole('heading', { level: 3 }).map((title) => (title.querySelector('button') ?? title).tabIndex)

    expect(stops).toEqual(Array(46).fill(0))
  })
})

describe('menu no celular', () => {
  it('Esc fecha o menu e devolve o foco ao botão que abre', () => {
    show(<Header />)
    const menu = button(pt.header.openMenu)
    press(menu)
    const link = screen.getByRole('link', { name: pt.header.about })
    link.focus()

    fireEvent.keyDown(link, { key: 'Escape' })

    expect(menu.getAttribute('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(menu)
  })

  it('Esc com o menu fechado não move o foco', () => {
    show(<Header />)
    const link = screen.getByRole('link', { name: pt.header.about })
    link.focus()

    fireEvent.keyDown(link, { key: 'Escape' })

    expect(document.activeElement).toBe(link)
  })
})

describe('idiomas', () => {
  it('o nome de cada idioma começa pela sigla visível', () => {
    show(<LanguageSwitcher />)
    for (const name of ['PT: Português', 'EN: English', 'ES: Español']) {
      expect(screen.getByRole('radio', { name })).toBeTruthy()
    }
  })
})
