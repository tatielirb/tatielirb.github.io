import { existsSync } from 'node:fs'
import { createTranslator } from 'next-intl'
import { describe, expect, it } from 'vitest'
import en from '@messages/en.json'
import es from '@messages/es.json'
import pt from '@messages/pt.json'
import { projects } from '@/content/projects'
import { services } from '@/content/services'
import { differentials, languages, softSkills } from '@/content/skills'

const sorted = (list: string[]) => [...list].sort()

describe('conteúdo', () => {
  it('tem os 45 projetos, sem id repetido', () => {
    expect(projects).toHaveLength(46)
    expect(new Set(projects.map((p) => p.id)).size).toBe(46)
  })

  it('tem a imagem de todos os projetos', () => {
    expect(projects.filter((p) => !existsSync(`public${p.image}`))).toEqual([])
  })

  it.each([
    ['projetos', projects.map((p) => p.id), pt.projects.items],
    ['serviços', services.map((s) => s.id), pt.services.items],
    ['soft skills', softSkills, pt.skills.soft],
    ['diferenciais', differentials, pt.skills.differentials],
    ['idiomas', languages, pt.skills.languages],
  ])('%s e textos se correspondem', (_name, ids, texts) => {
    expect(sorted(ids)).toEqual(sorted(Object.keys(texts)))
  })
})

describe.each([
  ['pt', pt],
  ['en', en],
  ['es', es],
] as const)('textos com variáveis em %s', (locale, messages) => {
  const t = createTranslator({
    locale,
    messages,
    onError: (error) => {
      throw error
    },
  })

  it('formatam sem erro', () => {
    expect(t('projects.counter', { shown: 6, total: 44 })).toMatch(/6.*44/)
    expect(t('projects.imageAlt', { name: 'Atlas' })).toContain('Atlas')
    expect(t('footer.text', { year: '2026' })).toContain('2026')
    expect(
      t.markup('hero.title', { blue: (text) => text, purple: (text) => text }),
    ).toContain('Full Stack')
  })
})
