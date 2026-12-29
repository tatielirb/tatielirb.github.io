import type { CSSProperties } from 'react'
import type { Season } from '@/lib/season'
import { shapes, splashes } from './particles'

export function Splash({ season }: { season: Season }) {
  return splashes[season].map(({ shape, left, top, size, dx, dy, rot, delay }, i) => (
    <svg
      key={i}
      className="duck-drop"
      data-particle={shape}
      viewBox={shapes[shape].viewBox}
      width={size}
      height={size * shapes[shape].ratio}
      style={
        {
          left,
          top,
          '--dx': `${dx}px`,
          '--dy': `${dy}px`,
          '--rot': `${rot}deg`,
          '--delay': `${delay}s`,
        } as CSSProperties
      }
    >
      <path d={shapes[shape].path} />
      {shapes[shape].core && <circle className="duck-drop-core" {...shapes[shape].core} />}
    </svg>
  ))
}
