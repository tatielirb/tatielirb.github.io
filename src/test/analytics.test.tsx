import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { NextIntlClientProvider } from 'next-intl'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import pt from '@messages/pt.json'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import { Contact } from '@/components/sections/Contact'
import { Hero } from '@/components/sections/Hero'
import { Projects } from '@/components/sections/Projects'
import { ThemeToggle } from '@/components/ThemeToggle'
import { track } from '@/lib/analytics'

const router = vi.hoisted(() => ({ replace: vi.fn() }))
vi.mock('@/i18n/navigation', () => ({ usePathname: () => '/', useRouter: () => router }))
vi.mock('next-themes', () => ({ useTheme: () => ({ resolvedTheme: 'dark', setTheme: vi.fn() }) }))

const umami = { track: vi.fn() }
const show = (ui: React.ReactNode) =>
  render(
    <NextIntlClientProvider locale="pt" messages={pt}>
      {ui}
    </NextIntlClientProvider>,
  )

beforeEach(() => {
  window.umami = umami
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
  delete window.umami
  umami.track.mockClear()
  vi.unstubAllGlobals()
})

describe('analytics', () => {
  it('não quebra quando o script não carregou', () => {
    delete window.umami
    expect(() => track('theme_changed', { theme: 'light' })).not.toThrow()
  })

  it('registra o projeto aberto e a visita ao site dele', () => {
    show(<Projects />)

    fireEvent.click(screen.getAllByRole('button', { name: 'Rubber Duck Dress-Up' })[0])
    expect(umami.track).toHaveBeenLastCalledWith('project_opened', { project: 'rubber-duck-dress-up' })

    fireEvent.click(screen.getByRole('link', { name: new RegExp(pt.projects.modal.visit) }))
    expect(umami.track).toHaveBeenLastCalledWith('project_visited', { project: 'rubber-duck-dress-up' })
  })

  it('registra a troca de idioma', () => {
    show(<LanguageSwitcher />)

    fireEvent.click(screen.getByRole('radio', { name: 'EN: English' }))

    expect(umami.track).toHaveBeenCalledWith('language_changed', { language: 'en' })
  })

  it('registra a troca de tema', () => {
    show(<ThemeToggle />)

    fireEvent.click(screen.getByRole('button', { name: pt.common.activateLight }))

    expect(umami.track).toHaveBeenCalledWith('theme_changed', { theme: 'light' })
  })

  it('marca os links de contato com a rede', () => {
    show(<Contact />)

    const link = screen.getByRole('link', { name: /^LinkedIn/ })

    expect(link.getAttribute('data-umami-event')).toBe('contact_clicked')
    expect(link.getAttribute('data-umami-event-network')).toBe('LinkedIn')
  })

  it('marca os botões do topo', () => {
    show(<Hero />)

    const projects = screen.getByRole('link', { name: pt.hero.viewProjects })
    const contact = screen.getByRole('link', { name: pt.hero.talk })

    expect(projects.getAttribute('data-umami-event')).toBe('cta_clicked')
    expect(projects.getAttribute('data-umami-event-cta')).toBe('projects')
    expect(contact.getAttribute('data-umami-event-cta')).toBe('contact')
  })
})
