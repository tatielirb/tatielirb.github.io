import type { Season } from '@/lib/season'

export type Shape = 'drop' | 'blade' | 'snow' | 'leaf' | 'flower'

const petals = (cx: number, cy: number, ring: number, radius: number) =>
  Array.from({ length: 5 }, (_, index) => {
    const angle = (index * 2 * Math.PI) / 5 - Math.PI / 2
    const x = (cx + ring * Math.cos(angle) - radius).toFixed(2)
    const y = (cy + ring * Math.sin(angle)).toFixed(2)
    return `M${x} ${y}a${radius} ${radius} 0 1 0 ${radius * 2} 0a${radius} ${radius} 0 1 0 ${-radius * 2} 0`
  }).join('')

const bar = (angle: number, to: number, half: number) => {
  const turn = (angle * Math.PI) / 180
  const point = (along: number, across: number) =>
    `${(5 + along * Math.cos(turn) - across * Math.sin(turn)).toFixed(2)} ${(5 + along * Math.sin(turn) + across * Math.cos(turn)).toFixed(2)}`
  return `M${point(0, -half)}L${point(to, -half)}L${point(to, half)}L${point(0, half)}Z`
}

const flake = () =>
  [0, 60, 120, 180, 240, 300]
    .map((angle) => {
      const branch = (side: number) => {
        const turn = ((angle + side * 50) * Math.PI) / 180
        const x = 5 + 2.9 * Math.cos((angle * Math.PI) / 180)
        const y = 5 + 2.9 * Math.sin((angle * Math.PI) / 180)
        const tipX = (x + 1.7 * Math.cos(turn)).toFixed(2)
        const tipY = (y + 1.7 * Math.sin(turn)).toFixed(2)
        return `M${x.toFixed(2)} ${y.toFixed(2)}L${tipX} ${tipY}L${(x + 0.5).toFixed(2)} ${(y + 0.5).toFixed(2)}Z`
      }
      return bar(angle, 4.8, 0.5) + branch(1) + branch(-1)
    })
    .join('')

const mapleHalf = [
  [1.1, -3.1],
  [1.9, -3.7],
  [1.7, -1.7],
  [3.5, -2.7],
  [3, -0.8],
  [4.9, -0.1],
  [3.4, 1.1],
  [3.9, 2.4],
  [1.3, 1.8],
  [0.9, 3.2],
  [0.35, 3],
  [0.35, 5],
]

const maple = () => {
  const right = mapleHalf.map(([x, y]) => `L${(5 + x).toFixed(2)} ${(5 + y).toFixed(2)}`)
  const left = [...mapleHalf].reverse().map(([x, y]) => `L${(5 - x).toFixed(2)} ${(5 + y).toFixed(2)}`)
  return `M5 0${right.join('')}${left.join('')}Z`
}

export const shapes: Record<
  Shape,
  {
    viewBox: string
    ratio: number
    path: string
    tip: number
    core?: { cx: number; cy: number; r: number }
  }
> = {
  drop: {
    viewBox: '0 0 10 14',
    ratio: 1.4,
    path: 'M6.2 0C6.6 3.2 10 5.4 10 9A5 5 0 1 1 0 9C0 6 4.6 5.2 6.2 0Z',
    tip: 180,
  },
  blade: {
    viewBox: '0 0 16 8',
    ratio: 0.5,
    path: 'M1.5 8C-0.5 4 4 0.4 16 0C13.4 5.2 8.4 8.4 1.5 8Z',
    tip: 90,
  },
  snow: {
    viewBox: '0 0 10 10',
    ratio: 1,
    path: flake(),
    tip: 0,
  },
  leaf: { viewBox: '0 0 10 10', ratio: 1, path: maple(), tip: 0 },
  flower: {
    viewBox: '0 0 10 10',
    ratio: 1,
    path: petals(5, 5, 2.6, 1.9),
    tip: 0,
    core: { cx: 5, cy: 5, r: 1.2 },
  },
}

const bursts = [
  { x: 3, y: 49, side: -1, delay: 0 },
  { x: 53, y: 45, side: 1, delay: 0.5 },
]

type Fan = readonly {
  shape: Shape
  angle: number
  reach: number
  size: number
  wait: number
}[]

const fans: Record<Season, Fan> = {
  summer: [
    { shape: 'drop', angle: 48, reach: 18, size: 8, wait: 0 },
    { shape: 'blade', angle: 24, reach: 25, size: 13, wait: 0.07 },
    { shape: 'drop', angle: 2, reach: 19, size: 5, wait: 0.14 },
  ],
  winter: [
    { shape: 'snow', angle: 48, reach: 18, size: 7, wait: 0 },
    { shape: 'snow', angle: 24, reach: 25, size: 10, wait: 0.07 },
    { shape: 'snow', angle: 2, reach: 19, size: 5, wait: 0.14 },
  ],
  autumn: [
    { shape: 'leaf', angle: 48, reach: 18, size: 11, wait: 0 },
    { shape: 'leaf', angle: 24, reach: 25, size: 14, wait: 0.07 },
    { shape: 'leaf', angle: 2, reach: 19, size: 10, wait: 0.14 },
  ],
  spring: [
    { shape: 'flower', angle: 48, reach: 18, size: 10, wait: 0 },
    { shape: 'flower', angle: 24, reach: 25, size: 12, wait: 0.07 },
    { shape: 'flower', angle: 2, reach: 19, size: 7.5, wait: 0.14 },
  ],
}

const splashesFor = (fan: Fan) =>
  bursts.flatMap(({ x, y, side, delay }) =>
    fan.map(({ shape, angle, reach, size, wait }) => {
      const a = (side * angle * Math.PI) / 180
      const { ratio, tip } = shapes[shape]
      return {
        shape,
        left: x - size / 2,
        top: y - (size * ratio) / 2,
        size,
        dx: Math.round(Math.sin(a) * reach),
        dy: -Math.round(Math.cos(a) * reach),
        rot: side * angle + tip,
        delay: delay + wait,
      }
    }),
  )

export const splashes: Record<Season, ReturnType<typeof splashesFor>> = {
  summer: splashesFor(fans.summer),
  winter: splashesFor(fans.winter),
  autumn: splashesFor(fans.autumn),
  spring: splashesFor(fans.spring),
}
