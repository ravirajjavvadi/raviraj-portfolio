'use client'

import { LayoutDashboard, Users, FileCode2, Image, MessageSquare, Settings as SettingsIcon, LogOut } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const LINKS = [
  { href: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/admin/projects', icon: FileCode2, label: 'Projects' },
  { href: '/admin/skills', icon: Zap, label: 'Skills' },
  { href: '/admin/blog', icon: Image, label: 'Blog' },
  { href: '/admin/messages', icon: MessageSquare, label: 'Messages' },
  { href: '/admin/settings', icon: SettingsIcon, label: 'Settings' },
]

export function Sidebar() {
  const currentPath = usePathname() || ''

  return (
    <aside className="w-64 h-screen fixed left-0 top-0 admin-sidebar flex flex-col z-50">
      <div className="p-6 border-b border-white/5 space-y-1">
        <h2 className="font-grotesk font-bold text-white text-xl">JR Admin</h2>
        <p className="text-xs font-mono text-neon-cyan">v1.0.0 — Secured</p>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        <div className="text-xs font-mono text-text-muted mb-4 px-2 uppercase tracking-widest">Main Menu</div>
        {LINKS.map(link => (
          <Link
            key={link.href}
            href={link.href}
            className={`admin-nav-link ${currentPath.startsWith(link.href) ? 'active' : ''}`}
          >
            <link.icon className="w-4 h-4" />
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-white/5">
        <Link href="/api/auth/signout" className="admin-nav-link text-neon-pink hover:text-neon-pink hover:bg-neon-pink/10 hover:border-neon-pink">
          <LogOut className="w-4 h-4" />
          Logout
        </Link>
      </div>
    </aside>
  )
}

function Zap(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  )
}
