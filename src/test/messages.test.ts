import { describe, expect, it } from 'vitest'
import en from '@messages/en.json'
import es from '@messages/es.json'
import pt from '@messages/pt.json'

function entries(value: object, prefix = ''): [string, unknown][] {
  return Object.entries(value).flatMap(([key, child]) =>
    typeof child === 'object' && child !== null
      ? entries(child, `${prefix}${key}.`)
      : [[`${prefix}${key}`, child]],
  )
}

const keys = (value: object) => entries(value).map(([key]) => key).sort()

describe.each([
  ['en', en],
  ['es', es],
])('mensagens %s', (_locale, messages) => {
  it('tem as mesmas chaves do português', () => {
    expect(keys(messages)).toEqual(keys(pt))
  })

  it('não tem textos vazios', () => {
    expect(entries(messages).filter(([, text]) => !text)).toEqual([])
  })
})
