export function SantaHat({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 40 32" className={className} data-hat="santa">
      <path
        d="M6 24C6 12 14 4 25 4C32 4 37 9 38 17L38 24Z"
        fill="#e03131"
        stroke="#a61e1e"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="37" cy="17" r="4.5" fill="#fff" stroke="#d0d0e0" strokeWidth="1" />
      <rect x="2" y="22" width="38" height="8" rx="4" fill="#fff" stroke="#d0d0e0" strokeWidth="1" />
    </svg>
  )
}

export function PartyHat({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 32" className={className} data-hat="party">
      <path d="M12 4L22 30H2Z" fill="#7c3aed" stroke="#5b21b6" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M8 16L17 20M6 23L19 28" stroke="#ffd60a" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="12" cy="4" r="3" fill="#ffd60a" stroke="#d99a00" strokeWidth="1" />
    </svg>
  )
}
