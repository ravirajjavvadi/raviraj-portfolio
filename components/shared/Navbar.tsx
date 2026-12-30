'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { Menu, X, Terminal, Command, Sun, Moon, FileText, Volume2, VolumeX } from 'lucide-react'
import { NAV_LINKS } from '@/constants/data'
import { cn } from '@/lib/utils'
import { isSoundEnabled, setSoundEnabled, playClick, playHover } from '@/lib/sound'

interface NavbarProps {
  onCommandPalette?: () => void
  resumeUrl?: string
}

const VISIBLE_NAV = NAV_LINKS.filter((l) => l.label !== 'Blog')

export function Navbar({ onCommandPalette }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const [darkMode, setDarkMode] = useState(true)
  const [soundOn, setSoundOn] = useState(true)

  useEffect(() => {
    setSoundOn(isSoundEnabled())
  }, [])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      { threshold: [0.2, 0.4, 0.6], rootMargin: '-80px 0px -35% 0px' }
    )
    VISIBLE_NAV.forEach(({ href }) => {
      const el = document.getElementById(href.replace('#', ''))
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const toggleTheme = () => {
    playClick()
    setDarkMode((prev) => !prev)
    document.documentElement.classList.toggle('light-mode')
  }

  const toggleSound = () => {
    const next = !soundOn
    setSoundOn(next)
    setSoundEnabled(next)
  }

  return (
    <>
      <motion.header
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 pointer-events-none"
      >
        <nav
          className={cn(
            'pointer-events-auto mx-auto flex items-center justify-between gap-3 max-w-6xl px-3.5 sm:px-5 py-2.5 rounded-2xl transition-all duration-300',
            scrolled
              ? 'bg-[#0B0B0D]/85 backdrop-blur-2xl border border-white/10 shadow-[0_14px_50px_rgba(0,0,0,0.65)]'
              : 'bg-[#050505]/40 backdrop-blur-md border border-white/[0.06]'
          )}
        >
          {/* Brand */}
          <Link href="/" className="group flex items-center gap-2.5 shrink-0" data-cursor="HOME">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FF6B00] to-[#FBBF24] flex items-center justify-center shadow-[0_0_20px_rgba(255,107,0,0.35)] group-hover:scale-105 transition-transform">
              <Terminal className="w-4 h-4 text-[#050505]" />
            </div>
            <span className="font-grotesk font-bold text-sm sm:text-base tracking-tight text-white">
              <span className="text-[#FF6B00]">Ravi</span> Raj
            </span>
          </Link>

          {/* Desktop Dock Links with gliding layoutId indicator */}
          <div className="hidden lg:flex items-center gap-0.5 bg-white/[0.03] border border-white/[0.06] rounded-xl p-1">
            {VISIBLE_NAV.map(({ label, href }) => {
              const id = href.replace('#', '')
              const isActive = activeSection === id
              return (
                <a
                  key={href}
                  href={href}
                  onClick={() => setActiveSection(id)}
                  className={cn(
                    'relative px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap',
                    isActive ? 'text-[#050505]' : 'text-zinc-400 hover:text-white'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#FF6B00] to-[#FBBF24] shadow-[0_0_18px_rgba(255,107,0,0.4)]"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </a>
              )
            })}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onCommandPalette}
              title="Command Palette (Ctrl/Cmd + K)"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-zinc-400 hover:text-white hover:border-[#FF6B00]/40 transition-colors"
            >
              <Command className="w-3.5 h-3.5 text-[#FF6B00]" />
              <span>K</span>
            </button>

            <button
              onClick={toggleSound}
              title={soundOn ? 'Mute UI sounds' : 'Enable UI sounds'}
              aria-label={soundOn ? 'Mute UI sounds' : 'Enable UI sounds'}
              className={cn(
                'w-9 h-9 rounded-xl bg-white/[0.04] border flex items-center justify-center transition-colors',
                soundOn
                  ? 'border-[#FF6B00]/35 text-[#FF8A33] hover:border-[#FF6B00]'
                  : 'border-white/[0.08] text-zinc-500 hover:text-zinc-300'
              )}
            >
              {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <button
              onClick={toggleTheme}
              onMouseEnter={playHover}
              title="Toggle theme"
              aria-label="Toggle theme"
              className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-300 hover:text-[#FBBF24] hover:border-[#FF6B00]/40 transition-colors"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <Link
              href="/resume"
              data-cursor="OPEN"
              className="hidden sm:inline-flex btn-neon btn-neon-primary !py-2 !px-4 !text-xs !rounded-xl"
            >
              <FileText className="w-3.5 h-3.5" />
              Resume
            </Link>

            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="lg:hidden w-9 h-9 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-white"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Full-Screen Frosted Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 lg:hidden bg-[#050505]/95 backdrop-blur-2xl pt-24 px-6 pb-8 flex flex-col justify-between overflow-y-auto"
          >
            <div className="flex flex-col gap-2">
              {VISIBLE_NAV.map(({ label, href }, i) => {
                const isActive = activeSection === href.replace('#', '')
                return (
                  <motion.a
                    key={href}
                    href={href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'flex items-center justify-between px-4 py-3.5 rounded-2xl text-lg font-grotesk font-bold border transition-colors',
                      isActive
                        ? 'bg-[#FF6B00]/15 border-[#FF6B00]/40 text-[#FF8A33]'
                        : 'bg-white/[0.02] border-white/[0.06] text-zinc-200 hover:border-[#FF6B00]/30'
                    )}
                  >
                    <span>{label}</span>
                    <span className="text-xs font-mono text-zinc-500">0{i + 1}</span>
                  </motion.a>
                )
              })}
            </div>

            <div className="pt-6 space-y-3 border-t border-white/10">
              <Link
                href="/resume"
                onClick={() => setMobileOpen(false)}
                className="btn-neon btn-neon-primary w-full py-3.5"
              >
                <FileText className="w-4 h-4" />
                Open Resume Arena
              </Link>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setMobileOpen(false)
                    onCommandPalette?.()
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-mono text-zinc-300"
                >
                  ⌘K Quick Jump
                </button>
                <Link
                  href="/admin/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-mono text-zinc-300 text-center"
                >
                  Admin Core
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
