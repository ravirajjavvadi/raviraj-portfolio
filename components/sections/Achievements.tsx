'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { ACHIEVEMENTS_DATA } from '@/constants/data'

export function AchievementsSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="achievements" className="section-base relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[400px] bg-neon-pink/5 rounded-[100%] blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="section-label justify-center">05 // RECOGNITION</div>
          <h2 className="section-title">
            Honors & <span className="gradient-text-purple-pink">Achievements</span>
          </h2>
        </motion.div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACHIEVEMENTS_DATA.map((ach, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, type: 'spring', stiffness: 100 }}
              className="glass-card border border-white/5 rounded-2xl p-6 text-center group hover:border-neon-pink/30 hover:bg-neon-pink/5 transition-all duration-300"
            >
              <div className="w-16 h-16 mx-auto rounded-full glass-card border border-white/10 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(255,46,99,0.3)] transition-all">
                {ach.icon}
              </div>
              <h3 className="font-grotesk font-bold text-white mb-2 leading-tight">{ach.title}</h3>
              <p className="text-neon-pink text-xs font-mono mb-3">{ach.issuer}</p>
              <p className="text-text-muted text-xs leading-relaxed">{ach.description}</p>
              
              <div className="w-8 h-px bg-white/20 mx-auto mt-4 group-hover:w-full group-hover:bg-neon-pink/50 transition-all duration-300" />
              <div className="text-[10px] text-text-muted font-mono mt-4 tracking-widest">{ach.date}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
