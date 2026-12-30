'use client'

import { motion } from 'framer-motion'
import { ACHIEVEMENTS_DATA } from '@/constants/data'
import { Trophy } from 'lucide-react'
import { playHover } from '@/lib/sound'

const BADGE_LABEL: Record<string, string> = {
  hackathon: 'HACKATHON',
  opensource: 'OPEN SOURCE',
  presentation: 'DEMO',
}

export function AchievementsSection() {
  return (
    <section id="achievements" className="section-base relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[36rem] h-[20rem] bg-[#FBBF24]/6 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="section-label justify-center">05 // RECOGNITION</div>
          <h2 className="section-title text-[#F8FAFC]">
            Honors & <span className="gradient-text">Trophies</span>
          </h2>
          <p className="section-subtitle mt-3">
            Battle-tested in 24-hour hackathons, open-source sprints, and technical showcases.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {ACHIEVEMENTS_DATA.map((ach, i) => (
            <motion.div
              key={ach.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
              whileHover={{ y: -6 }}
              onMouseEnter={playHover}
              className="spotlight-card group p-6 text-center relative overflow-hidden"
            >
              {/* Diagonal holographic foil sheen sweep on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                <div className="absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-[#FBBF24]/15 to-transparent group-hover:animate-[foilSheen_0.9s_ease_forwards]" />
              </div>

              <div className="relative z-10 flex flex-col items-center h-full">
                <span className="text-[10px] font-mono tracking-[0.2em] uppercase px-2.5 py-0.5 rounded-full bg-[#FBBF24]/12 border border-[#FBBF24]/30 text-[#FCD34D] mb-5">
                  {BADGE_LABEL[ach.category] || 'AWARD'}
                </span>

                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FF6B00]/18 to-[#FBBF24]/10 border border-[#FF6B00]/30 flex items-center justify-center text-3xl mb-5 group-hover:scale-110 transition-transform">
                  {ach.icon || <Trophy className="w-7 h-7 text-[#FBBF24]" />}
                </div>

                <h3 className="font-grotesk font-bold text-white text-base mb-2 leading-snug">
                  {ach.title}
                </h3>
                <p className="text-[#FF8A33] text-xs font-mono mb-3">{ach.issuer}</p>
                <p className="text-zinc-400 text-xs leading-relaxed mb-5">{ach.description}</p>

                <div className="mt-auto w-full pt-3 border-t border-white/[0.06] text-[10px] font-mono text-zinc-500 tracking-[0.2em]">
                  {ach.date}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
