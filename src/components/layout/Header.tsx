'use client'

import { Menu, X } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useRef, useState, type KeyboardEvent } from 'react'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import { MotionToggle } from '@/components/MotionToggle'
import { ThemeToggle } from '@/components/ThemeToggle'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Duck } from './Logo'

const links = ['about', 'projects', 'skills', 'services', 'contact'] as const

export function Header() {
  const t = useTranslations('header')
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  const closeOnEscape = (event: KeyboardEvent) => {
    if (event.key !== 'Escape' || !open) return
    setOpen(false)
    menuButton.current?.focus()
  }

  return (
    <header
      className="bg-header sticky top-0 z-10 border-b backdrop-blur-md"
      onKeyDown={closeOnEscape}
    >
      <div className="container-page flex flex-wrap items-center justify-between gap-x-3 py-3">
        <a href="#top" aria-label={t('home')} className="flex min-h-11 items-center gap-2.5">
          <Duck title={t('logo')} width={44} height={44} className="duck-bob" />
          <span className="font-heading text-xl font-bold">
            Tatieli <span className="text-primary">Ramos</span>
          </span>
        </a>

        <Button
          ref={menuButton}
          variant="control"
          size="sm"
          className="lg:hidden"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={t(open ? 'closeMenu' : 'openMenu')}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
        </Button>

        <div
          id="menu"
          className={cn(
            'bg-background absolute inset-x-0 top-full flex-col gap-4 border-b px-8 py-4 lg:static lg:flex lg:flex-row lg:items-center lg:gap-3 lg:border-0 lg:bg-transparent lg:p-0',
            open ? 'flex' : 'hidden',
          )}
        >
          <nav aria-label={t('navLabel')} className="flex flex-col lg:flex-row lg:gap-2.5">
            {links.map((link) => (
              <a
                key={link}
                href={`#${link}`}
                onClick={() => setOpen(false)}
                className="text-muted-foreground hover:text-foreground inline-flex min-h-11 items-center px-1.5 text-[15px]"
              >
                {t(link)}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeToggle />
            <MotionToggle />
          </div>
        </div>
      </div>
    </header>
  )
}
