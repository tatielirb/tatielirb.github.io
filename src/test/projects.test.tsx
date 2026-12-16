import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { NextIntlClientProvider } from 'next-intl'
import { afterEach, describe, expect, it } from 'vitest'
import pt from '@messages/pt.json'
import { Projects } from '@/components/sections/Projects'

afterEach(cleanup)

describe('Projects', () => {
  it('mostra 6 por vez até os 45', () => {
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

    expect(cards()).toBe(45)
    expect(screen.getByText(pt.projects.allShown)).toBeTruthy()
  })
})
