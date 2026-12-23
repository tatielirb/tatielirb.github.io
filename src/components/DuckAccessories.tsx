import type { ReactNode } from 'react'

export type Slot = 'head' | 'face' | 'neck' | 'extra'
type Accessory = { id: string; slot: Slot; art: ReactNode; behind?: boolean }

const flowerColors = ['#ff8fb8', '#ffffff', '#c9b6ff', '#ff8fb8', '#ffffff']
const flowerSpots = [
  [11.1, 13],
  [17, 7.1],
  [25, 5],
  [33, 7.1],
  [38.9, 13],
]

function Flower({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g>
      {[0, 72, 144, 216, 288].map((angle) => (
        <circle
          key={angle}
          cx={x + 2.2 * Math.cos((angle * Math.PI) / 180)}
          cy={y + 2.2 * Math.sin((angle * Math.PI) / 180)}
          r="1.7"
          fill={color}
          stroke="#c2255c"
          strokeWidth="0.5"
        />
      ))}
      <circle cx={x} cy={y} r="1.3" fill="#ff8a00" />
    </g>
  )
}

const pearls = Array.from({ length: 7 }, (_, index) => {
  const t = 0.1 + (index * 0.8) / 6
  const mix = (a: number, b: number, c: number) => (1 - t) ** 2 * a + 2 * t * (1 - t) * b + t ** 2 * c
  return [mix(14, 26, 38), mix(34, 47, 34)] as const
})

const bubbleSpots = [
  [50, 12, 5],
  [57, 26, 3.4],
  [47, 27, 2.4],
  [54, 2, 2.6],
  [4, 8, 3],
  [60, 14, 2],
] as const

const dark = { fill: '#2b2548', stroke: '#8a83b5', strokeWidth: 1, strokeLinejoin: 'round' } as const
const catEye = 'M15 18Q16 11.5 22 12Q29 12.5 32 9.5Q32.5 18 28 20.5Q22 23 15 18Z'
const shade = 'M14 14Q22 12.2 30 14Q31 22.5 22 22.5Q13 22.5 14 14Z'
const lensScale = 0.8
const nearEye = [27, 17] as const
const farEye = [14.5, 16.7] as const
const lens = (center: readonly [number, number], eye: readonly [number, number], flip = false, size = lensScale) => {
  const k = flip ? -size : size
  return `translate(${eye[0] - k * center[0]} ${eye[1] - size * center[1]}) scale(${k} ${size})`
}
const stroke = (width: number) => width / lensScale

const rad = (deg: number) => (deg * Math.PI) / 180
const polar = (r: number, deg: number) => [25 + r * Math.cos(rad(deg)), 21 + r * Math.sin(rad(deg))] as const
const rainbow = [
  ['#ff4d4d', '#c92a2a'],
  ['#ff922b', '#d9480f'],
  ['#ffd43b', '#e8a500'],
  ['#51cf66', '#2b8a3e'],
  ['#4dabf7', '#1c6ed5'],
  ['#9775fa', '#6741d9'],
  ['#f783ac', '#c2255c'],
] as const
const mohawkSpikes = Array.from({ length: 11 }, (_, index) => {
  const angle = -145 + index * 11.5
  const length = 7 + 7 * Math.sin((Math.PI * index) / 10)
  const points = [polar(14.6, angle - 5.5), polar(15 + length, angle + 8), polar(14.6, angle + 5.5)]
  return `M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`
})

const fanPivot = [13, 58.6] as const
const fanPoint = (radius: number, deg: number) =>
  `${(fanPivot[0] + radius * Math.cos(rad(deg))).toFixed(1)} ${(fanPivot[1] + radius * Math.sin(rad(deg))).toFixed(1)}`
const fanBlades = Array.from({ length: 7 }, (_, index) => {
  const from = -160 + index * 20
  return `M${fanPivot[0]} ${fanPivot[1]}L${fanPoint(19, from)}A19 19 0 0 1 ${fanPoint(19, from + 20)}Z`
})

const bezier = (
  t: number,
  a: readonly [number, number],
  b: readonly [number, number],
  c: readonly [number, number],
) => {
  const u = 1 - t
  const x = u * u * a[0] + 2 * u * t * b[0] + t * t * c[0]
  const y = u * u * a[1] + 2 * u * t * b[1] + t * t * c[1]
  const dx = 2 * u * (b[0] - a[0]) + 2 * t * (c[0] - b[0])
  const dy = 2 * u * (b[1] - a[1]) + 2 * t * (c[1] - b[1])
  return { x, y, angle: (Math.atan2(dy, dx) * 180) / Math.PI }
}
const chainCurve = [
  [12, 35],
  [25, 50],
  [39, 34],
] as const
const chainLinks = Array.from({ length: 10 }, (_, index) => bezier(0.05 + (index * 0.9) / 9, ...chainCurve))
const collarCurve = [
  [11, 37],
  [25, 49],
  [40, 36],
] as const
const collarSpikes = Array.from({ length: 9 }, (_, index) => bezier(0.1 + (index * 0.8) / 8, ...collarCurve))

