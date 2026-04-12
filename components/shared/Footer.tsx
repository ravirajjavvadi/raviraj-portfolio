'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Terminal, Heart } from 'lucide-react'
import { SOCIAL_LINKS, NAV_LINKS } from '@/constants/data'
import { useEffect, useState } from 'react'

export function Footer() {
  const [visitors, setVisitors] = useState<number>(0)
  const [year] = useState(new Date().getFullYear())

  useEffect(() => {
    fetch('/api/analytics').then(r => r.json()).then(d => setVisitors(d.count || 0)).catch(() => {})
  }, [])

  return (
    <footer className="relative bg-bg-secondary border-t border-white/5 overflow-hidden">
      {/* Neon line top */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-neon-cyan/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center">
                <Terminal className="w-4 h-4 text-black" />
              </div>
              <span className="font-grotesk font-bold text-lg">
                <span className="neon-text-cyan">Ravi</span>
                <span className="text-white"> Raj</span>
              </span>
            </Link>
            <p className="text-text-muted text-sm leading-relaxed max-w-xs">
              AI-Powered Full Stack Developer. Building intelligent solutions that define the future.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {[
                { icon: <Github className="w-4 h-4" />, url: 'https://github.com/ravirajjavvadi' },
                { icon: <Linkedin className="w-4 h-4" />, url: 'https://linkedin.com/in/raviraj-javvadi512' },
                { icon: <Mail className="w-4 h-4" />, url: 'mailto:ravirajjavvadi@gmail.com' },
              ].map(({ icon, url }, i) => (
                <a
                  key={i}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-text-muted hover:text-neon-cyan hover:border-neon-cyan/30 transition-all duration-200"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-grotesk font-semibold text-text-primary mb-4 text-sm uppercase tracking-widest">Navigation</h3>
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  className="text-text-muted text-sm hover:text-neon-cyan transition-colors duration-200"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-grotesk font-semibold text-text-primary mb-4 text-sm uppercase tracking-widest">Contact</h3>
            <div className="space-y-2 text-sm text-text-muted">
              <p>📧 ravirajjavvadi@gmail.com</p>
              <p>📱 +91 70360 86849</p>
              <p>📍 Hyderabad, Telangana, India</p>
              <p>🏢 JR Tech Solutions</p>
            </div>
            {visitors > 0 && (
              <div className="mt-6 inline-flex items-center gap-2 px-3 py-2 rounded-lg glass-card text-xs text-text-muted">
                <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                {visitors.toLocaleString()} total visitors
              </div>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-text-muted text-xs">
          <p>© {year} Javvadi Ravi Raj. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/admin/login" className="hover:text-neon-cyan transition-colors">Admin Terminal</Link>
            <div className="w-px h-3 bg-white/10" />
            <p className="flex items-center gap-1.5 font-mono">
              Built with <Heart className="w-3 h-3 text-neon-pink fill-current" /> by Ravi Raj ·{' '}
              <span className="text-neon-cyan">JR Tech Solutions</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
