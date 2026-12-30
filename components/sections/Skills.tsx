'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { SKILLS_DATA, TECH_CATEGORIES } from '@/constants/data'
import { LayoutGrid, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import { playClick, playHover } from '@/lib/sound'

function SkillEnergyBar({
  name,
  proficiency,
  delay,
}: {
  name: string
  proficiency: number
  delay: number
}) {
  const { ref, inView } = useInView({ threshold: 0.25, triggerOnce: true })
  return (
    <div ref={ref} className="group">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm font-medium text-zinc-200 group-hover:text-white transition-colors">{name}</span>
        <span className="text-xs font-mono text-[#FBBF24] tabular-nums">{proficiency}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: proficiency / 100 } : {}}
          transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
          className="h-full origin-left rounded-full bg-gradient-to-r from-[#FF6B00] to-[#FBBF24]"
        />
      </div>
    </div>
  )
}

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [viewMode, setViewMode] = useState<'matrix' | 'cloud'>('matrix')

  const filtered =
    activeCategory === 'All'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((s) => s.category === activeCategory)

  const grouped = filtered.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = []
    acc[skill.category].push(skill)
    return acc
  }, {} as Record<string, typeof SKILLS_DATA>)

  return (
    <section id="skills" className="section-base relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[34rem] h-[22rem] bg-[#FF6B00]/6 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-10 sm:mb-14"
        >
          <div className="section-label justify-center">02 // ARSENAL</div>
          <h2 className="section-title text-[#F8FAFC]">
            Tech <span className="gradient-text">Constellation</span>
          </h2>
          <p className="section-subtitle mt-3">
            Full-stack architecture, agentic AI orchestration, databases, and cloud deployment tools.
          </p>
        </motion.div>

        {/* Controls Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-2 justify-center">
            {TECH_CATEGORIES.map((cat) => {
              const active = activeCategory === cat
              return (
                <button
                  key={cat}
                  onClick={() => {
                    playClick()
                    setActiveCategory(cat)
                  }}
                  onMouseEnter={playHover}
                  className={cn(
                    'relative px-3.5 py-1.5 rounded-xl text-xs font-mono transition-colors',
                    active ? 'text-[#050505]' : 'text-zinc-400 hover:text-white bg-white/[0.03] border border-white/[0.07]'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="skill-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#FF6B00] to-[#FBBF24]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              )
            })}
          </div>

          {/* View Mode Toggle */}
          <div className="inline-flex items-center p-1 rounded-xl bg-white/[0.04] border border-white/[0.08]">
            <button
              onClick={() => {
                playClick()
                setViewMode('matrix')
              }}
              className={cn(
                'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-colors',
                viewMode === 'matrix' ? 'bg-[#FF6B00]/20 text-[#FF8A33]' : 'text-zinc-400 hover:text-white'
              )}
            >
              <LayoutGrid className="w-3.5 h-3.5" /> Matrix
            </button>
            <button
              onClick={() => {
                playClick()
                setViewMode('cloud')
              }}
              className={cn(
                'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-colors',
                viewMode === 'cloud' ? 'bg-[#FBBF24]/20 text-[#FCD34D]' : 'text-zinc-400 hover:text-white'
              )}
            >
              <Sparkles className="w-3.5 h-3.5" /> Cloud
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {viewMode === 'matrix' ? (
            <motion.div
              key={`matrix-${activeCategory}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
            >
              {Object.entries(grouped).map(([category, items]) => (
                <div
                  key={category}
                  onMouseEnter={playHover}
                  className="spotlight-card p-6 space-y-4"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-white/[0.07]">
                    <h3 className="font-grotesk font-bold text-white">{category}</h3>
                    <span className="text-[11px] font-mono text-[#FF8A33]">{items.length}</span>
                  </div>
                  <div className="space-y-4">
                    {items.map((skill, idx) => (
                      <SkillEnergyBar
                        key={skill.name}
                        name={skill.name}
                        proficiency={skill.proficiency}
                        delay={idx * 0.06}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key={`cloud-${activeCategory}`}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              className="spotlight-card p-6 sm:p-10 flex flex-wrap gap-3 justify-center"
            >
              {filtered.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.025 }}
                  whileHover={{ scale: 1.08, y: -3 }}
                  onMouseEnter={playHover}
                  className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white/[0.04] border border-white/[0.09] hover:border-[#FF6B00]/50 hover:bg-[#FF6B00]/10 transition-colors cursor-default"
                >
                  <span className="w-2 h-2 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#FBBF24]" />
                  <span className="text-sm font-medium text-white">{skill.name}</span>
                  <span className="text-[10px] font-mono text-[#FBBF24]">{skill.proficiency}%</span>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
