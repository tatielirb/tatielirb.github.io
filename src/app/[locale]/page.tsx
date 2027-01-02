import { hasLocale } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { BackToTop } from '@/components/BackToTop'
import { WalkingDuck } from '@/components/WalkingDuck'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { About } from '@/components/sections/About'
import { Contact } from '@/components/sections/Contact'
import { Hero } from '@/components/sections/Hero'
import { Projects } from '@/components/sections/Projects'
import { Services } from '@/components/sections/Services'
import { Skills } from '@/components/sections/Skills'
import { routing } from '@/i18n/routing'

export default async function Home({ params }: PageProps<'/[locale]'>) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)

  const t = await getTranslations('header')

  return (
    <>
      <a
        href="#main"
        className="bg-primary text-primary-foreground sr-only z-20 rounded-md px-4 py-2.5 font-semibold focus:not-sr-only focus:fixed focus:top-2 focus:left-4"
      >
        {t('skip')}
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Services />
        <Contact />
        <BackToTop />
      </main>
      <Footer />
      <WalkingDuck />
    </>
  )
}
