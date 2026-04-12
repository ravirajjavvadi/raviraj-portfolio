'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Terminal, Command, Users } from 'lucide-react'
import { NAV_LINKS } from '@/constants/data'
import { cn } from '@/lib/utils'
import { CollabModal } from './CollabModal'

interface NavbarProps {
  onCommandPalette?: () => void
  resumeUrl?: string
}

export function Navbar({ onCommandPalette, resumeUrl = '/resume.pdf' }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const [darkMode, setDarkMode] = useState(true)
  const [collabOpen, setCollabOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.4, rootMargin: '-70px 0px -40% 0px' }
    )
    NAV_LINKS.forEach(({ href }) => {
      const el = document.getElementById(href.replace('#', ''))
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const toggleTheme = () => {
    setDarkMode(!darkMode)
    document.documentElement.classList.toggle('light-mode')
  }

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled
            ? 'glass-card mx-4 mt-3 rounded-2xl border-white/5'
            : 'bg-transparent border-transparent'
        )}
      >
        <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center shadow-neon-cyan">
              <Terminal className="w-4 h-4 text-black" />
            </div>
            <span className="font-grotesk font-bold text-base tracking-tight">
              <span className="neon-text-cyan">Ravi</span>
              <span className="text-white"> Raj</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className={cn(
                  'relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200',
                  activeSection === href.replace('#', '')
                    ? 'text-neon-cyan'
                    : 'text-text-secondary hover:text-text-primary'
                )}
              >
                {activeSection === href.replace('#', '') && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute inset-0 rounded-lg bg-neon-cyan/5 border border-neon-cyan/20"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{label}</span>
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* CMD+K button */}
            <button
              onClick={onCommandPalette}
              className="hidden md:flex items-center gap-2 text-xs text-text-muted border border-white/10 rounded-lg px-3 py-2 hover:border-neon-cyan/30 hover:text-neon-cyan transition-all duration-200"
            >
              <Command className="w-3 h-3" />
              <span className="font-mono">K</span>
            </button>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-text-secondary hover:text-neon-cyan hover:border-neon-cyan/30 transition-all duration-200"
              title="Toggle theme"
            >
              <motion.span
                key={darkMode ? 'moon' : 'sun'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="text-sm"
              >
                {darkMode ? '☀️' : '🌙'}
              </motion.span>
            </button>

            {/* Collab CTA */}
            <button
              onClick={() => setCollabOpen(true)}
              className="hidden lg:inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-neon-cyan border border-neon-cyan/20 rounded-lg hover:bg-neon-cyan/10 transition-all"
            >
              <Users className="w-3 h-3" /> Collab
            </button>

            {/* Resume CTA */}
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex btn-neon btn-neon-primary text-xs py-2 px-4"
            >
              Resume
            </a>

            {/* Mobile menu */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden w-9 h-9 flex items-center justify-center border border-white/10 rounded-lg text-text-secondary hover:text-neon-cyan transition-colors"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-20 left-4 right-4 z-40 glass-card p-6 rounded-2xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'py-3 px-4 rounded-xl text-sm font-medium transition-all',
                    activeSection === href.replace('#', '')
                      ? 'text-neon-cyan bg-neon-cyan/5 border border-neon-cyan/20'
                      : 'text-text-secondary hover:text-white hover:bg-white/5'
                  )}
                >
                  {label}
                </a>
              ))}
              <button
                onClick={() => {
                  setMobileOpen(false)
                  setCollabOpen(true)
                }}
                className="mt-3 flex items-center justify-center gap-2 py-3 rounded-xl border border-neon-cyan/20 text-neon-cyan text-sm font-bold bg-neon-cyan/5 hover:bg-neon-cyan/10"
              >
                <Users className="w-4 h-4" /> Collaboration Portal
              </button>
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 btn-neon btn-neon-primary text-center text-sm py-3 justify-center"
              >
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <CollabModal isOpen={collabOpen} onClose={() => setCollabOpen(false)} />
    </>
  )
}
