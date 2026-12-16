import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const css = readFileSync('src/app/globals.css', 'utf8')

function tokens(selector: string) {
  const block = css.match(new RegExp(`^${selector} \\{([^}]*)\\}`, 'm'))![1]
  return Object.fromEntries(
    [...block.matchAll(/--([\w-]+): (#[0-9a-f]{6});/g)].map((m) => [m[1], m[2]]),
  )
}

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a: string, b: string) {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (high + 0.05) / (low + 0.05)
}

describe.each([
  ['escuro', ':root'],
  ['claro', '\\.light'],
])('contraste no tema %s', (_name, selector) => {
  const t = tokens(selector)

  it.each(['foreground', 'muted-foreground', 'primary', 'highlight'])(
    '%s é legível em todos os fundos',
    (text) => {
      for (const surface of ['background', 'card', 'alt']) {
        expect(contrast(t[text], t[surface])).toBeGreaterThanOrEqual(4.5)
      }
    },
  )

  it('texto sobre os destaques é legível', () => {
    expect(contrast(t['primary-foreground'], t.primary)).toBeGreaterThanOrEqual(4.5)
    expect(contrast(t['primary-foreground'], t.highlight)).toBeGreaterThanOrEqual(4.5)
  })

  it('borda de controle é visível', () => {
    expect(contrast(t.input, t.background)).toBeGreaterThanOrEqual(3)
    expect(contrast(t.input, t.card)).toBeGreaterThanOrEqual(3)
  })
})