export const accessories: Accessory[] = [
  {
    id: 'umbrella',
    slot: 'extra',
    behind: true,
    art: (
      <g transform="translate(0 -8) rotate(-12 25 6)" strokeLinejoin="round" strokeLinecap="round">
        <path d="M25 -13V22" stroke="#868e96" strokeWidth="2.4" />
        <rect x="23.6" y="-18" width="2.8" height="5.5" rx="0.8" fill="#adb5bd" stroke="#6c757d" strokeWidth="0.8" />
        <path
          d="M2 6Q25 14 48 6Q42.3 3 36.5 6Q30.7 3 25 6Q19.3 3 13.5 6Q7.7 3 2 6Z"
          fill="#a61e1e"
          stroke="#7d1515"
          strokeWidth="1"
        />
        <path d="M13.5 6Q15 9.6 19 11M25 6V11.6M36.5 6Q35 9.6 31 11" fill="none" stroke="#7d1515" strokeWidth="0.8" />
        <path
          d="M2 6Q4 -12 25 -13Q46 -12 48 6Q42.3 3 36.5 6Q30.7 3 25 6Q19.3 3 13.5 6Q7.7 3 2 6Z"
          fill="#ff4d4d"
          stroke="#c92a2a"
          strokeWidth="1.2"
        />
        <path d="M25 -13Q17 -4 13.5 6M25 -13V6M25 -13Q33 -4 36.5 6" fill="none" stroke="#c92a2a" strokeWidth="0.9" />
        <path d="M25 -13Q11 -11 6 -1" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.3" />
      </g>
    ),
  },
  {
    id: 'bow',
    slot: 'head',
    art: (
      <g transform="rotate(10 33 9)">
        <path d="M33 9L22 2L22 16Z" fill="#ff4d8d" stroke="#c2255c" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M33 9L44 2L44 16Z" fill="#ff4d8d" stroke="#c2255c" strokeWidth="1.2" strokeLinejoin="round" />
        <circle cx="26" cy="9" r="1" fill="#fff" />
        <circle cx="40" cy="9" r="1" fill="#fff" />
        <circle cx="33" cy="9" r="3" fill="#ff80ab" stroke="#c2255c" strokeWidth="1.2" />
      </g>
    ),
  },
  {
    id: 'crown',
    slot: 'head',
    art: (
      <g transform="rotate(-8 25 8)">
        <path
          d="M15 9L15 -1L20.5 4L25 -3L29.5 4L35 -1L35 9Z"
          fill="#ffc400"
          stroke="#b07900"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <circle cx="25" cy="5" r="1.6" fill="#e03131" />
        <circle cx="19" cy="6.5" r="1.1" fill="#4dabf7" />
        <circle cx="31" cy="6.5" r="1.1" fill="#4dabf7" />
      </g>
    ),
  },
  {
    id: 'flowers',
    slot: 'head',
    art: (
      <g>
        {flowerSpots.map(([x, y], index) => (
          <Flower key={index} x={x} y={y} color={flowerColors[index]} />
        ))}
      </g>
    ),
  },
  {
    id: 'tophat',
    slot: 'head',
    art: (
      <g transform="rotate(-6 25 7)">
        <path d="M16.5 7L17.5 -10H32.5L33.5 7Z" {...dark} />
        <path d="M17 -1.5H33V3H17Z" fill="#e03131" />
        <ellipse cx="25" cy="7" rx="14" ry="3" {...dark} />
      </g>
    ),
  },
  {
    id: 'cap',
    slot: 'head',
    art: (
      <g>
        <path
          d="M10.5 13Q11 -2 25 -2Q39 -2 39.5 13Q25 9 10.5 13Z"
          fill="#2f6fd6"
          stroke="#1b4a9e"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M25 -2Q20 5 21 11M25 -2Q30 5 29 11" fill="none" stroke="#1b4a9e" strokeWidth="0.9" />
        <circle cx="25" cy="-2" r="1.6" fill="#1b4a9e" />
        <path
          d="M11 12.5Q3 10.5 -1 14Q4 17.5 11 15Z"
          fill="#1b4a9e"
          stroke="#12306b"
          strokeWidth="1"
          strokeLinejoin="round"
        />
      </g>
    ),
  },
  {
    id: 'grad',
    slot: 'head',
    art: (
      <g transform="rotate(-6 25 8)">
        <path d="M15 6V11Q25 15 35 11V6Z" {...dark} />
        <path d="M25 -5L44 2L25 9L6 2Z" {...dark} />
        <path d="M25 2L40 4.5V12" fill="none" stroke="#ffc400" strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="40" cy="13" r="1.8" fill="#ffc400" />
        <circle cx="25" cy="2" r="1.2" fill="#ffc400" />
      </g>
    ),
  },
  {
    id: 'wizard',
    slot: 'head',
    art: (
      <g transform="rotate(-6 25 8)">
        <path
          d="M13 9Q22 -4 25 -14Q29 -20 34 -18Q28 -10 37 9Q25 12 13 9Z"
          fill="#5b3fd0"
          stroke="#3b1d82"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <ellipse cx="25" cy="9" rx="17" ry="3.6" fill="#4a30b0" stroke="#3b1d82" strokeWidth="1.2" />
        <path d="M24 -2l1 2.2 2.3.3-1.7 1.6.5 2.3-2.1-1.2-2.1 1.2.5-2.3-1.7-1.6 2.3-.3Z" fill="#ffd60a" />
        <circle cx="31" cy="3" r="1" fill="#ffd60a" />
        <circle cx="20" cy="6" r="0.9" fill="#ffd60a" />
      </g>
    ),
  },
  {
    id: 'propeller',
    slot: 'head',
    art: (
      <g>
        <path
          d="M11.5 13Q13 -1 25 -1Q37 -1 38.5 13Q25 10 11.5 13Z"
          fill="#e03131"
          stroke="#a61e1e"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M25 -1V13M18 1Q16 7 17 11.5M32 1Q34 7 33 11.5" fill="none" stroke="#ffd60a" strokeWidth="1.4" />
        <path d="M25 -1V-6" stroke="#6b4200" strokeWidth="1.4" strokeLinecap="round" />
        <ellipse
          cx="25"
          cy="-6.5"
          rx="9"
          ry="1.8"
          fill="#4dabf7"
          stroke="#1b4a9e"
          strokeWidth="0.9"
          transform="rotate(-8 25 -6.5)"
        />
        <circle cx="25" cy="-6.5" r="1.4" fill="#ffd60a" stroke="#6b4200" strokeWidth="0.8" />
      </g>
    ),
  },
  {
    id: 'cateye',
    slot: 'face',
    art: (
      <g fill="#fff" fillOpacity="0.08" stroke="#c2255c" strokeLinejoin="round">
        <path d={catEye} transform={lens([23.5, 16.2], nearEye)} strokeWidth={stroke(1.8)} />
        <path d={catEye} transform={lens([23.5, 16.2], farEye, true)} strokeWidth={stroke(1.8)} />
        <path d="M34 11L44 13.5" fill="none" strokeWidth="1.8" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'round',
    slot: 'face',
    art: (
      <g fill="#fff" fillOpacity="0.08" stroke="#1b1530" strokeWidth="1.7" strokeLinecap="round">
        <circle cx="27" cy="17" r="5.4" />
        <circle cx="14.5" cy="16.7" r="5.4" />
        <path d="M19.7 16.3Q21.2 15.4 21.8 16.3" fill="none" />
        <path d="M32.2 15.5L44 13.5" fill="none" />
      </g>
    ),
  },
  {
    id: 'sunglasses',
    slot: 'face',
    art: (
      <g fill="#1b1530" stroke="#000" strokeLinejoin="round">
        <path d={shade} transform={lens([22, 18], nearEye, false, 0.66)} strokeWidth={1.2 / 0.66} />
        <path d={shade} transform={lens([22, 18], farEye, false, 0.66)} strokeWidth={1.2 / 0.66} />
        <path d="M19.8 15.4Q21.2 14.4 22.4 15.4" fill="none" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M31.8 14.6L44 13" fill="none" strokeWidth="1.8" strokeLinecap="round" />
        <path
          d="M23.5 15.6L27 15M23.5 17.6L25.5 17.1M11 15.6L14 15.1"
          stroke="#fff"
          strokeOpacity="0.75"
          fill="none"
          strokeLinecap="round"
        />
      </g>
    ),
  },
  {
    id: 'nerd',
    slot: 'face',
    art: (
      <g>
        <g fill="#fff" fillOpacity="0.12" stroke="#1b1530">
          <rect
            x="15.5"
            y="10.5"
            width="14"
            height="11"
            rx="3"
            transform={lens([22.5, 16], nearEye)}
            strokeWidth={stroke(2.6)}
          />
          <rect
            x="15.5"
            y="10.5"
            width="14"
            height="11"
            rx="3"
            transform={lens([22.5, 16], farEye)}
            strokeWidth={stroke(2.6)}
          />
        </g>
        <path d="M19.3 16H21.2" stroke="#1b1530" strokeWidth="2" strokeLinecap="round" />
        <path d="M32 13L44 12" fill="none" stroke="#1b1530" strokeWidth="2.2" strokeLinecap="round" />
        <rect
          x="19"
          y="9.8"
          width="5"
          height="2.6"
          rx="0.8"
          transform="rotate(-24 21.5 11)"
          fill="#f1e4c3"
          stroke="#b8a77a"
          strokeWidth="0.6"
        />
      </g>
    ),
  },
  {
    id: 'headphone',
    slot: 'face',
    art: (
      <g strokeLinecap="round" strokeLinejoin="round">
        <defs>
          <mask id="duck-behind-head" maskUnits="userSpaceOnUse" x="-10" y="-20" width="90" height="100">
            <rect x="-10" y="-20" width="90" height="100" fill="#fff" />
            <circle cx="25" cy="21" r="16.8" fill="#000" />
          </mask>
        </defs>
        <path d="M8.5 10C6 -3 41 -5 38.5 15" fill="none" stroke="#212529" strokeWidth="4.4" />
        <path d="M8.5 10C6 -3 41 -5 38.5 15" fill="none" stroke="#5c6670" strokeWidth="2.8" />
        <path d="M13 2.2C20 -1 31 -1 36 3" fill="none" stroke="#ced4da" strokeWidth="0.9" opacity="0.7" />
        <g mask="url(#duck-behind-head)">
          <ellipse cx="8.4" cy="14" rx="4" ry="5.6" fill="#343a40" stroke="#212529" strokeWidth="1.1" />
          <ellipse cx="9.6" cy="14" rx="2.2" ry="3.8" fill="#5c6670" />
        </g>
        <rect x="35.6" y="12.5" width="5.8" height="6" rx="2" fill="#495057" stroke="#212529" strokeWidth="1" />
        <g transform="rotate(8 38.5 23)">
          <ellipse cx="38.5" cy="23" rx="6.2" ry="8" fill="#343a40" stroke="#212529" strokeWidth="1.2" />
          <ellipse cx="38.5" cy="23" rx="4.4" ry="6.2" fill="#5c6670" stroke="#212529" strokeWidth="0.8" />
          <ellipse cx="38.5" cy="23" rx="3" ry="4.6" fill="#12b886" stroke="#0ca678" strokeWidth="0.8" />
          <path d="M34.6 18Q35.6 15.8 38 15.4" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="1" />
          <path d="M37 21.5Q38.4 20.5 39.6 21.6" fill="none" stroke="#fff" strokeOpacity="0.8" strokeWidth="1" />
        </g>
      </g>
    ),
  },
  {
    id: 'lipstick',
    slot: 'face',
    art: (
      <g>
        <ellipse cx="29" cy="25" rx="3.6" ry="2.3" fill="#ff6b9a" opacity="0.55" />
        <path d="M4.5 28.5C9 31 15 31 19.5 28.5" fill="none" stroke="#e11d48" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'pearls',
    slot: 'neck',
    art: (
      <g>
        {pearls.map(([x, y], index) => (
          <circle key={index} cx={x} cy={y} r="2.1" fill="#fff" stroke="#b9b4cf" strokeWidth="0.8" />
        ))}
      </g>
    ),
  },
  {
    id: 'bowtie',
    slot: 'neck',
    art: (
      <g transform="translate(-3 -1)">
        <path d="M24 39L14 33.5V44.5Z" fill="#1c7ed6" stroke="#12306b" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M24 39L34 33.5V44.5Z" fill="#1c7ed6" stroke="#12306b" strokeWidth="1.2" strokeLinejoin="round" />
        <rect x="21.5" y="36" width="5" height="6" rx="1.5" fill="#4dabf7" stroke="#12306b" strokeWidth="1.2" />
      </g>
    ),
  },
  {
    id: 'tie',
    slot: 'neck',
    art: (
      <g>
        <path
          d="M20 35.5H25L26 39L27.5 51L22.5 55L17.5 51L19 39Z"
          fill="#e03131"
          stroke="#a61e1e"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M19.5 44L26 46M19 49L27 51"
          stroke="#fff"
          strokeOpacity="0.8"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </g>
    ),
  },
  {
    id: 'scarf',
    slot: 'neck',
    art: (
      <g>
        <path d="M17 43L13 56L21 57L25 45Z" fill="#e03131" stroke="#a61e1e" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M14.5 51L22 52.5" stroke="#fff" strokeWidth="1.4" />
        <path
          d="M11.5 34.5Q25 47 39.5 33.5L40.5 40Q25 53 10.5 41Z"
          fill="#e03131"
          stroke="#a61e1e"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M17 41L18.5 47M24 42.5L25 49M31 41L31.5 46.5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'neckerchief',
    slot: 'neck',
    art: (
      <g strokeLinejoin="round" strokeLinecap="round">
        <path d="M38 33.4L45 31.4M38 34.6L45.6 36" fill="none" stroke="#c92a2a" strokeWidth="2" />
        <path
          d="M9.6 33.2Q25 40 40.4 32.2L26.2 53Q25 54.2 23.8 53Z"
          fill="#d62828"
          stroke="#9c1c1c"
          strokeWidth="1.2"
        />
        <path d="M11.2 34.2Q25 41 39 33.4" fill="none" stroke="#f1e4c3" strokeWidth="0.9" strokeDasharray="1.6 1.4" />
        <g fill="#f1e4c3" opacity="0.92" stroke="none">
          <path d="M16 38.6Q18.2 37.4 18.8 39.6Q19 41.6 17.2 41.6Q15.4 41.2 16 38.6Z" />
          <path d="M30.4 39.8Q32.6 38.6 33.2 40.8Q33.4 42.8 31.6 42.8Q29.8 42.4 30.4 39.8Z" />
          <path d="M23 43.6Q25.2 42.4 25.8 44.6Q26 46.6 24.2 46.6Q22.4 46.2 23 43.6Z" />
          <circle cx="21" cy="38.6" r="0.7" />
          <circle cx="27.6" cy="38.2" r="0.7" />
          <circle cx="29" cy="45.4" r="0.7" />
          <circle cx="20" cy="46" r="0.7" />
          <circle cx="25" cy="50" r="0.7" />
        </g>
        <circle cx="38.6" cy="34" r="2" fill="#d62828" stroke="#9c1c1c" strokeWidth="1" />
      </g>
    ),
  },
  {
    id: 'goldchain',
    slot: 'neck',
    art: (
      <g>
        {chainLinks.map(({ x, y, angle }, index) => (
          <ellipse
            key={index}
            cx={x}
            cy={y}
            rx={index % 2 ? 1.4 : 2.7}
            ry={index % 2 ? 2.7 : 1.4}
            transform={`rotate(${angle} ${x} ${y})`}
            fill="none"
            stroke="#a86f00"
            strokeWidth="2.3"
          />
        ))}
        {chainLinks.map(({ x, y, angle }, index) => (
          <ellipse
            key={index}
            cx={x}
            cy={y}
            rx={index % 2 ? 1.4 : 2.7}
            ry={index % 2 ? 2.7 : 1.4}
            transform={`rotate(${angle} ${x} ${y})`}
            fill="none"
            stroke="#ffd43b"
            strokeWidth="1"
          />
        ))}
        <circle cx="25" cy="47.2" r="3.6" fill="#ffd43b" stroke="#b8860b" strokeWidth="1.1" />
        <circle cx="25" cy="47.2" r="2.1" fill="none" stroke="#e8a500" strokeWidth="0.7" />
        <path d="M23.4 45.6Q24.4 44.8 25.6 44.9" fill="none" stroke="#fff3bf" strokeWidth="0.8" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'punk',
    slot: 'neck',
    art: (
      <g transform="translate(0 -3)" strokeLinejoin="round" strokeLinecap="round">
        <path
          d="M10.6 35.4Q25 47.6 40.2 34.4L40.8 39.2Q25 51.6 10.4 40.2Z"
          fill="#1b1530"
          stroke="#4a4266"
          strokeWidth="1"
        />
        {collarSpikes.map(({ x, y, angle }, index) => (
          <path
            key={index}
            d="M-1.3 0L0 3.8L1.3 0Z"
            transform={`translate(${x} ${y}) rotate(${angle})`}
            fill="#ced4da"
            stroke="#868e96"
            strokeWidth="0.6"
          />
        ))}
        <circle cx="25" cy="48.6" r="0.9" fill="none" stroke="#ced4da" strokeWidth="0.8" />
        <path d="M25 49.4V50.6" stroke="#ced4da" strokeWidth="0.8" />
        <g transform="translate(25 55)">
          <path d="M-3.2 3.2L3.2 -2M3.2 3.2L-3.2 -2" stroke="#fff" strokeWidth="1.6" />
          <circle cx="0" cy="-0.6" r="3.3" fill="#fff" stroke="#adb5bd" strokeWidth="0.6" />
          <rect x="-1.9" y="1" width="3.8" height="2.4" rx="0.8" fill="#fff" />
          <circle cx="-1.2" cy="-0.8" r="0.9" fill="#1b1530" />
          <circle cx="1.2" cy="-0.8" r="0.9" fill="#1b1530" />
        </g>
      </g>
    ),
  },
  {
    id: 'badge',
    slot: 'neck',
    art: (
      <g>
        <path d="M13 34.5L20 46M32 35L21 46" fill="none" stroke="#12b886" strokeWidth="2" strokeLinecap="round" />
        <rect x="14.5" y="46" width="11" height="13" rx="1.6" fill="#fff" stroke="#868e96" strokeWidth="1" />
        <circle cx="20" cy="50.5" r="2" fill="#4dabf7" />
        <path d="M17 55H23M18 57H22" stroke="#868e96" strokeWidth="1" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'shower',
    slot: 'head',
    art: (
      <g transform="translate(0 -1.5)" strokeLinejoin="round" strokeLinecap="round">
        <path
          d="M6.8 12.6Q10 15.4 13 13.2Q16 15.4 19 13.4Q22 15.4 25 13.4Q28 15.4 31 13.4Q34 15.4 37 13.2Q40 15.4 43.2 12.6L43.5 11Q25 6 6.5 11Z"
          fill="#8fd8fa"
          stroke="#2b8ac6"
          strokeWidth="1.1"
        />
        <path
          d="M6.5 11Q2.5 -8 25 -8.5Q47.5 -8 43.5 11Q25 6 6.5 11Z"
          fill="#4cc2f6"
          stroke="#2b8ac6"
          strokeWidth="1.2"
        />
        <path d="M6.5 11Q25 6 43.5 11" fill="none" stroke="#1c7ed6" strokeWidth="1.7" />
        <path d="M10 -1Q14 -6 21 -7" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.3" />
        <g fill="#fff">
          {[
            [12, 0.5],
            [19, -4],
            [27, -5.2],
            [35, -2.5],
            [40, 3.5],
            [14.5, 6],
            [22.5, 1.5],
            [31, 2.5],
            [36.5, 7],
            [9, 6],
            [26, 7.2],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="1.15" />
          ))}
        </g>
        <path
          d="M17.5 9.4Q12.5 5.8 12 9.4Q12.5 12.6 17.5 9.4ZM17.5 9.4Q22.5 5.8 23 9.4Q22.5 12.6 17.5 9.4Z"
          fill="#4dabf7"
          stroke="#1c7ed6"
          strokeWidth="0.9"
        />
        <circle cx="17.5" cy="9.4" r="1.3" fill="#1c7ed6" />
      </g>
    ),
  },
  {
    id: 'beanie',
    slot: 'head',
    art: (
      <g>
        <circle cx="25" cy="-4" r="4.2" fill="#fff" stroke="#ced4da" strokeWidth="1" />
        <path
          d="M10 10Q10 -2 25 -2Q40 -2 40 10Z"
          fill="#20c997"
          stroke="#0ca678"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M17 -0.5V8M25 -2V8M33 -0.5V8" stroke="#0ca678" strokeWidth="0.9" opacity="0.7" />
        <rect x="8.5" y="6" width="33" height="6.5" rx="3" fill="#12b886" stroke="#087f5b" strokeWidth="1.2" />
        <path d="M13 7.5V11M18 7.5V11M23 7.5V11M28 7.5V11M33 7.5V11M38 7.5V11" stroke="#087f5b" strokeWidth="0.8" />
      </g>
    ),
  },
  {
    id: 'birthday',
    slot: 'head',
    art: (
      <g transform="rotate(-14 25 9)">
        <path d="M25 -13L35 9Q25 12 15 9Z" fill="#ff4d8d" stroke="#c2255c" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M20.5 -1.5L30.5 3M17.5 5L33 6.5" fill="none" stroke="#ffd60a" strokeWidth="2" strokeLinecap="round" />
        <circle cx="25" cy="-13" r="3.2" fill="#ffd60a" stroke="#d99a00" strokeWidth="1" />
      </g>
    ),
  },
  {
    id: 'bandana',
    slot: 'head',
    art: (
      <g strokeLinejoin="round" strokeLinecap="round">
        <g fill="#e03131" stroke="#a61e1e" strokeWidth="1.1">
          <path d="M18 4.6Q30 1.5 38.5 9.5Q42.4 14 41.8 22.5L36 21.5Q36.4 15.5 33 12Q27 7.5 18 9Z" />
          <path d="M18 4.6Q11 5.5 9.3 12.6L12.6 13.2Q13.5 10 18 9Z" />
          <path d="M17 6Q10 1 7.5 -6Q15 -5 19.5 4.5Z" />
          <path d="M19.5 5.5Q27 -3.5 36.5 0.5Q37.5 5.5 29 7.8Q24 8.3 19.5 7Z" />
        </g>
        <path d="M19 6Q14 1 11 -3M22 5.2Q29 0.5 34 1.2" fill="none" stroke="#a61e1e" strokeWidth="0.7" />
        <g fill="#fff">
          {[
            [24, 5.8],
            [29.5, 5.6],
            [34.6, 9.6],
            [37.8, 13.6],
            [38.6, 18.8],
            [12, 10.6],
            [11.2, -0.6],
            [31, 2.4],
            [25.5, 3.6],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="0.95" />
          ))}
        </g>
        <circle cx="18.2" cy="6.8" r="3" fill="#c92a2a" stroke="#a61e1e" strokeWidth="1" />
        <circle cx="17.5" cy="6.2" r="0.8" fill="#fff" />
      </g>
    ),
  },
  {
    id: 'towel',
    slot: 'head',
    art: (
      <g
        transform="translate(2 0) translate(14.5 9.5) scale(1 0.74) translate(-14.5 -9.5)"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path
          d="M14.5 9.5Q11 -4 24 -9.5Q38 -14.5 46 -5Q50 3 45 15Q43.5 27 42.2 38.5L36.2 39.8Q35.6 27 33.8 18.5Q31 11.5 22 9.8Q18 9.4 14.5 9.5Z"
          fill="#b794f4"
          stroke="#6d3fb5"
          strokeWidth="1.3"
        />
        <g fill="none" stroke="#8a5cd0" strokeWidth="1">
          <path d="M18 4Q31 -3 46 3M22 -4Q33 -9 45 -5" />
          <path d="M39 12Q40.5 24 40.5 36" />
          <path d="M27 9.2Q36 3 44 8" />
        </g>
        <g fill="#fff">
          {[
            [20, -1],
            [28, -6],
            [37, -9],
            [44, -2],
            [25, 4.5],
            [34, 1],
            [41, 6.5],
            [38, 16],
            [39.8, 25],
            [39.6, 33],
            [18, 5.5],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="1.1" />
          ))}
        </g>
        <path
          d="M14.5 9.5Q18 9.4 22 9.8Q31 11.5 33.8 18.5Q35.6 27 36.2 39.8"
          fill="none"
          stroke="#6d3fb5"
          strokeWidth="4.8"
        />
        <path
          d="M14.5 9.5Q18 9.4 22 9.8Q31 11.5 33.8 18.5Q35.6 27 36.2 39.8"
          fill="none"
          stroke="#ead9ff"
          strokeWidth="3.1"
        />
        <path d="M19 -3Q22 -7 28 -8.5" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.3" />
      </g>
    ),
  },
  {
    id: 'bubbles',
    slot: 'extra',
    art: (
      <g>
        {bubbleSpots.map(([x, y, r]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r={r} fill="#bfe9ff" fillOpacity="0.4" stroke="#6fc3ee" strokeWidth="0.9" />
            <circle cx={x - r * 0.38} cy={y - r * 0.38} r={r * 0.24} fill="#fff" opacity="0.95" />
          </g>
        ))}
      </g>
    ),
  },
  {
    id: 'dumbbell',
    slot: 'extra',
    art: (
      <g transform="rotate(-28 11 50)" fill="#495057" stroke="#212529" strokeWidth="0.8" strokeLinejoin="round">
        <rect x="2" y="48.8" width="18" height="2.4" fill="#adb5bd" />
        <rect x="2" y="44.5" width="3.6" height="11" rx="1.2" />
        <rect x="5.8" y="46" width="2.4" height="8" rx="1" />
        <rect x="13.8" y="46" width="2.4" height="8" rx="1" />
        <rect x="16.4" y="44.5" width="3.6" height="11" rx="1.2" />
        <path
          d="M3.4 46.2V51M17.8 46.2V51"
          stroke="#fff"
          strokeOpacity="0.35"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </g>
    ),
  },
  {
    id: 'knife',
    slot: 'extra',
    art: (
      <g transform="rotate(-20 12 50)" strokeLinejoin="round">
        <path d="M9 34Q16 36 16 50H9Z" fill="#e9ecef" stroke="#868e96" strokeWidth="1" />
        <path d="M11 38Q13.6 40 13.6 48" fill="none" stroke="#fff" strokeWidth="1" strokeLinecap="round" />
        <rect x="9" y="50" width="7" height="9" rx="2" fill="#8d5524" stroke="#5c3a17" strokeWidth="1" />
        <circle cx="12.5" cy="53" r="0.8" fill="#d9a066" />
        <circle cx="12.5" cy="56.5" r="0.8" fill="#d9a066" />
      </g>
    ),
  },
  {
    id: 'coffee',
    slot: 'extra',
    art: (
      <g transform="translate(1 38) rotate(-10 7 12)" strokeLinejoin="round" strokeLinecap="round">
        <path d="M4 -3Q2.5 -6 4.5 -8M8 -3Q6.5 -6 8.5 -8" fill="none" stroke="#ced4da" strokeWidth="1.1" />
        <path d="M1.2 3.5H12.8L11.2 20H2.8Z" fill="#fff" stroke="#adb5bd" strokeWidth="1" />
        <path d="M1.8 8.5H12.2L11.6 15H2.4Z" fill="#c68642" stroke="#8d5524" strokeWidth="0.9" />
        <rect x="0.4" y="1" width="13.2" height="3" rx="1.2" fill="#343a40" stroke="#212529" strokeWidth="0.9" />
        <rect x="3" y="-0.7" width="8" height="2" rx="1" fill="#495057" stroke="#212529" strokeWidth="0.7" />
      </g>
    ),
  },
  {
    id: 'purpleduck',
    slot: 'extra',
    art: (
      <g transform="translate(-6 41) scale(0.36)" strokeLinejoin="round">
        <g fill="#a78bfa" stroke="#7c5ce0" strokeWidth="2.6">
          <path d="M13 33C8 38 6 46 11 52C16 59 26 60 35 60C51 60 61 51 61 39C61 34 59 32 56 34C52 38 45 38 39 34Z" />
          <circle cx="25" cy="21" r="16" />
        </g>
        <path d="M14 36C20 38 32 37 37 33L40 35L35 41H17Z" fill="#a78bfa" />
        <path
          d="M13 22C8 23 3 22 2 24C1 29 7 33 12 32C16 31 18 28 17 25C16 23 15 22 13 22Z"
          fill="#FF8A00"
          stroke="#C95F00"
          strokeWidth="2.2"
        />
        <circle cx="22" cy="17" r="3.4" fill="#1B1530" />
        <circle cx="21" cy="15.8" r="1.2" fill="#fff" />
        <path d="M31 10C34 12 36 15 36 18" fill="none" stroke="#ede9fe" strokeWidth="2.8" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: 'pirate',
    slot: 'head',
    art: (
      <g transform="translate(0 1) rotate(-5 25 8)" strokeLinejoin="round" strokeLinecap="round">
        <path d="M10 5Q25 9.4 40 5L39.2 10.4Q25 15 10.8 10.4Z" fill="#d62828" stroke="#a51d1d" strokeWidth="1" />
        <path
          d="M3 9.4Q1.6 0 10 -4.6Q18 -1.4 25 -1.4Q32 -1.4 40 -4.6Q48.4 0 47 9.4Q36 4.8 25 5.8Q14 4.8 3 9.4Z"
          fill="#4a2c1a"
          stroke="#c8a46a"
          strokeWidth="1.2"
        />
        <path
          d="M12.4 5.4Q10.2 -9.6 25 -10.2Q39.8 -9.6 37.6 5.4Q25 3.4 12.4 5.4Z"
          fill="#5a3721"
          stroke="#c8a46a"
          strokeWidth="1.2"
        />
        <path d="M14 3.4Q25 1.6 36 3.4" fill="none" stroke="#2e1a0f" strokeWidth="0.9" />
        <path d="M20 2L30 -6M30 2L20 -6" stroke="#f1e4c3" strokeWidth="1.5" />
        <circle cx="25" cy="-4.6" r="3.8" fill="#f1e4c3" stroke="#c8a46a" strokeWidth="0.6" />
        <rect x="22.8" y="-2.2" width="4.4" height="2.4" rx="0.8" fill="#f1e4c3" />
        <circle cx="23.4" cy="-5" r="1" fill="#2e1a0f" />
        <circle cx="26.6" cy="-5" r="1" fill="#2e1a0f" />
        <path d="M25 -3.6L24.5 -2.4H25.5Z" fill="#2e1a0f" stroke="none" />
      </g>
    ),
  },
  {
    id: 'sailor',
    slot: 'head',
    art: (
      <g transform="translate(0 -1) rotate(-8 25 8)" strokeLinejoin="round" strokeLinecap="round">
        <path d="M13.4 6.4Q12.6 -5 25 -5.4Q37.4 -5 36.6 6.4Z" fill="#fff" stroke="#adb5bd" strokeWidth="1" />
        <path d="M17 -1.6Q19.6 -3.4 23.4 -3.4" fill="none" stroke="#e9ecef" strokeWidth="1.2" />
        <g fill="none" stroke="#1c6ed5" strokeWidth="0.9">
          <circle cx="25" cy="-3.2" r="1.1" />
          <path d="M25 -2.1V3.4M22.8 -0.4H27.2M21.2 1Q21.8 4.2 25 4Q28.2 4.2 28.8 1M21.2 1L20.2 2.2M28.8 1L29.8 2.2" />
        </g>
        <path d="M7.6 7.6Q25 2.6 42.4 7.6L40.8 13Q25 8.6 9.2 13Z" fill="#fff" stroke="#adb5bd" strokeWidth="1" />
        <path d="M7.9 7.6Q25 2.8 42.1 7.6" fill="none" stroke="#1c6ed5" strokeWidth="1.8" />
        <path d="M9.1 12.9Q25 8.6 40.9 12.9" fill="none" stroke="#1c6ed5" strokeWidth="1.8" />
      </g>
    ),
  },
  {
    id: 'santa',
    slot: 'head',
    art: (
      <g transform="rotate(-6 25 8)" strokeLinejoin="round" strokeLinecap="round">
        <path
          d="M12.5 8.5Q12 -5 24 -8Q35 -9.5 44 -1.5Q38.5 -3 35.5 2.6L37.5 8.5Q25 5.4 12.5 8.5Z"
          fill="#e5383b"
          stroke="#a4161a"
          strokeWidth="1.1"
        />
        <path d="M17 1Q19 -4 25 -5.6" fill="none" stroke="#ff8a8c" strokeWidth="1.3" />
        <circle cx="44.6" cy="-1.2" r="3.2" fill="#fff" stroke="#ced4da" strokeWidth="0.9" />
        <path
          d="M9.6 8.4Q25 3.8 40.4 8.4Q41.6 12 38.6 12.2Q25 8.6 11.4 12.2Q8.4 12 9.6 8.4Z"
          fill="#fff"
          stroke="#ced4da"
          strokeWidth="1"
        />
      </g>
    ),
  },
  {
    id: 'devil',
    slot: 'head',
    art: (
      <g strokeLinejoin="round" strokeLinecap="round">
        <path d="M12.4 10Q9.8 1.4 14.4 -4Q15.4 2.8 20.4 5.8Z" fill="#2a2433" stroke="#17121f" strokeWidth="1" />
        <path d="M30.4 5.2Q29.4 -1.4 33.6 -6Q36.8 0 37.8 9.6Z" fill="#2a2433" stroke="#17121f" strokeWidth="1" />
        <path
          d="M12.8 6.6Q12.2 2 14 -1.4M31.4 2.4Q31.8 -1.2 33.2 -3.4"
          fill="none"
          stroke="#6e6685"
          strokeWidth="0.9"
        />
      </g>
    ),
  },
  {
    id: 'angel',
    slot: 'head',
    art: (
      <g strokeLinejoin="round" strokeLinecap="round">
        <ellipse cx="25" cy="-2" rx="11.4" ry="3.6" fill="none" stroke="#e8a500" strokeWidth="3.4" />
        <ellipse cx="25" cy="-2" rx="11.4" ry="3.6" fill="none" stroke="#ffd43b" strokeWidth="2" />
        <path d="M17 -3.8Q20 -5.4 24 -5.6" fill="none" stroke="#fff3bf" strokeWidth="0.9" />
      </g>
    ),
  },
  {
    id: 'unicorn',
    slot: 'head',
    art: (
      <g strokeLinejoin="round" strokeLinecap="round">
        <path d="M12.6 9Q11.6 1.6 16 -0.6Q19.4 3 19.4 7.4Z" fill="#fff" stroke="#ced4da" strokeWidth="1" />
        <path d="M14.4 7Q14 3.4 16.2 2Q17.4 4 17.4 6.4Z" fill="#ffb3d9" />
        <path d="M37.4 9Q38.4 1.6 34 -0.6Q30.6 3 30.6 7.4Z" fill="#fff" stroke="#ced4da" strokeWidth="1" />
        <path d="M35.6 7Q36 3.4 33.8 2Q32.6 4 32.6 6.4Z" fill="#ffb3d9" />
        <g transform="rotate(-8 25 7)">
          <path d="M20.2 7.8L25 -10.4L29.8 7.8Q25 10.2 20.2 7.8Z" fill="#fff3bf" stroke="#e8a500" strokeWidth="1.1" />
          <path
            d="M21.2 3.4L28.8 1.4M22.2 -0.6L27.8 -2.4M23.2 -4.6L26.8 -5.8"
            fill="none"
            stroke="#ff8fc7"
            strokeWidth="1.3"
          />
          <path d="M23 6.2Q23.6 -0.4 24.4 -6" fill="none" stroke="#fff" strokeWidth="0.9" opacity="0.8" />
        </g>
        <path
          d="M34 -8L34.9 -5.8L37.1 -4.9L34.9 -4L34 -1.8L33.1 -4L30.9 -4.9L33.1 -5.8Z"
          fill="#ffd43b"
          stroke="none"
        />
      </g>
    ),
  },
  {
    id: 'mohawk',
    slot: 'head',
    art: (
      <g strokeLinejoin="round">
        {mohawkSpikes.map((d, index) => (
          <path
            key={d}
            d={d}
            fill={rainbow[index % rainbow.length][0]}
            stroke={rainbow[index % rainbow.length][1]}
            strokeWidth="1"
          />
        ))}
      </g>
    ),
  },
  {
    id: 'bunny',
    slot: 'head',
    art: (
      <g strokeLinejoin="round" strokeLinecap="round">
        <g transform="rotate(-14 17 8)">
          <ellipse cx="17" cy="-3" rx="4.4" ry="11.5" fill="#fff" stroke="#adb5bd" strokeWidth="1.1" />
          <ellipse cx="17" cy="-2" rx="2.2" ry="8" fill="#ffb3cc" />
        </g>
        <g transform="rotate(14 33 8)">
          <ellipse cx="33" cy="-3" rx="4.4" ry="11.5" fill="#fff" stroke="#adb5bd" strokeWidth="1.1" />
          <ellipse cx="33" cy="-2" rx="2.2" ry="8" fill="#ffb3cc" />
        </g>
        <path d="M12.5 10Q25 3.5 37.5 10" fill="none" stroke="#ff80ab" strokeWidth="2.6" />
      </g>
    ),
  },
  {
    id: 'orange',
    slot: 'head',
    art: (
      <g strokeLinejoin="round" strokeLinecap="round">
        <circle cx="25" cy="0.5" r="8" fill="#ff9f1c" stroke="#e8590c" strokeWidth="1.2" />
        <path d="M19.4 -3.4Q21 -5.6 23.4 -6" fill="none" stroke="#ffd8a8" strokeWidth="1.4" />
        <g fill="#e8590c" opacity="0.55">
          <circle cx="28.5" cy="-2" r="0.55" />
          <circle cx="30.6" cy="2.4" r="0.55" />
          <circle cx="26" cy="4.6" r="0.55" />
          <circle cx="21.4" cy="3" r="0.55" />
        </g>
        <path d="M25 -7.5V-9.4" stroke="#6b4a1f" strokeWidth="1.2" />
        <path d="M25.6 -8.4Q30 -13 34 -9.4Q30 -6 25.6 -8.4Z" fill="#51cf66" stroke="#2b8a3e" strokeWidth="1" />
      </g>
    ),
  },
  {
    id: 'eyepatch',
    slot: 'face',
    art: (
      <g strokeLinejoin="round" strokeLinecap="round">
        <path d="M23 14.4Q17 9 10.4 9.2M31 14.4Q36 11 41 12" fill="none" stroke="#495057" strokeWidth="1.5" />
        <ellipse cx="27" cy="17.3" rx="5" ry="4.5" fill="#2b2548" stroke="#8a83b5" strokeWidth="1" />
        <path d="M23.6 15.8Q26 14 28.8 14.4" fill="none" stroke="#8a83b5" strokeWidth="0.8" />
      </g>
    ),
  },
  {
    id: 'mustache',
    slot: 'face',
    art: (
      <g strokeLinejoin="round" strokeLinecap="round">
        <path
          d="M2.4 23.6Q3 28.4 8 28.2Q10.6 28 11.8 26.2Q13 28 15.6 28.2Q20.6 28.4 21.2 23.6Q18.4 26 14.6 25Q12.6 24.4 11.8 23.6Q11 24.4 9 25Q5.2 26 2.4 23.6Z"
          fill="#6b4226"
          stroke="#3b2312"
          strokeWidth="0.9"
        />
        <path
          d="M6 26.4Q8.4 26.6 10 25.6M17.6 26.4Q15.2 26.6 13.6 25.6"
          fill="none"
          stroke="#9c6b3f"
          strokeWidth="0.6"
        />
      </g>
    ),
  },
  {
    id: 'beard',
    slot: 'face',
    art: (
      <g strokeLinejoin="round" strokeLinecap="round">
        <path
          d="M7.5 31.6Q5.4 43 17 48.4Q30 43.4 28.8 25.6Q25.4 33 17 33.4Q11 33.6 7.5 31.6Z"
          fill="#4a2c1a"
          stroke="#2e1a0f"
          strokeWidth="1"
        />
        <path d="M12 38Q16.6 42 23 37.6M15 44Q18.6 46.4 22.4 43" fill="none" stroke="#6b4226" strokeWidth="0.9" />
      </g>
    ),
  },
  {
    id: 'laptop',
    slot: 'extra',
    art: (
      <g transform="translate(-4 43) rotate(-6 10 8)" strokeLinejoin="round" strokeLinecap="round">
        <rect x="0" y="0" width="20" height="13.4" rx="1.6" fill="#ced4da" stroke="#868e96" strokeWidth="1" />
        <rect x="1.5" y="1.5" width="17" height="10.2" rx="0.8" fill="#1f2a44" />
        <path
          d="M7.6 4.2L5.6 6.6L7.6 9M12.4 4.2L14.4 6.6L12.4 9M10.8 3.8L9.2 9.4"
          fill="none"
          stroke="#38d9a9"
          strokeWidth="1"
        />
        <path d="M-2 13.4H22L20.6 16.4Q10 17.2 -0.6 16.4Z" fill="#adb5bd" stroke="#868e96" strokeWidth="1" />
        <path d="M8 14.2H12" stroke="#868e96" strokeWidth="0.9" />
      </g>
    ),
  },
  {
    id: 'skate',
    slot: 'extra',
    art: (
      <g strokeLinejoin="round" strokeLinecap="round">
        <path
          d="M15.6 61.8H20.4V63.4H15.6ZM42.6 61.8H47.4V63.4H42.6Z"
          fill="#868e96"
          stroke="#495057"
          strokeWidth="0.8"
        />
        <path
          d="M3.8 57.4Q4.4 59.8 7.6 60.4H54.4Q57.6 59.8 58.2 57.4Q59.6 61.6 55.4 62.6H6.6Q2.4 61.6 3.8 57.4Z"
          fill="#20c997"
          stroke="#0b7a5c"
          strokeWidth="1.1"
        />
        <path d="M9 60.8H53" stroke="#fff" strokeOpacity="0.55" strokeWidth="0.9" />
        <g fill="#fff" stroke="#868e96" strokeWidth="1">
          <circle cx="18" cy="64.4" r="2.2" />
          <circle cx="45" cy="64.4" r="2.2" />
        </g>
        <g fill="#ff6b6b">
          <circle cx="18" cy="64.4" r="0.8" />
          <circle cx="45" cy="64.4" r="0.8" />
        </g>
      </g>
    ),
  },
  {
    id: 'fan',
    slot: 'extra',
    art: (
      <g strokeLinejoin="round" strokeLinecap="round">
        <path d="M13 58.6V63.4" stroke="#e8a500" strokeWidth="1.6" />
        <circle cx="13" cy="63.8" r="1.2" fill="#ff6b9a" />
        {fanBlades.map((d, index) => (
          <path key={d} d={d} fill={index % 2 ? '#ffc2d9' : '#ff8fb8'} stroke="#c2255c" strokeWidth="0.8" />
        ))}
        <path
          d={`M${fanPoint(19, -160)}A19 19 0 0 1 ${fanPoint(19, -20)}`}
          fill="none"
          stroke="#e8a500"
          strokeWidth="1.6"
        />
        <circle cx="13" cy="58.6" r="1.5" fill="#ffd43b" stroke="#b8860b" strokeWidth="0.8" />
      </g>
    ),
  },
  {
    id: 'camera',
    slot: 'extra',
    art: (
      <g transform="translate(-3 43) rotate(-8 9 6)" strokeLinejoin="round" strokeLinecap="round">
        <rect x="5" y="-1.4" width="6" height="3" rx="1" fill="#868e96" stroke="#495057" strokeWidth="0.8" />
        <rect x="0" y="1" width="19" height="12.5" rx="2.2" fill="#343a40" stroke="#212529" strokeWidth="1" />
        <rect x="0.5" y="1.5" width="18" height="4" rx="1.6" fill="#ced4da" stroke="#868e96" strokeWidth="0.8" />
        <circle cx="9.5" cy="9" r="4.2" fill="#495057" stroke="#212529" strokeWidth="0.9" />
        <circle cx="9.5" cy="9" r="2.5" fill="#4dabf7" stroke="#1c4e9a" strokeWidth="0.7" />
        <path d="M8.3 8Q9 7.2 10 7.4" fill="none" stroke="#fff" strokeWidth="0.8" />
        <rect x="14.2" y="2.6" width="3" height="1.6" rx="0.6" fill="#ffd43b" stroke="#d99a00" strokeWidth="0.5" />
      </g>
    ),
  },
  {
    id: 'capybara',
    slot: 'extra',
    art: (
      <g transform="translate(-5 37)" strokeLinejoin="round" strokeLinecap="round">
        <path
          d="M5.4 12Q0.6 14 0.7 20Q0.9 24.6 5.2 24.8H14Q14.6 17.4 12.4 13Z"
          fill="#c98a52"
          stroke="#7a4a22"
          strokeWidth="0.9"
        />
        <ellipse cx="12.4" cy="19" rx="1.8" ry="3.4" fill="#e3b07c" />
        <path d="M5 17.6Q9.4 17 9.2 22Q8.8 24.2 5 24.4" fill="none" stroke="#7a4a22" strokeWidth="0.7" />
        <ellipse cx="11" cy="24.6" rx="2.6" ry="1" fill="#a8683a" stroke="#7a4a22" strokeWidth="0.7" />
        <circle cx="6.2" cy="5.8" r="1.9" fill="#c98a52" stroke="#7a4a22" strokeWidth="0.8" />
        <circle cx="6.3" cy="5.9" r="0.8" fill="#e8a9a0" />
        <ellipse cx="11.4" cy="9.6" rx="8" ry="5.8" fill="#c98a52" stroke="#7a4a22" strokeWidth="0.9" />
        <path d="M16 6.6Q19.4 7.6 19.2 10.6Q19 13.4 16 13.6Q15.2 10 16 6.6Z" fill="#a8683a" />
        <ellipse cx="18.5" cy="9.3" rx="0.9" ry="0.7" fill="#3b2a1a" />
        <circle cx="12.4" cy="8.6" r="1.3" fill="#1b1530" />
        <circle cx="12" cy="8.1" r="0.5" fill="#fff" />
        <ellipse cx="13.6" cy="11.4" rx="1.5" ry="0.9" fill="#ff8fab" opacity="0.6" />
        <path d="M16.2 12Q17.4 12.7 18.4 11.8" fill="none" stroke="#5c3a17" strokeWidth="0.5" />
        <circle cx="10.6" cy="2.4" r="2.8" fill="#ff9f1c" stroke="#e8590c" strokeWidth="0.8" />
        <path d="M9.4 1.4Q10 0.6 10.8 0.6" fill="none" stroke="#ffd8a8" strokeWidth="0.6" />
        <path d="M10.6 -0.4V-1.2" stroke="#6b4a1f" strokeWidth="0.6" />
        <path d="M10.8 -1Q12.4 -2.2 13.4 -1.2Q12.2 0 10.8 -1Z" fill="#51cf66" stroke="#2b8a3e" strokeWidth="0.5" />
      </g>
    ),
  },
]

export const slots: Slot[] = ['head', 'face', 'neck', 'extra']
