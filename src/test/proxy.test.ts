import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

// O Next exige que o matcher seja um texto literal dentro do próprio proxy.ts, então o teste lê o arquivo.
// O matcher é uma expressão regular aplicada ao caminho inteiro.
const source = readFileSync(resolve(process.cwd(), 'src/proxy.ts'), 'utf8')
// No arquivo a barra invertida aparece escapada (\\.); o valor que o Next usa tem só uma.
const matcher = (/matcher:\s*'([^']+)'/.exec(source)?.[1] ?? '').replaceAll('\\\\', '\\')
const handled = (path: string) => new RegExp(`^${matcher}$`).test(path)

describe('middleware de idiomas', () => {
  it('encontra o matcher no proxy.ts', () => {
    expect(matcher).toContain('rubber-duck-dress-up')
  })

  it('cuida das páginas do portfólio', () => {
    expect(handled('/')).toBe(true)
    expect(handled('/pt')).toBe(true)
    expect(handled('/en/projects')).toBe(true)
  })

  it('não mexe no Rubber Duck Dress Up, que é outro projeto', () => {
    expect(handled('/rubber-duck-dress-up')).toBe(false)
    expect(handled('/rubber-duck-dress-up/')).toBe(false)
    expect(handled('/rubber-duck-dress-up/assets/app.js')).toBe(false)
  })

  it('continua ignorando api, _next e arquivos', () => {
    expect(handled('/api/x')).toBe(false)
    expect(handled('/_next/static/a')).toBe(false)
    expect(handled('/favicon.ico')).toBe(false)
  })

  it('não confunde caminhos parecidos com o do projeto', () => {
    expect(handled('/rubber-duck-dress-upx')).toBe(true)
  })
})
