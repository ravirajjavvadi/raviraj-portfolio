'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { EXPERIENCE_TIMELINE } from '@/constants/data'
import { Briefcase, GraduationCap, Award, Sparkles } from 'lucide-react'
import { playHover } from '@/lib/sound'

const ICON_MAP: Record<string, React.ReactNode> = {
  work: <Briefcase className="w-4 h-4 text-[#FF8A33]" />,
  education: <GraduationCap className="w-4 h-4 text-[#FCD34D]" />,
  achievement: <Award className="w-4 h-4 text-[#FDA4AF]" />,
}

export function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="experience" className="section-base relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="section-label justify-center">04 // TRAJECTORY</div>
          <h2 className="section-title text-[#F8FAFC]">
            Journey & <span className="gradient-text">Milestones</span>
          </h2>
          <p className="section-subtitle mt-3">
            From competitive hackathons and open source to founding KEVRYN TECHNOLOGIES.
          </p>
        </motion.div>

        <div ref={containerRef} className="relative">
          {/* Background Spine Track */}
          <div className="absolute left-5 md:left-1/2 top-2 bottom-2 w-px bg-white/10 md:-translate-x-1/2" />
          {/* Scroll-Scrubbed Solar Laser Spine */}
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute left-5 md:left-1/2 top-2 bottom-2 w-[2px] origin-top md:-translate-x-1/2 bg-gradient-to-b from-[#FF6B00] via-[#FBBF24] to-[#FF6B00] shadow-[0_0_16px_rgba(255,107,0,0.65)]"
          />

          <div className="space-y-8 sm:space-y-12">
            {EXPERIENCE_TIMELINE.map((item, index) => {
              const isLeft = index % 2 === 0
              return (
                <motion.div
                  key={`${item.title}-${index}`}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: 0.05, duration: 0.5 }}
                  className={`relative flex items-start md:items-center ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Node */}
                  <div className="absolute left-5 md:left-1/2 -translate-x-1/2 top-5 md:top-1/2 md:-translate-y-1/2 z-10">
                    <div
                      className={`w-10 h-10 rounded-full border flex items-center justify-center bg-[#0B0B0D] ${
                        item.current
                          ? 'border-[#FF6B00] shadow-[0_0_24px_rgba(255,107,0,0.5)]'
                          : 'border-white/15'
                      }`}
                    >
                      {item.current ? (
                        <Sparkles className="w-4 h-4 text-[#FBBF24]" />
                      ) : (
                        ICON_MAP[item.type] || <Briefcase className="w-4 h-4 text-zinc-400" />
                      )}
                    </div>
                    {item.current && (
                      <span className="absolute inset-0 rounded-full border border-[#FF6B00] animate-pulse-ring pointer-events-none" />
                    )}
                  </div>

                  {/* Card */}
                  <div
                    className={`w-full pl-14 md:pl-0 md:w-[calc(50%-2.5rem)] ${
                      isLeft ? 'md:pr-2' : 'md:pl-2'
                    }`}
                  >
                    <div
                      onMouseEnter={playHover}
                      className="spotlight-card p-5 sm:p-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#FF6B00]/12 border border-[#FF6B00]/30 text-[#FBBF24]">
                          {item.period}
                        </span>
                        {item.current && (
                          <span className="text-[10px] font-mono uppercase tracking-widest text-[#34D399]">
                            Active
                          </span>
                        )}
                      </div>
                      <h3 className="font-grotesk font-bold text-lg text-white mb-1">{item.title}</h3>
                      <p className="text-xs font-mono text-[#FF8A33] mb-2">{item.company}</p>
                      {'badge' in item && item.badge && (
                        <div className="inline-flex items-center px-2 py-0.5 mb-3 rounded-md bg-white/[0.04] border border-white/10 text-[10px] font-mono text-zinc-300 tracking-wider">
                          {item.badge}
                        </div>
                      )}
                      <p className="text-sm text-zinc-400 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
