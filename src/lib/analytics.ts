type Data = Record<string, string>

declare global {
  interface Window {
    umami?: { track: (event: string, data?: Data) => void }
  }
}

export function track(event: string, data?: Data) {
  window.umami?.track(event, data)
}
