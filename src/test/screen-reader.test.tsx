import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { NextIntlClientProvider } from 'next-intl'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import pt from '@messages/pt.json'
import Home from '@/app/[locale]/page'
import { Contact } from '@/components/sections/Contact'
import { Projects } from '@/components/sections/Projects'
import { Skills } from '@/components/sections/Skills'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Eyebrow } from '@/components/ui/section-header'

const theme = vi.hoisted(() => ({ current: 'dark' }))
vi.mock('next-themes', () => ({ useTheme: () => ({ resolvedTheme: theme.current, setTheme: vi.fn() }) }))
vi.mock('next-intl/server', () => ({ getTranslations: async () => (key: string) => key, setRequestLocale: () => {} }))
vi.mock('@/components/BackToTop', () => ({ BackToTop: () => <a href="#top">voltar ao topo</a> }))
vi.mock('@/components/WalkingDuck', () => ({ WalkingDuck: () => null }))
vi.mock('@/components/layout/Header', () => ({ Header: () => null }))
vi.mock('@/components/layout/Footer', () => ({ Footer: () => null }))
vi.mock('@/components/sections/About', () => ({ About: () => null }))
vi.mock('@/components/sections/Hero', () => ({ Hero: () => null }))
vi.mock('@/components/sections/Services', () => ({ Services: () => null }))

const show = (ui: React.ReactNode) =>
  render(
    <NextIntlClientProvider locale="pt" messages={pt}>
      {ui}
    </NextIntlClientProvider>,
  )
const heardText = (element: Element) => {
  const copy = element.cloneNode(true) as Element
  copy.querySelectorAll('[aria-hidden="true"]').forEach((hidden) => hidden.remove())
  return copy.textContent?.trim()
}

beforeEach(() => {
  theme.current = 'dark'
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      observe() {}
      disconnect() {}
    },
  )
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe('leitor de tela', () => {
  it.each([
    ['dark', 'Ativar modo claro'],
    ['light', 'Ativar modo escuro'],
  ])('no tema %s o botão diz "%s"', (current, name) => {
    theme.current = current
    show(<ThemeToggle />)
    expect(screen.getByRole('button', { name })).toBeTruthy()
  })

  it('os links sociais avisam que abrem em nova aba', () => {
    show(<Contact />)
    for (const network of ['LinkedIn', 'Behance', 'GitHub', 'Medium']) {
      expect(screen.getByRole('link', { name: `${network} (abre em nova aba)` })).toBeTruthy()
    }
  })

  it('o link do projeto avisa que abre em nova aba', () => {
    show(<Projects />)
    fireEvent.click(screen.getAllByRole('button', { name: 'Rubber Duck Dress-Up' })[0])
    expect(screen.getByRole('link', { name: /abre em nova aba/ })).toBeTruthy()
  })

  it('não lê as barras dos rótulos de seção', () => {
    const { container } = render(<Eyebrow>{'// 03 skills'}</Eyebrow>)
    expect(heardText(container.firstElementChild!)).toBe('03 skills')
    expect(container.textContent).toBe('// 03 skills')
  })

  it('não lê as barras dos grupos de habilidades', () => {
    show(<Skills />)
    const heading = screen.getByRole('heading', { name: pt.skills.groups.hard })
    expect(heardText(heading.previousElementSibling!)).toBe('hard')
  })

  it('o card do projeto é descrito pelo texto dele, com ou sem detalhes', () => {
    show(<Projects />)
    const described = (element: Element) =>
      document.getElementById(element.getAttribute('aria-describedby') ?? '')?.textContent

    expect(described(screen.getByRole('button', { name: 'CRM Omie' }))).toBe(pt.projects.items['crm-omie'])
    const sharelink = screen.getByRole('heading', { name: 'Sharelink' })
    expect(described(sharelink)).toBeTruthy()
  })

  it('o voltar ao topo fica dentro do conteúdo principal', async () => {
    show(await Home({ params: Promise.resolve({ locale: 'pt' }), searchParams: Promise.resolve({}) }))
    expect(screen.getByRole('main').contains(screen.getByRole('link', { name: 'voltar ao topo' }))).toBe(true)
  })
})
