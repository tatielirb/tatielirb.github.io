import createMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'

export default createMiddleware(routing)

export const config = {
  // rubber-duck-dress-up é outro projeto, servido por rewrite no vercel.json: não pode receber prefixo de idioma.
  matcher: '/((?!api|_next|_vercel|rubber-duck-dress-up(?:/|$)|.*\\..*).*)',
}
