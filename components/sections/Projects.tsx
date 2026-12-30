'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PROJECTS_DATA, PROJECT_CATEGORIES } from '@/constants/data'
import {
  Github,
  ExternalLink,
  Star,
  Download,
  X,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Globe,
  Smartphone,
  Gamepad2,
  Rocket,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { playClick, playHover, playOpen } from '@/lib/sound'

const CATEGORY_META: Record<string, { label: string; icon: React.ReactNode; accent: string; glow: string }> = {
  ai: {
    label: 'AI Systems',
    icon: <Cpu className="w-4 h-4" />,
    accent: 'text-[#FF8A33] border-[#FF6B00]/35 bg-[#FF6B00]/10',
    glow: 'from-[#FF6B00]/22 via-[#FBBF24]/8 to-transparent',
  },
  web: {
    label: 'Web Platform',
    icon: <Globe className="w-4 h-4" />,
    accent: 'text-[#FCD34D] border-[#FBBF24]/35 bg-[#FBBF24]/10',
    glow: 'from-[#FBBF24]/20 via-[#FF6B00]/8 to-transparent',
  },
  mobile: {
    label: 'Mobile App',
    icon: <Smartphone className="w-4 h-4" />,
    accent: 'text-[#34D399] border-[#10B981]/35 bg-[#10B981]/10',
    glow: 'from-[#10B981]/20 via-[#FF6B00]/6 to-transparent',
  },
  game: {
    label: 'Interactive Game',
    icon: <Gamepad2 className="w-4 h-4" />,
    accent: 'text-[#FDA4AF] border-[#FB7185]/35 bg-[#FB7185]/10',
    glow: 'from-[#FB7185]/20 via-[#FBBF24]/8 to-transparent',
  },
  startup: {
    label: 'Startup Product',
    icon: <Rocket className="w-4 h-4" />,
    accent: 'text-[#FDBA74] border-[#FF6B00]/35 bg-[#FF6B00]/10',
    glow: 'from-[#FF6B00]/24 via-[#FB7185]/8 to-transparent',
  },
}

function parseTech(raw: unknown): string[] {
  if (Array.isArray(raw)) return raw.map(String)
  if (typeof raw === 'string') {
    try {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed.map(String)
    } catch {
      return raw.split(',').map((s) => s.trim()).filter(Boolean)
    }
  }
  return []
}

export function ProjectsSection({ projects: initialProjects }: { projects?: any[] }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null)

  const projects = initialProjects && initialProjects.length > 0 ? initialProjects : PROJECTS_DATA
  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => String(p.category || '').toLowerCase() === activeCategory.toLowerCase())

  const selectedProject = selectedIdx !== null ? filtered[selectedIdx] : null

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (selectedIdx === null) return
      if (e.key === 'Escape') setSelectedIdx(null)
      if (e.key === 'ArrowRight') setSelectedIdx((prev) => (prev === null ? null : (prev + 1) % filtered.length))
      if (e.key === 'ArrowLeft')
        setSelectedIdx((prev) => (prev === null ? null : (prev - 1 + filtered.length) % filtered.length))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selectedIdx, filtered.length])

  const openDrawer = (index: number) => {
    playOpen()
    setSelectedIdx(index)
  }

  return (
    <section id="projects" className="section-base relative overflow-hidden">
      <div className="absolute inset-0 bg-cyber-grid bg-grid-md opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-10 sm:mb-14"
        >
          <div className="section-label justify-center">03 // FLAGSHIP LAB</div>
          <h2 className="section-title text-[#F8FAFC]">
            What I&apos;ve <span className="gradient-text">Engineered</span>
          </h2>
          <p className="section-subtitle mt-3">
            Production AI agents, automation systems, and full-stack platforms. Tap any system for its full dossier.
          </p>
        </motion.div>

        {/* Filter Bar with gliding layoutId indicator */}
        <div className="flex flex-wrap gap-2 justify-center mb-10 sm:mb-12">
          {PROJECT_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat
            return (
              <button
                key={cat}
                onClick={() => {
                  playClick()
                  setActiveCategory(cat)
                  setSelectedIdx(null)
                }}
                onMouseEnter={playHover}
                className={cn(
                  'relative px-4 py-2 rounded-xl text-xs sm:text-sm font-mono font-medium transition-colors',
                  isActive ? 'text-[#050505]' : 'text-zinc-400 hover:text-white bg-white/[0.03] border border-white/[0.07]'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#FF6B00] to-[#FBBF24] shadow-[0_0_20px_rgba(255,107,0,0.35)]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            )
          })}
        </div>

        {/* Asymmetric Bento Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
          >
            {filtered.map((project: any, index: number) => {
              const catKey = String(project.category || 'web').toLowerCase()
              const meta = CATEGORY_META[catKey] || CATEGORY_META.web
              const tech = parseTech(project.techStack)
              const isHeroTile = activeCategory === 'All' && index === 0

              return (
                <motion.article
                  key={`${project.slug}-${index}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ delay: Math.min(index * 0.05, 0.3), duration: 0.45 }}
                  onClick={() => openDrawer(index)}
                  onMouseEnter={playHover}
                  data-cursor="OPEN"
                  className={cn(
                    'spotlight-card group cursor-pointer flex flex-col justify-between p-6 sm:p-7 min-h-[250px]',
                    isHeroTile && 'md:col-span-2 lg:col-span-2'
                  )}
                >
                  {/* Procedural Solar Accent Header Wash */}
                  <div
                    className={cn(
                      'absolute top-0 left-0 right-0 h-28 bg-gradient-to-b opacity-70 group-hover:opacity-100 transition-opacity pointer-events-none',
                      meta.glow
                    )}
                  />

                  <div className="relative z-10">
                    {/* Top Row */}
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={cn('inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-mono', meta.accent)}>
                          {meta.icon}
                          {meta.label}
                        </span>
                        {project.featured && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FBBF24]/12 border border-[#FBBF24]/35 text-[#FCD34D] text-[10px] font-mono uppercase tracking-wider">
                            <Star className="w-3 h-3 fill-current" /> Flagship
                          </span>
                        )}
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#10B981]/12 border border-[#10B981]/30 text-[#34D399] text-[10px] font-mono uppercase">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                        {project.status || 'live'}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <div className="flex items-start justify-between gap-3 mb-2.5">
                      <h3 className={cn('font-grotesk font-bold text-white group-hover:text-[#FF8A33] transition-colors', isHeroTile ? 'text-2xl sm:text-3xl' : 'text-xl')}>
                        {project.title}
                      </h3>
                      <ArrowUpRight className="w-5 h-5 text-zinc-500 group-hover:text-[#FBBF24] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1" />
                    </div>
                    <p className={cn('text-zinc-400 leading-relaxed mb-6', isHeroTile ? 'text-sm sm:text-base max-w-2xl' : 'text-sm line-clamp-3')}>
                      {project.description}
                    </p>
                  </div>

                  {/* Bottom Row: Tech Chips + Links */}
                  <div className="relative z-10 mt-auto space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {tech.slice(0, isHeroTile ? 6 : 4).map((t) => (
                        <span key={t} className="tech-badge">
                          {t}
                        </span>
                      ))}
                      {tech.length > (isHeroTile ? 6 : 4) && (
                        <span className="px-2 py-1 rounded-md text-[10px] font-mono text-zinc-500 bg-white/[0.03] border border-white/[0.06]">
                          +{tech.length - (isHeroTile ? 6 : 4)}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-white/[0.06]">
                      <div className="flex items-center gap-4">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => {
                              e.stopPropagation()
                              playClick()
                            }}
                            className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
                          >
                            <Github className="w-3.5 h-3.5" /> Code
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => {
                              e.stopPropagation()
                              playClick()
                            }}
                            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#FF8A33] hover:text-[#FBBF24] transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5" /> Live
                          </a>
                        )}
                        {project.apkUrl && (
                          <a
                            href={project.apkUrl}
                            download
                            onClick={(e) => {
                              e.stopPropagation()
                              playClick()
                            }}
                            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#FCD34D] hover:text-white transition-colors"
                          >
                            <Download className="w-3.5 h-3.5" /> APK
                          </a>
                        )}
                      </div>
                      <span className="text-[10px] font-mono text-zinc-500 group-hover:text-[#FF8A33] transition-colors uppercase tracking-wider">
                        Dossier →
                      </span>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide-Over Case Study Drawer */}
      <AnimatePresence>
        {selectedProject && selectedIdx !== null && (
          <div className="fixed inset-0 z-[110] flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedIdx(null)}
              className="absolute inset-0 bg-black/75 backdrop-blur-md"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              className="relative w-full max-w-xl bg-[#0B0B0D] border-l border-[#FF6B00]/25 h-full overflow-y-auto p-6 sm:p-9 shadow-[-24px_0_80px_rgba(0,0,0,0.75)] flex flex-col"
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/[0.08] mb-6">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      playClick()
                      setSelectedIdx((selectedIdx - 1 + filtered.length) % filtered.length)
                    }}
                    className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-zinc-300 hover:border-[#FF6B00]/40 hover:text-white transition-colors"
                    aria-label="Previous project"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      playClick()
                      setSelectedIdx((selectedIdx + 1) % filtered.length)
                    }}
                    className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-zinc-300 hover:border-[#FF6B00]/40 hover:text-white transition-colors"
                    aria-label="Next project"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <span className="text-[11px] font-mono text-zinc-500 ml-1 tabular-nums">
                    {String(selectedIdx + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')}
                  </span>
                </div>
                <button
                  onClick={() => {
                    playClick()
                    setSelectedIdx(null)
                  }}
                  className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-zinc-300 hover:border-[#FB7185]/50 hover:text-[#FB7185] transition-colors"
                  aria-label="Close dossier"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Dossier Body */}
              <div className="space-y-6 flex-1">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    {selectedProject.featured && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FBBF24]/15 border border-[#FBBF24]/35 text-[#FCD34D] text-[10px] font-mono uppercase">
                        <Star className="w-3 h-3 fill-current" /> Flagship
                      </span>
                    )}
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#FF8A33]">
                      {selectedProject.category}
                    </span>
                  </div>
                  <h2 className="font-grotesk font-black text-3xl sm:text-4xl text-white leading-tight mb-3">
                    {selectedProject.title}
                  </h2>
                  <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white/[0.025] border border-white/[0.07]">
                  <div className="text-[11px] font-mono uppercase tracking-widest text-[#FBBF24] mb-2.5">
                    {'// Architecture & Overview'}
                  </div>
                  <p className="text-zinc-400 text-sm leading-relaxed whitespace-pre-line">
                    {selectedProject.longDesc || selectedProject.description}
                  </p>
                </div>

                <div>
                  <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 mb-3">
                    {'// Tech Stack'}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {parseTech(selectedProject.techStack).map((t) => (
                      <span key={t} className="tech-badge !text-xs !py-1.5 !px-3">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 mt-8 border-t border-white/[0.08] flex flex-wrap gap-3">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={playClick}
                    className="btn-neon btn-neon-primary flex-1 py-3"
                  >
                    <ExternalLink className="w-4 h-4" /> Launch Live
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={playClick}
                    className="btn-neon btn-neon-outline flex-1 py-3"
                  >
                    <Github className="w-4 h-4" /> Source Code
                  </a>
                )}
                {selectedProject.apkUrl && (
                  <a
                    href={selectedProject.apkUrl}
                    download
                    onClick={playClick}
                    className="btn-neon btn-neon-outline w-full py-3"
                  >
                    <Download className="w-4 h-4" /> Download Android APK
                  </a>
                )}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
