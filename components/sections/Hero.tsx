'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowDown, ArrowUpRight, FileText, Sparkles } from 'lucide-react'
import { PERSONAL_INFO, STATS } from '@/constants/data'
import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import Link from 'next/link'
import { NeuralCanvas } from '@/components/shared/NeuralCanvas'
import { playClick, playHover, playOpen } from '@/lib/sound'

export interface HeroProfileConfig {
  type: string
  text: string
  theme: string
  imageUrl?: string
}

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_#'

function RoleScrambler({ roles }: { roles: string[] }) {
  const [roleIdx, setRoleIdx] = useState(0)
  const [display, setDisplay] = useState(roles[0] || '')

  useEffect(() => {
    const target = roles[roleIdx]
    let frame = 0
    const scrambleTimer = setInterval(() => {
      const next = target
        .split('')
        .map((ch, i) => {
          if (ch === ' ') return ' '
          if (i < frame) return target[i]
          return CHARS[Math.floor(Math.random() * CHARS.length)]
        })
        .join('')
      setDisplay(next)
      frame += 0.65
      if (frame >= target.length) {
        setDisplay(target)
        clearInterval(scrambleTimer)
      }
    }, 28)

    const switchTimer = setTimeout(() => {
      setRoleIdx((prev) => (prev + 1) % roles.length)
    }, 3200)

    return () => {
      clearInterval(scrambleTimer)
      clearTimeout(switchTimer)
    }
  }, [roleIdx, roles])

  return (
    <span className="font-mono text-sm sm:text-lg lg:text-xl tracking-wide text-[#FBBF24]">
      {display}
      <span className="inline-block w-2 h-4 sm:h-5 ml-1.5 align-middle bg-[#FF6B00] animate-pulse" />
    </span>
  )
}

