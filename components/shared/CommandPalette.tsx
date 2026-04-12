'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Home, User, Code, Briefcase, Award, Mail, ChevronRight, X, Command } from 'lucide-react'
import { useRouter } from 'next/navigation'

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const router = useRouter()

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setIsOpen((open) => !open)
      }
      if (e.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener('keydown', down)
    return () => document.removeEventListener('keydown', down)
  }, [])

  const actions = [
    { id: 'hero', name: 'Home', icon: Home, section: 'hero' },
    { id: 'about', name: 'About & Bio', icon: User, section: 'about' },
    { id: 'skills', name: 'Tech Stack', icon: Code, section: 'skills' },
    { id: 'projects', name: 'Projects', icon: Briefcase, section: 'projects' },
    { id: 'experience', name: 'Experience', icon: Briefcase, section: 'experience' },
    { id: 'achievements', name: 'Achievements', icon: Award, section: 'achievements' },
    { id: 'contact', name: 'Contact', icon: Mail, section: 'contact' },
    { id: 'admin', name: 'Admin Dashboard', icon: Command, route: '/admin/login' },
  ]

  const filteredActions = actions.filter((action) =>
    action.name.toLowerCase().includes(query.toLowerCase())
  )

  const handleSelect = (action: typeof actions[0]) => {
    setIsOpen(false)
    setQuery('')
    if (action.route) {
      router.push(action.route)
    } else if (action.section) {
      const el = document.getElementById(action.section)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />
          <div className="fixed inset-0 flex items-start justify-center pt-[20vh] z-[101] pointer-events-none p-4 w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="w-full max-w-2xl bg-bg/95 border border-white/10 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden pointer-events-auto"
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink" />

              <div className="flex items-center gap-3 px-4 py-4 border-b border-white/5">
                <Search className="w-5 h-5 text-neon-cyan" />
                <input
                  autoFocus
                  placeholder="Type a command or search..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none text-white placeholder:text-text-muted text-lg font-mono"
                />
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded-md hover:bg-white/5 text-text-muted"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="max-h-[60vh] overflow-y-auto p-2">
                {filteredActions.length === 0 ? (
                  <div className="px-4 py-8 text-center text-text-muted font-mono">
                    No results found for &quot;{query}&quot;
                  </div>
                ) : (
                  <div className="space-y-1">
                    <div className="px-3 py-2 text-xs font-mono text-text-muted uppercase tracking-widest">
                      Suggestions
                    </div>
                    {filteredActions.map((action, i) => (
                      <button
                        key={action.id}
                        onClick={() => handleSelect(action)}
                        className="w-full flex items-center justify-between px-3 py-3 rounded-xl hover:bg-white/5 transition-colors group text-left"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-bg border border-white/5 flex items-center justify-center group-hover:border-neon-cyan/50 group-hover:bg-neon-cyan/10 transition-all">
                            <action.icon className="w-4 h-4 text-text-muted group-hover:text-neon-cyan transition-colors" />
                          </div>
                          <span className="text-sm font-medium text-text-secondary group-hover:text-white transition-colors">
                            {action.name}
                          </span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-text-muted opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="px-4 py-3 border-t border-white/5 bg-bg-card flex items-center gap-4 text-xs font-mono text-text-muted">
                <div className="flex items-center gap-1">
                  <kbd className="px-2 py-1 rounded bg-white/5 border border-white/10 font-bold font-sans">↑</kbd>
                  <kbd className="px-2 py-1 rounded bg-white/5 border border-white/10 font-bold font-sans">↓</kbd>
                  <span className="ml-1">to navigate</span>
                </div>
                <div className="flex items-center gap-1">
                  <kbd className="px-2 py-1 rounded bg-white/5 border border-white/10 font-bold font-sans">↵</kbd>
                  <span className="ml-1">to select</span>
                </div>
                <div className="flex items-center gap-1 ml-auto">
                  <kbd className="px-2 py-1 rounded bg-white/5 border border-white/10 font-bold font-sans">esc</kbd>
                  <span className="ml-1">to close</span>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
