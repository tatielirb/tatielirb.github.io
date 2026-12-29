import { afterEach, describe, expect, it } from 'vitest'
import { currentSeason, hemisphereOf, seasonOf, type Season } from '@/lib/season'

const date = (month: number, day = 15) => new Date(2026, month - 1, day, 12)

describe('seasonOf', () => {
  it.each<[number, Season]>([
    [12, 'winter'],
    [1, 'winter'],
    [2, 'winter'],
    [3, 'spring'],
    [5, 'spring'],
    [6, 'summer'],
    [8, 'summer'],
    [9, 'autumn'],
    [11, 'autumn'],
  ])('hemisfério norte, mês %i: %s', (month, season) => {
    expect(seasonOf(date(month), 'north')).toBe(season)
  })

  it.each<[number, Season]>([
    [12, 'summer'],
    [1, 'summer'],
    [2, 'summer'],
    [3, 'autumn'],
    [5, 'autumn'],
    [6, 'winter'],
    [8, 'winter'],
    [9, 'spring'],
    [11, 'spring'],
  ])('hemisfério sul, mês %i: %s', (month, season) => {
    expect(seasonOf(date(month), 'south')).toBe(season)
  })
})

describe('hemisphereOf', () => {
  it.each([
    'America/Sao_Paulo',
    'America/Manaus',
    'America/Argentina/Buenos_Aires',
    'America/Santiago',
    'Australia/Sydney',
    'Pacific/Auckland',
    'Africa/Johannesburg',
  ])('%s fica no hemisfério sul', (zone) => {
    expect(hemisphereOf(zone)).toBe('south')
  })

  it.each(['Europe/Lisbon', 'America/New_York', 'Asia/Tokyo', 'America/Mexico_City', 'UTC', '', undefined])(
    '%s fica no hemisfério norte',
    (zone) => {
      expect(hemisphereOf(zone)).toBe('north')
    },
  )
})

describe('currentSeason', () => {
  const originalZone = process.env.TZ

  afterEach(() => {
    if (originalZone === undefined) delete process.env.TZ
    else process.env.TZ = originalZone
  })

  const inZone = (timeZone: string) => {
    process.env.TZ = timeZone
  }

  it('usa o fuso do navegador para escolher a estação', () => {
    inZone('America/Sao_Paulo')
    expect(currentSeason(date(7))).toBe('winter')
    inZone('Europe/Lisbon')
    expect(currentSeason(date(7))).toBe('summer')
  })
})
