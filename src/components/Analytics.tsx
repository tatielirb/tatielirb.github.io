import Script from 'next/script'

export function Analytics() {
  return (
    <Script
      src="https://cloud.umami.is/script.js"
      data-website-id="c0d1c2e2-f817-4eb7-8694-3b268f28fbbe"
      data-domains="tatielirb.com.br,www.tatielirb.com.br"
    />
  )
}
