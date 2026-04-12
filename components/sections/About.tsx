'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'
import { PERSONAL_INFO, EDUCATION, STATS, EXPERIENCE_TIMELINE } from '@/constants/data'
import { GraduationCap, MapPin, Calendar, Award } from 'lucide-react'

function FadeIn({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.4, 0, 0.2, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function AboutSection() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <section id="about" className="section-base relative">
      {/* Subtle background accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-radial from-neon-purple/5 to-transparent opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <FadeIn className="text-center mb-16">
          <div className="section-label justify-center">01 // ABOUT ME</div>
          <h2 className="section-title">
            The Mind Behind the{' '}
            <span className="gradient-text">Code</span>
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            AI-Powered developer on a mission to engineer the future.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Bio */}
          <div>
            <FadeIn delay={0.1}>
              <div className="glass-card p-8 rounded-2xl border border-white/5 mb-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center text-2xl font-black text-black font-grotesk">
                    RR
                  </div>
                  <div>
                    <h3 className="font-grotesk font-bold text-lg text-white">Javvadi Ravi Raj</h3>
                    <p className="text-neon-cyan text-sm font-mono">AI-Powered Full Stack Developer</p>
                  </div>
                </div>
                <div className="space-y-4 text-text-secondary text-sm leading-relaxed">
                  {PERSONAL_INFO.bio.split('\n\n').map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3 text-xs text-text-muted font-mono">
                  <div className="flex items-center gap-2"><MapPin className="w-3 h-3 text-neon-cyan" /> Hyderabad, India</div>
                  <div className="flex items-center gap-2"><Award className="w-3 h-3 text-neon-pink" /> CGPA: 8.87</div>
                  <div className="flex items-center gap-2"><GraduationCap className="w-3 h-3 text-neon-purple" /> Ace Engineering College</div>
                  <div className="flex items-center gap-2">🏢 JR Tech Solutions</div>
                </div>
              </div>
            </FadeIn>

            {/* Stats */}
            <FadeIn delay={0.2}>
              <div ref={ref} className="grid grid-cols-2 gap-4">
                {STATS.map((stat, i) => (
                  <div key={stat.label} className="glass-card border border-white/5 rounded-xl p-5 text-center group hover:border-neon-cyan/20 transition-all">
                    <div className="text-3xl font-black font-grotesk gradient-text mb-1">
                      {inView ? <CountUp end={stat.value} duration={2} suffix={stat.suffix} /> : '0'}
                    </div>
                    <div className="text-text-muted text-xs">{stat.label}</div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Right: Education Timeline */}
          <div>
            <FadeIn delay={0.1}>
              <h3 className="font-grotesk font-bold text-xl text-white mb-8 flex items-center gap-3">
                <GraduationCap className="w-5 h-5 text-neon-cyan" />
                Education Journey
              </h3>
            </FadeIn>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-neon-cyan/50 via-neon-purple/30 to-transparent" />

              <div className="space-y-8">
                {EDUCATION.map((edu, i) => (
                  <FadeIn key={i} delay={i * 0.15}>
                    <div className="relative pl-16">
                      {/* Icon dot */}
                      <div className={`absolute left-0 w-12 h-12 rounded-xl flex items-center justify-center text-xl ${
                        edu.current ? 'bg-neon-cyan/10 border border-neon-cyan/30' : 'glass-card border border-white/5'
                      }`}>
                        {edu.icon}
                      </div>
                      {edu.current && (
                        <div className="absolute left-9 top-0 w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                      )}
                      <div className={`glass-card border rounded-xl p-5 transition-all ${edu.current ? 'border-neon-cyan/20' : 'border-white/5'}`}>
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <div>
                            <h4 className="font-grotesk font-semibold text-white text-sm">{edu.degree}</h4>
                            <p className="text-neon-cyan text-xs font-mono">{edu.institution}</p>
                          </div>
                          {edu.current && (
                            <span className="px-2 py-0.5 rounded-full text-xs bg-neon-green/10 text-neon-green border border-neon-green/20 whitespace-nowrap">
                              Current
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-4 text-xs text-text-muted mt-2">
                          <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{edu.period}</span>
                          <span className="text-neon-purple font-semibold">{edu.score}</span>
                        </div>
                        <p className="text-text-muted text-xs mt-2 leading-relaxed">{edu.description}</p>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
