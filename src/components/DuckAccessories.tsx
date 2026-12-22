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
]

export const slots: Slot[] = ['head', 'face', 'neck', 'extra']
