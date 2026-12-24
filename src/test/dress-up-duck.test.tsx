import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { NextIntlClientProvider } from 'next-intl'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import en from '@messages/en.json'
import pt from '@messages/pt.json'
import { About } from '@/components/sections/About'

const renderAbout = (locale: 'pt' | 'en' = 'pt') =>
  render(
    <NextIntlClientProvider locale={locale} messages={locale === 'pt' ? pt : en}>
      <About />
    </NextIntlClientProvider>,
  )

beforeEach(() => sessionStorage.setItem('duck-outfit', '{}'))
afterEach(() => {
  cleanup()
  sessionStorage.clear()
  localStorage.clear()
})

// A lógica do patinho é testada no pacote @tatielirb/rubber-duck-dressup.
// Aqui só conferimos a integração: o componente aparece no Sobre e segue o idioma do site.
describe('patinho vestível (pacote do npm)', () => {
  it('aparece na seção Sobre, com abas e seletor de cores', () => {
    renderAbout()
    expect(screen.getByRole('tablist', { name: 'Vista o patinho' })).toBeTruthy()
    expect(screen.getByRole('radio', { name: 'Rosa' })).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Salvar imagem' })).toBeTruthy()
  })

  it('segue o idioma do site', () => {
    renderAbout('en')
    expect(screen.getByRole('tablist', { name: 'Dress up the duck' })).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Save image' })).toBeTruthy()
  })

  it('veste um acessório e lembra o visual na visita', () => {
    renderAbout()
    fireEvent.click(screen.getByRole('button', { name: 'Limpar' }))
    expect(sessionStorage.getItem('duck-outfit')).toBe('{}')
    fireEvent.click(screen.getByRole('button', { name: 'Surpreenda-me' }))
    expect(sessionStorage.getItem('duck-outfit')).not.toBe('{}')
  })
})