export function HeroSection({ heroProfile }: { heroProfile?: HeroProfileConfig; resumeUrl?: string }) {
  const config = heroProfile || { type: 'TEXT', text: 'RR', theme: 'neon-cyan' }
  const { ref: statsRef, inView: statsInView } = useInView({ threshold: 0.2, triggerOnce: true })

  // 3D Tilt for Hero Core
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateY = useSpring(useTransform(mouseX, [-160, 160], [-14, 14]), { stiffness: 180, damping: 20 })
  const rotateX = useSpring(useTransform(mouseY, [-160, 160], [14, -14]), { stiffness: 180, damping: 20 })

  const handleCoreMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set(e.clientX - (rect.left + rect.width / 2))
    mouseY.set(e.clientY - (rect.top + rect.height / 2))
  }
  const handleCoreLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  const orbChips = [
    { label: 'AI Architect', pos: '-top-3 -right-3 sm:-right-10', color: 'border-[#FF6B00]/45 text-[#FF8A33]', dur: 5 },
    { label: 'Agentic Systems', pos: 'bottom-6 -left-3 sm:-left-14', color: 'border-[#FBBF24]/45 text-[#FCD34D]', dur: 6.2 },
    { label: 'Full Stack Craft', pos: 'top-1/2 -right-4 sm:-right-16 hidden sm:flex', color: 'border-white/20 text-zinc-100', dur: 7 },
    { label: 'JR Founder', pos: 'top-10 -left-3 sm:-left-12 hidden sm:flex', color: 'border-[#10B981]/45 text-[#34D399]', dur: 5.8 },
  ]

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden pt-24 pb-16 sm:pt-28"
    >
      {/* Ambient Solar Ember Radial Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 left-1/4 w-[26rem] sm:w-[38rem] h-[26rem] sm:h-[38rem] rounded-full bg-[#FF6B00]/12 blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 w-[22rem] sm:w-[32rem] h-[22rem] sm:h-[32rem] rounded-full bg-[#FBBF24]/8 blur-[130px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#050505_92%)]" />
      </div>

      {/* Lightweight Interactive Neural Constellation */}
      <NeuralCanvas className="opacity-75" />

      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-16 justify-between">
          {/* Left: Kinetic Typography */}
          <div className="flex-1 text-center lg:text-left w-full">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-[#10B981]/30 text-[11px] font-mono text-[#34D399] mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
              </span>
              AVAILABLE · HYDERABAD · OPEN TO BUILD
            </motion.div>

            {/* Clipped Masked Display Name */}
            <h1 className="font-grotesk font-black tracking-[-0.04em] leading-[0.94] mb-5">
              <motion.span
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="block text-xs sm:text-sm font-mono font-medium tracking-[0.28em] text-zinc-400 uppercase mb-3"
              >
                {'//'} ENGINEER · BUILDER · FOUNDER
              </motion.span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.15, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="block gradient-text text-5xl sm:text-7xl xl:text-[5.5rem]"
                >
                  Javvadi
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.25, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="block text-[#F8FAFC] text-5xl sm:text-7xl xl:text-[5.5rem]"
                >
                  Ravi Raj
                </motion.span>
              </span>
            </h1>

            {/* Scrambling Role */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="min-h-[2rem] flex items-center justify-center lg:justify-start mb-5"
            >
              <RoleScrambler roles={PERSONAL_INFO.roles} />
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.48 }}
              className="text-zinc-400 text-sm sm:text-base lg:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8"
            >
              {PERSONAL_INFO.tagline}
            </motion.p>

            {/* Magnetic CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.56 }}
              className="flex flex-col sm:flex-row gap-3.5 justify-center lg:justify-start mb-8"
            >
              <a
                href="#projects"
                onClick={playClick}
                onMouseEnter={playHover}
                data-cursor="VIEW"
                className="btn-neon btn-neon-primary py-3.5 px-7"
              >
                <Sparkles className="w-4 h-4" />
                Explore Systems
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <Link
                href="/resume"
                onClick={playOpen}
                onMouseEnter={playHover}
                data-cursor="OPEN"
                className="btn-neon btn-neon-outline py-3.5 px-7"
              >
                <FileText className="w-4 h-4" />
                Open Resume Arena
              </Link>
            </motion.div>

            {/* Social Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65 }}
              className="flex items-center gap-3 justify-center lg:justify-start"
            >
              {[
                { icon: <Github className="w-4 h-4" />, url: PERSONAL_INFO.github, label: 'GitHub' },
                { icon: <Linkedin className="w-4 h-4" />, url: PERSONAL_INFO.linkedin, label: 'LinkedIn' },
                { icon: <Mail className="w-4 h-4" />, url: `mailto:${PERSONAL_INFO.email}`, label: 'Email' },
              ].map(({ icon, url, label }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={label}
                  onMouseEnter={playHover}
                  onClick={playClick}
                  className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-zinc-300 hover:text-[#FF8A33] hover:border-[#FF6B00]/50 hover:-translate-y-0.5 transition-all"
                >
                  {icon}
                </a>
              ))}
              <div className="h-px w-8 bg-white/15" />
              <span className="text-[11px] font-mono text-zinc-500">@ravirajjavvadi</span>
            </motion.div>
          </div>

          {/* Right: 3D Tilt Holographic Solar Core */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex-shrink-0"
            style={{ perspective: 900 }}
            onMouseMove={handleCoreMove}
            onMouseLeave={handleCoreLeave}
          >
            <motion.div
              style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
              className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80"
            >
              {/* Counter-rotating orbital arcs */}
              <div className="absolute -inset-2 rounded-full border border-dashed border-[#FF6B00]/30 animate-spin-slow" />
              <div
                className="absolute inset-2 rounded-full border border-dashed border-[#FBBF24]/25 animate-spin-slow"
                style={{ animationDirection: 'reverse', animationDuration: '11s' }}
              />
              <div className="absolute -inset-6 rounded-full bg-[#FF6B00]/10 blur-2xl pointer-events-none" />

              {/* Core Surface */}
              <div className="absolute inset-5 rounded-full overflow-hidden border-2 border-[#FF6B00]/35 bg-gradient-to-br from-[#18181B] via-[#0B0B0D] to-[#1A1008] shadow-[0_0_60px_rgba(255,107,0,0.28),inset_0_0_40px_rgba(251,191,36,0.12)] flex items-center justify-center">
                {config.type === 'IMAGE' && config.imageUrl ? (
                  <Image src={config.imageUrl} alt="Javvadi Ravi Raj" fill className="object-cover" priority />
                ) : (
                  <span className="text-6xl sm:text-7xl lg:text-8xl font-black font-grotesk gradient-text select-none tracking-tighter">
                    {config.text || 'RR'}
                  </span>
                )}
              </div>

              {/* Orbiting Capability Chips */}
              {orbChips.map((chip) => (
                <motion.div
                  key={chip.label}
                  animate={{ y: [-7, 7, -7] }}
                  transition={{ duration: chip.dur, repeat: Infinity, ease: 'easeInOut' }}
                  whileHover={{ scale: 1.08 }}
                  onMouseEnter={playHover}
                  className={`absolute ${chip.pos} flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#0B0B0D]/90 backdrop-blur-xl border ${chip.color} shadow-[0_10px_28px_rgba(0,0,0,0.6)] z-20 cursor-default`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                  <span className="text-[10px] sm:text-[11px] font-mono font-semibold uppercase tracking-wider whitespace-nowrap">
                    {chip.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Live Telemetry Stats Strip */}
        <motion.div
          ref={statsRef}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.72 }}
          className="mt-14 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              onMouseEnter={playHover}
              className="spotlight-card px-5 py-5 text-center lg:text-left group"
            >
              <div className="h-[2px] w-8 bg-gradient-to-r from-[#FF6B00] to-[#FBBF24] mb-3 mx-auto lg:mx-0 rounded-full group-hover:w-16 transition-all duration-300" />
              <div className="text-3xl sm:text-4xl font-black font-grotesk gradient-text-cyan-purple mb-1 tabular-nums">
                {statsInView ? <CountUp end={stat.value} duration={1.8} delay={i * 0.08} suffix={stat.suffix} /> : '0'}
              </div>
              <div className="text-zinc-400 text-xs font-mono uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 text-zinc-500 hover:text-[#FF8A33] transition-colors"
      >
        <span className="text-[10px] font-mono tracking-[0.28em]">SCROLL</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </motion.a>
    </section>
  )
}
