'use client'

import { motion } from 'framer-motion'
import { STARTUP_INFO } from '@/constants/data'
import { Rocket, Target, Globe, Zap, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { playClick, playHover } from '@/lib/sound'

export function StartupSection() {
  return (
    <section id="startup" className="section-base relative overflow-hidden border-t border-white/[0.06]">
      {/* Moving Perspective Solar Cyber-Floor */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,107,0,0.12),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(251,191,36,0.08),transparent_50%)]" />
        <div
          className="absolute inset-x-0 bottom-0 h-72 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,107,0,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,107,0,0.35) 1px, transparent 1px)',
            backgroundSize: '42px 42px',
            transform: 'perspective(460px) rotateX(62deg)',
            transformOrigin: 'bottom center',
            maskImage: 'linear-gradient(to top, black 10%, transparent 90%)',
            WebkitMaskImage: 'linear-gradient(to top, black 10%, transparent 90%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: Vision & Mission */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#FF6B00]/35 bg-[#FF6B00]/10 text-[#FF8A33] text-[11px] font-mono mb-6 uppercase tracking-widest">
              <Rocket className="w-3.5 h-3.5" /> Inc. {STARTUP_INFO.founded} · MSME: {STARTUP_INFO.msme}
            </div>

            <h2 className="font-grotesk font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.02] mb-4">
              <span className="text-white">KEVRYN</span>{' '}
              <span className="gradient-text block">TECHNOLOGIES</span>
            </h2>

            <p className="text-base sm:text-lg font-mono text-[#FBBF24] mb-8">
              &quot;{STARTUP_INFO.tagline}&quot;
            </p>

            <div className="space-y-4">
              <div onMouseEnter={playHover} className="spotlight-card p-5 sm:p-6 border-l-2 border-l-[#FF6B00]">
                <h3 className="flex items-center gap-2 font-grotesk font-bold text-white mb-1.5 text-base">
                  <Target className="w-4 h-4 text-[#FF6B00]" /> Mission
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{STARTUP_INFO.mission}</p>
              </div>

              <div onMouseEnter={playHover} className="spotlight-card p-5 sm:p-6 border-l-2 border-l-[#FBBF24]">
                <h3 className="flex items-center gap-2 font-grotesk font-bold text-white mb-1.5 text-base">
                  <Globe className="w-4 h-4 text-[#FBBF24]" /> Vision
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{STARTUP_INFO.vision}</p>
              </div>
            </div>

            <a
              href="#contact"
              onClick={playClick}
              onMouseEnter={playHover}
              className="btn-neon btn-neon-primary mt-8"
            >
              Partner With KEVRYN <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Right: Roadmap Command Deck */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="spotlight-card p-6 sm:p-8"
          >
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#FF6B00] via-[#FBBF24] to-transparent" />
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/[0.07]">
              <h3 className="font-grotesk font-bold text-xl text-white flex items-center gap-2.5">
                <Zap className="w-5 h-5 text-[#FF6B00]" /> Strategic Roadmap
              </h3>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#34D399]">
                Executing
              </span>
            </div>

            <div className="space-y-3.5">
              {STARTUP_INFO.goals.map((goal, i) => (
                <motion.div
                  key={goal}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: i * 0.08 }}
                  onMouseEnter={playHover}
                  className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white/[0.025] border border-white/[0.06] hover:border-[#FF6B00]/35 transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#FF6B00] shrink-0 mt-0.5" />
                  <span className="text-sm text-zinc-200 leading-snug">{goal}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
