'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { SKILLS_DATA, TECH_CATEGORIES } from '@/constants/data'
import { cn } from '@/lib/utils'

const CATEGORY_ICONS: Record<string, string> = {
  All: '⚡', Frontend: '🎨', Backend: '⚙️', 'AI/ML': '🤖', Databases: '🗄️', DevOps: '☁️', Tools: '🔧'
}

function SkillBar({ name, proficiency, color, delay }: { name: string; proficiency: number; color: string; delay: number }) {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })
  return (
    <div ref={ref} className="mb-4">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm font-medium text-text-primary">{name}</span>
        <span className="text-xs font-mono" style={{ color }}>{proficiency}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${proficiency}%` } : {}}
          transition={{ duration: 1.2, delay, ease: [0.4, 0, 0.2, 1] }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}88)`, boxShadow: `0 0 8px ${color}55` }}
        />
      </div>
    </div>
  )
}

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState('All')
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  const filtered = activeCategory === 'All'
    ? SKILLS_DATA
    : SKILLS_DATA.filter(s => s.category === activeCategory)

  const grouped = filtered.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = []
    acc[skill.category].push(skill)
    return acc
  }, {} as Record<string, typeof SKILLS_DATA>)

  return (
    <section id="skills" className="section-base relative">
      <div className="absolute inset-0 bg-gradient-radial from-neon-purple/5 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="section-label justify-center">02 // SKILLS & TECH</div>
          <h2 className="section-title">
            The <span className="gradient-text">Tech Arsenal</span>
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Every tool, every technology — chosen with purpose and wielded with precision.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-2 justify-center mb-12"
        >
          {Object.keys(CATEGORY_ICONS).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                'flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                activeCategory === cat
                  ? 'bg-neon-cyan/10 border border-neon-cyan/40 text-neon-cyan shadow-neon-cyan'
                  : 'glass-card border border-white/5 text-text-muted hover:text-text-primary hover:border-white/20'
              )}
            >
              <span>{CATEGORY_ICONS[cat]}</span>
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {Object.entries(grouped).map(([category, skills], ci) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: ci * 0.1, duration: 0.5 }}
              className="glass-card border border-white/5 rounded-2xl p-6 hover:border-neon-cyan/15 transition-all duration-300"
            >
              <div className="flex items-center gap-2 mb-5">
                <span className="text-lg">{CATEGORY_ICONS[category] || '⚡'}</span>
                <h3 className="font-grotesk font-semibold text-white text-sm">{category}</h3>
                <span className="ml-auto text-xs font-mono text-text-muted">{skills.length} skills</span>
              </div>
              {skills.map((skill, i) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  proficiency={skill.proficiency}
                  color={skill.color}
                  delay={i * 0.08}
                />
              ))}
            </motion.div>
          ))}
        </div>

        {/* Skill Tags Cloud */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 text-center"
        >
          <p className="text-text-muted text-sm mb-6 font-mono">{`// Also experienced with`}</p>
          <div className="flex flex-wrap gap-2 justify-center max-w-3xl mx-auto">
            {['REST APIs', 'GraphQL', 'WebSockets', 'Docker', 'Linux', 'Express.js', 'Kotlin', 'Capacitor', 'Three.js', 'Framer Motion', 'Prisma', 'JWT', 'OAuth', 'Cloudinary', 'PWA'].map((tag) => (
              <span key={tag} className="skill-tag">{tag}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
