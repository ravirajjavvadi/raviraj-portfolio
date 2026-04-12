'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { PROJECTS_DATA, PROJECT_CATEGORIES } from '@/constants/data'
import { Github, ExternalLink, Star, Download } from 'lucide-react'
import { cn } from '@/lib/utils'

const CATEGORY_EMOJI: Record<string, string> = {
  All: '🚀', Web: '🌐', AI: '🤖', Mobile: '📱', Game: '🎮', Startup: '🏢'
}

function ProjectCard({ project, index }: { project: any; index: number }) {
  const [flipped, setFlipped] = useState(false)
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  let techStack = []
  try {
    techStack = typeof project.techStack === 'string' ? JSON.parse(project.techStack) : (project.techStack || [])
  } catch (e) {
    console.error('Failed to parse techStack:', e)
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: (index % 3) * 0.1, duration: 0.6 }}
      className="group"
      style={{ perspective: '1000px' }}
    >
      <div
        className={cn(
          'relative transition-transform duration-700 transform-gpu cursor-pointer',
          flipped ? '[transform:rotateY(180deg)]' : ''
        )}
        style={{ transformStyle: 'preserve-3d' }}
        onClick={() => setFlipped(!flipped)}
      >
        {/* Front */}
        <div
          className="glass-card border border-white/5 rounded-2xl p-6 backface-hidden hover:border-neon-cyan/20 hover:shadow-card-hover transition-all duration-300"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{CATEGORY_EMOJI[project.category] || '🚀'}</span>
              <div>
                {project.featured && (
                  <div className="flex items-center gap-1 text-xs text-neon-cyan font-mono mb-1">
                    <Star className="w-3 h-3 fill-current" /> Featured
                  </div>
                )}
                <h3 className="font-grotesk font-bold text-white group-hover:text-neon-cyan transition-colors">
                  {project.title}
                </h3>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-full text-xs bg-neon-green/10 text-neon-green border border-neon-green/20">
              {project.status}
            </span>
          </div>

          <p className="text-text-secondary text-sm leading-relaxed mb-5">{project.description}</p>

          <div className="flex flex-wrap gap-1.5 mb-5">
            {techStack.slice(0, 5).map((tech: string) => (
              <span key={tech} className="tech-badge">{tech}</span>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-1.5 text-xs text-text-muted hover:text-neon-cyan transition-colors"
                >
                  <Github className="w-3 h-3" /> Code
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-1.5 text-xs text-text-muted hover:text-neon-cyan transition-colors"
                >
                  <ExternalLink className="w-3 h-3" /> Live
                </a>
              )}
              {('apkUrl' in project) && project.apkUrl && (
                <a
                  href={project.apkUrl as string}
                  download
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-1.5 text-xs text-neon-purple hover:text-neon-cyan transition-colors"
                >
                  <Download className="w-3 h-3" /> APK
                </a>
              )}
            </div>
            <span className="text-xs text-text-muted font-mono">Click to flip →</span>
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 glass-card border border-neon-purple/20 rounded-2xl p-6 backface-hidden bg-bg-card"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <h3 className="font-grotesk font-bold text-neon-purple mb-3">{project.title}</h3>
          <p className="text-text-secondary text-sm leading-relaxed mb-4">{project.longDesc || project.description}</p>
          <div className="mt-auto">
            <p className="text-xs text-text-muted font-mono mb-2">{`// Full Stack:`}</p>
            <div className="flex flex-wrap gap-1.5">
              {techStack.map((tech: string) => (
                <span key={tech} className="tech-badge" style={{ borderColor: 'rgba(124,58,237,0.3)', color: '#7C3AED' }}>{tech}</span>
              ))}
            </div>
          </div>
          <div className="mt-4 text-xs text-text-muted font-mono text-right">← Click to flip back</div>
        </div>
      </div>
    </motion.div>
  )
}

export function ProjectsSection({ projects: initialProjects }: { projects?: any[] }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const projects = initialProjects || PROJECTS_DATA

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category.toLowerCase() === activeCategory.toLowerCase())

  return (
    <section id="projects" className="section-base relative">
      <div className="absolute inset-0 bg-cyber-grid bg-grid-md opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="section-label justify-center">03 // PROJECTS</div>
          <h2 className="section-title">
            What I&apos;ve <span className="gradient-text">Built</span>
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Real-world solutions — from AI assistants to emergency systems. Click a card to flip it.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-2 justify-center mb-12"
        >
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200',
                activeCategory === cat
                  ? 'bg-neon-cyan/10 border border-neon-cyan/40 text-neon-cyan'
                  : 'glass-card border border-white/5 text-text-muted hover:text-white'
              )}
            >
              <span>{CATEGORY_EMOJI[cat] || '⚡'}</span>
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Featured Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 glass-card border border-neon-cyan/10 rounded-2xl p-6"
        >
          <div className="flex items-center gap-2 text-sm text-neon-cyan font-mono mb-2">
            <Star className="w-4 h-4 fill-current" />
            FLAGSHIP PROJECTS
          </div>
          <div className="flex flex-wrap gap-3">
            {projects.filter((p: any) => p.featured).map((p: any) => (
              <span key={p.slug} className="tech-badge text-xs">{p.title}</span>
            ))}
          </div>
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
