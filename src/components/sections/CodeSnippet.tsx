import type { CSSProperties } from 'react'

type Token = [text: string, className?: string]

const key = (text: string): Token => [text, 'text-highlight']
const str = (text: string): Token => [`"${text}"`, 'text-primary']
const list = (items: string[]): Token[] =>
  items.flatMap((item, i): Token[] => [...(i ? [[', '] as Token] : []), str(item)])

const position = (index: number) => ({ '--i': index }) as CSSProperties

/**
 * Trecho de código do hero, escrito letra por letra. O texto já vem inteiro no
 * HTML e só a visibilidade é animada em CSS, então nada muda de lugar.
 */
export function CodeSnippet({ comment }: { comment: string }) {
  const lines: Token[][] = [
    [key('const'), [' tati = {']],
    [['role: '], str('Full Stack'), [',']],
    [['front: ['], ...list(['React', 'Next.js', 'Vue.js', 'Nuxt', 'TypeScript']), ['],']],
    [['back: ['], ...list(['Python', 'API REST']), ['],']],
    [['ux: '], key('true'), [',']],
    [['debugging: '], [comment, 'text-muted-foreground']],
    [['};']],
  ]
  let typed = 0
  let cursorAt = 0

  const content = lines.map((tokens, line) => {
    const characters = tokens.map(([text, className], token) => (
      <span key={token} className={className}>
        {Array.from(text).map((character) => (
          <span key={typed} className="typed" style={position(typed++)}>
            {character}
          </span>
        ))}
      </span>
    ))
    const isComment = line === lines.length - 2
    if (isComment) cursorAt = typed

    return (
      <div key={line} className={line > 0 && line < lines.length - 1 ? 'pl-6' : undefined}>
        {characters}
        {isComment && <span className="cursor-blink text-primary" style={position(cursorAt)}>▍</span>}
      </div>
    )
  })

  return <>{content}</>
}
