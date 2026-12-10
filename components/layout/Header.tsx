'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Button from '@/components/ui/Button'
import Logo from '@/components/shared/Logo'
import { openContact, PHONE, PHONE_HREF } from '@/lib/utils'

const navLinks = [
  { href: '/uslugi', label: 'Услуги' },
  { href: '/otrasli', label: 'Отрасли' },
  { href: '/cases', label: 'Кейсы' },
  { href: '/ceny', label: 'Цены' },
  { href: '/blog', label: 'Блог' },
  { href: '/o-kompanii', label: 'О нас' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const burgerRef = useRef<HTMLButtonElement>(null)
  const menuCloseRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  // Mobile menu: focus moves into the overlay, Esc closes it and returns focus to the burger
  useEffect(() => {
    if (!menuOpen) return
    menuCloseRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        burgerRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          // Opaque background on purpose: Safari 26+ treats a transparent fixed top bar as page content
          // and lays its toolbar blur over it
          scrolled ? 'bg-bg border-b border-black/[0.06] py-3' : 'bg-bg border-b border-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group" aria-label="Квинт — на главную">
            <Logo
              tone="dark"
              className="h-[18px] md:h-[22px] w-auto transition-opacity duration-200 group-hover:opacity-70"
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link text-sm font-medium${isActive ? ' nav-active' : ''}`}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href={PHONE_HREF}
              className="nav-link text-sm font-mono"
            >
              {PHONE}
            </a>
            <Button variant="primary" size="sm" onClick={() => openContact('strategy')}>
              Записаться на разбор
            </Button>
          </div>

          {/* Burger */}
          <button
            ref={burgerRef}
            type="button"
            className="md:hidden p-2 text-text hover:text-accent transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile fullscreen overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Меню"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-bg/95 backdrop-blur-2xl flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {/* The header burger sits under this overlay, so the overlay needs its own close button */}
            <button
              ref={menuCloseRef}
              type="button"
              onClick={() => {
                setMenuOpen(false)
                burgerRef.current?.focus()
              }}
              aria-label="Закрыть меню"
              className="absolute right-4 top-5 flex h-11 w-11 items-center justify-center rounded-lg text-text hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <X size={24} aria-hidden />
            </button>
            <nav aria-label="Основное меню" className="flex flex-col items-center gap-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Link
                    href={link.href}
                    className="text-2xl font-semibold text-text hover:text-accent transition-colors"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.08 }}
              >
                <a
                  href={PHONE_HREF}
                  className="text-2xl font-semibold text-text hover:text-accent transition-colors whitespace-nowrap"
                >
                  {PHONE}
                </a>
              </motion.div>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="w-full px-8"
            >
              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={() => {
                  setMenuOpen(false)
                  setTimeout(() => openContact('strategy'), 300)
                }}
              >
                Записаться на разбор
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
