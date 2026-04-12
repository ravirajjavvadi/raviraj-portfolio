'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { EXPERIENCE_TIMELINE } from '@/constants/data'
import { Briefcase, GraduationCap, Award, Star } from 'lucide-react'

const ICON_MAP: Record<string, React.ReactNode> = {
  work: <Briefcase className="w-5 h-5 text-neon-cyan" />,
  education: <GraduationCap className="w-5 h-5 text-neon-purple" />,
  achievement: <Award className="w-5 h-5 text-neon-pink" />,
}

function TimelineItem({ item, index }: { item: typeof EXPERIENCE_TIMELINE[0]; index: number }) {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <div ref={ref} className="relative pl-10 md:pl-24 py-6 group">
      {/* Connector Line */}
      <div className="absolute left-6 md:left-[50px] top-10 bottom-[-24px] w-px bg-white/10 group-last:bg-transparent transition-colors group-hover:bg-neon-cyan/50" />
      
      {/* Timeline Node */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={inView ? { scale: 1, opacity: 1 } : {}}
        transition={{ delay: index * 0.1, duration: 0.4, type: 'spring' }}
        className={`absolute left-0 md:left-[26px] top-6 w-12 h-12 rounded-full border-2 flex items-center justify-center z-10 transition-all duration-300 ${
          item.current
            ? 'glass-card border-neon-cyan bg-bg shadow-[0_0_15px_rgba(0,245,255,0.3)]'
            : 'bg-bg-card border-white/10 group-hover:border-neon-cyan/50 group-hover:bg-neon-cyan/10'
        }`}
      >
        {item.current ? (
          <div className="relative">
            <Star className="w-5 h-5 text-neon-cyan fill-current" />
            <motion.div
              className="absolute -inset-2 border-2 border-neon-cyan rounded-full"
              animate={{ scale: [1, 1.5], opacity: [1, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        ) : (
          ICON_MAP[item.type] || <Briefcase className="w-5 h-5 text-text-muted" />
        )}
      </motion.div>

      {/* Date badge (Desktop) */}
      <div className="hidden md:block absolute left-[-160px] top-8 w-[140px] text-right">
        <span className={`text-xs font-mono px-3 py-1 rounded-full border ${
          item.current 
            ? 'border-neon-cyan/40 bg-neon-cyan/10 text-neon-cyan' 
            : 'border-white/10 text-text-muted group-hover:border-white/30 group-hover:text-text-primary'
        } transition-all`}>
          {item.period}
        </span>
      </div>

      {/* Content Card */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ delay: index * 0.1 + 0.2, duration: 0.5 }}
        className="glass-card border border-white/5 rounded-2xl p-6 group-hover:border-white/15 transition-all duration-300 relative overflow-hidden"
      >
        {/* Hover glow effect */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-neon-cyan/5 blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

        <div className="md:hidden mb-3">
          <span className={`text-[10px] font-mono px-2 py-0.5 rounded-sm border ${
            item.current ? 'border-neon-cyan/40 bg-neon-cyan/10 text-neon-cyan' : 'border-white/10 text-text-muted'
          }`}>
            {item.period}
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-3">
          <div>
            <h3 className="font-grotesk font-bold text-white text-lg tracking-wide group-hover:text-neon-cyan transition-colors">
              {item.title}
            </h3>
            <p className="font-mono text-xs text-text-secondary mt-1">{item.company}</p>
          </div>
          {item.current && (
            <span className="shrink-0 text-[10px] uppercase tracking-widest text-neon-green bg-neon-green/10 border border-neon-green/20 px-2 py-1 rounded-sm w-fit h-fit">
              Present
            </span>
          )}
        </div>
        
        <p className="text-text-muted text-sm leading-relaxed max-w-2xl">{item.description}</p>
      </motion.div>
    </div>
  )
}

export function ExperienceSection() {
  return (
    <section id="experience" className="section-base relative">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="section-label">04 // EXPERIENCE</div>
          <h2 className="section-title">
            The <span className="gradient-text text-left">Journey</span>
          </h2>
          <p className="section-subtitle mt-4 mx-0 max-w-xl">
            A continuous path of learning, building, and pushing boundaries in software engineering.
          </p>
        </motion.div>

        <div className="relative">
          {EXPERIENCE_TIMELINE.map((item, i) => (
            <TimelineItem key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
