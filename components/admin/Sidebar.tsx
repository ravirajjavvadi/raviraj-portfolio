'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  FileCode2,
  BookOpen,
  Settings as SettingsIcon,
  LogOut,
  Menu,
  X,
  ExternalLink,
  Terminal,
  Activity,
} from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { playClick } from '@/lib/sound'

const LINKS = [
  { href: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/admin/projects', icon: FileCode2, label: 'Projects' },
  { href: '/admin/blog', icon: BookOpen, label: 'Blog' },
  { href: '/admin/settings', icon: SettingsIcon, label: 'Settings' },
]

export function Sidebar() {
  const currentPath = usePathname() || ''
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dbStatus, setDbStatus] = useState<{ ok: boolean; latencyMs?: number } | null>(null)

  useEffect(() => {
    fetch('/api/health')
      .then((r) => r.json())
      .then((d) => setDbStatus({ ok: Boolean(d.ok), latencyMs: d.latencyMs }))
      .catch(() => setDbStatus({ ok: false }))
  }, [])

  const NavContent = (
    <div className="flex flex-col h-full">
      {/* Brand */}
      <div className="p-5 border-b border-white/[0.07] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FF6B00] to-[#FBBF24] flex items-center justify-center shadow-[0_0_20px_rgba(255,107,0,0.35)]">
            <Terminal className="w-4 h-4 text-[#050505]" />
          </div>
          <div>
            <h2 className="font-grotesk font-bold text-white text-base leading-tight">JR Mission</h2>
            <p className="text-[10px] font-mono text-[#FF8A33] uppercase tracking-widest">Control Core</p>
          </div>
        </div>
        <button
          onClick={() => setMobileOpen(false)}
          className="lg:hidden w-8 h-8 rounded-lg bg-white/[0.05] flex items-center justify-center text-zinc-400 hover:text-white"
          aria-label="Close sidebar"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Live DB Health Badge */}
      <div className="mx-4 mt-4 px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.07] flex items-center justify-between">
        <div className="flex items-center gap-2 text-[11px] font-mono">
          <Activity className={`w-3.5 h-3.5 ${dbStatus?.ok ? 'text-[#10B981]' : dbStatus === null ? 'text-zinc-500' : 'text-[#FB7185]'}`} />
          <span className={dbStatus?.ok ? 'text-[#34D399]' : dbStatus === null ? 'text-zinc-400' : 'text-[#FB7185]'}>
            {dbStatus === null ? 'Checking DB...' : dbStatus.ok ? 'DB Synced' : 'DB Offline'}
          </span>
        </div>
        {dbStatus?.latencyMs !== undefined && (
          <span className="text-[10px] font-mono text-zinc-500 tabular-nums">{dbStatus.latencyMs}ms</span>
        )}
      </div>

      {/* Nav Links */}
      <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
        <div className="text-[10px] font-mono text-zinc-500 mb-3 px-2 uppercase tracking-[0.2em]">
          Navigation
        </div>
        {LINKS.map((link) => {
          const active = currentPath.startsWith(link.href)
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => {
                playClick()
                setMobileOpen(false)
              }}
              className={`admin-nav-link ${active ? 'active' : ''}`}
            >
              {active && (
                <motion.span
                  layoutId="admin-active-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute left-0 top-2 bottom-2 w-[3px] rounded-full bg-gradient-to-b from-[#FF6B00] to-[#FBBF24]"
                />
              )}
              <link.icon className="w-4 h-4 shrink-0" />
              <span>{link.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* Footer Actions */}
      <div className="p-4 border-t border-white/[0.07] space-y-1.5">
        <Link
          href="/"
          className="admin-nav-link text-zinc-300 hover:text-[#FBBF24]"
        >
          <ExternalLink className="w-4 h-4 shrink-0" />
          <span>View Live Site</span>
        </Link>
        <Link
          href="/api/auth/signout"
          className="admin-nav-link text-[#FB7185] hover:bg-[#FB7185]/10 hover:text-[#FDA4AF]"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Logout</span>
        </Link>
      </div>
    </div>
  )

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 h-14 px-4 flex items-center justify-between bg-[#08080A]/90 backdrop-blur-2xl border-b border-white/[0.07]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FF6B00] to-[#FBBF24] flex items-center justify-center">
            <Terminal className="w-3.5 h-3.5 text-[#050505]" />
          </div>
          <span className="font-grotesk font-bold text-white text-sm">JR Mission</span>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${dbStatus?.ok ? 'bg-[#10B981]' : 'bg-[#FB7185]'}`}
            title={dbStatus?.ok ? 'DB Synced' : 'DB Offline'}
          />
          <button
            onClick={() => setMobileOpen(true)}
            className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-white"
            aria-label="Open menu"
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Desktop Fixed Rail */}
      <aside className="hidden lg:flex w-64 h-screen fixed left-0 top-0 admin-sidebar flex-col z-40">
        {NavContent}
      </aside>

      {/* Mobile Slide-Out Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 36 }}
              className="relative w-72 max-w-[82vw] h-full admin-sidebar z-10"
            >
              {NavContent}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
