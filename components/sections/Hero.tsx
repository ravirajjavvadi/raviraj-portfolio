'use client'

import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { Github, Linkedin, Mail, Download, ArrowDown, ChevronRight } from 'lucide-react'
import { PERSONAL_INFO, STATS } from '@/constants/data'
import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'

export interface HeroProfileConfig {
  type: string
  text: string
  theme: string
  imageUrl?: string
}

export function HeroSection({ heroProfile, resumeUrl }: { heroProfile?: HeroProfileConfig, resumeUrl?: string }) {
  // Safe defaults just in case
  const config = heroProfile || { type: 'TEXT', text: 'RR', theme: 'neon-cyan' }

  // Theme mapping for text styling
  const getThemeClass = (theme: string) => {
    switch (theme) {
      case 'neon-purple': return 'from-neon-purple to-neon-pink shadow-neon-purple'
      case 'golden': return 'from-yellow-400 to-amber-600 shadow-[0_0_20px_rgba(251,191,36,0.6)]'
      case 'cyber-glitch': return 'from-neon-cyan to-neon-pink shadow-[0_0_20px_rgba(0,245,255,0.8)] mix-blend-screen'
      default: return 'from-neon-purple/20 to-neon-cyan/10 shadow-neon-strong'
    }
  }

  const getTextColor = (theme: string) => {
    switch (theme) {
      case 'neon-purple': return 'text-white'
      case 'golden': return 'text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-yellow-500'
      default: return 'gradient-text'
    }
  }
  const { ref: statsRef, inView: statsInView } = useInView({ threshold: 0.3, triggerOnce: true })

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated background: cyber grid + neon orbs */}
      <div className="absolute inset-0 z-0">
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `linear-gradient(rgba(0,245,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,255,0.04) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
        {/* Glow orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-neon-cyan/8 rounded-full blur-[100px] animate-float" style={{ animationDelay: '-3s' }} />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-neon-pink/6 rounded-full blur-[80px] animate-float" style={{ animationDelay: '-6s' }} />
        {/* Scan line effect */}
        <div
          className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-cyan/20 to-transparent"
          style={{ animation: 'scanLine 6s linear infinite', top: 0 }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16">
        <div className="flex flex-col lg:flex-row items-center gap-16 justify-between">
          {/* Left: Text Content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-neon-green/20 text-xs font-mono text-neon-green mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
              Available for opportunities · Open to collaborate
            </motion.div>

            {/* Name */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="mb-4"
            >
              <h1 className="section-title text-white leading-none mb-2">
                <span className="block text-lg font-mono text-text-muted mb-2 tracking-widest">{`// Hello, I'm`}</span>
                <span className="block gradient-text text-5xl sm:text-6xl lg:text-7xl xl:text-8xl">
                  Javvadi
                </span>
                <span className="block text-white text-5xl sm:text-6xl lg:text-7xl xl:text-8xl">
                  Ravi Raj
                </span>
              </h1>
            </motion.div>

            {/* Typewriter roles */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-xl sm:text-2xl font-grotesk font-medium text-neon-cyan mb-6 h-9"
            >
              <TypeAnimation
                sequence={PERSONAL_INFO.roles.flatMap((role) => [role, 2500])}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                cursor={true}
              />
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="text-text-secondary text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8 italic"
            >
              &quot;{PERSONAL_INFO.tagline}&quot;
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start mb-10"
            >
              <a href="#projects" className="btn-neon btn-neon-primary gap-2">
                <ChevronRight className="w-4 h-4" />
                View My Work
              </a>
              <a href={resumeUrl || "/resume.pdf"} target="_blank" rel="noopener noreferrer" className="btn-neon btn-neon-outline gap-2">
                <Download className="w-4 h-4" />
                View Resume
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="flex items-center gap-4 justify-center lg:justify-start"
            >
              {[
                { icon: <Github className="w-5 h-5" />, url: PERSONAL_INFO.github, label: 'GitHub' },
                { icon: <Linkedin className="w-5 h-5" />, url: PERSONAL_INFO.linkedin, label: 'LinkedIn' },
                { icon: <Mail className="w-5 h-5" />, url: `mailto:${PERSONAL_INFO.email}`, label: 'Email' },
              ].map(({ icon, url, label }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={label}
                  className="w-11 h-11 rounded-xl glass-card border border-white/10 flex items-center justify-center text-text-muted hover:text-neon-cyan hover:border-neon-cyan/30 hover:shadow-neon-cyan transition-all duration-300 hover:-translate-y-1"
                >
                  {icon}
                </a>
              ))}
              <div className="h-px w-8 bg-white/20" />
              <span className="text-xs font-mono text-text-muted">@ravirajjavvadi</span>
            </motion.div>
          </div>

          {/* Right: Profile Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8, ease: 'backOut' }}
            className="relative flex-shrink-0"
          >
            {/* Hexagonal frame */}
            <div className="relative w-64 h-64 sm:w-80 sm:h-80">
              {/* Rotating ring */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-neon-cyan/20 animate-spin-slow" />
              <div className="absolute inset-4 rounded-full border-2 border-dashed border-neon-purple/20 animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '8s' }} />

              {/* Neon pulse rings */}
              <div className="absolute -inset-4 rounded-full border border-neon-cyan/10 animate-glow-pulse" />
              <div className="absolute -inset-8 rounded-full border border-neon-cyan/5 animate-glow-pulse" style={{ animationDelay: '-1s' }} />

              {/* Profile Config Render */}
              <div className={`absolute inset-6 rounded-full overflow-hidden border-2 border-white/10 flex items-center justify-center bg-gradient-to-br ${getThemeClass(config.theme)}`}>
                {config.type === 'IMAGE' && config.imageUrl ? (
                  <Image 
                    src={config.imageUrl} 
                    alt="Profile" 
                    fill 
                    className="object-cover"
                  />
                ) : (
                  <div className={`text-7xl sm:text-8xl font-black font-grotesk select-none ${getTextColor(config.theme)}`}>
                    {config.text || 'RR'}
                  </div>
                )}
              </div>

              {/* --- Magical Floating Ability Badges --- */}
              
              {/* AI Product Dev */}
              <motion.div
                animate={{ y: [-12, 12, -12], rotate: [-2, 2, -2] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-12 lg:-right-20 glass-card border border-neon-cyan/40 bg-bg/80 backdrop-blur-xl shadow-[0_0_30px_rgba(0,245,255,0.25)] rounded-full px-5 py-2.5 flex items-center gap-3 z-20 hover:scale-105 transition-transform cursor-default"
              >
                <span className="text-xl drop-shadow-[0_0_8px_rgba(0,245,255,0.8)]">🧠</span>
                <span className="text-xs font-mono font-bold text-neon-cyan uppercase tracking-wider">AI Architect</span>
              </motion.div>

              {/* Web Designing */}
              <motion.div
                animate={{ y: [15, -15, 15], rotate: [2, -2, 2] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-12 -left-16 lg:-left-28 glass-card border border-neon-purple/40 bg-bg/80 backdrop-blur-xl shadow-[0_0_30px_rgba(124,58,237,0.25)] rounded-full px-5 py-2.5 flex items-center gap-3 z-20 hover:scale-105 transition-transform cursor-default"
              >
                <span className="text-xl drop-shadow-[0_0_8px_rgba(124,58,237,0.8)]">🎨</span>
                <span className="text-xs font-mono font-bold text-neon-purple uppercase tracking-wider">Web Designing</span>
              </motion.div>

              {/* Full Stack Magic */}
              <motion.div
                animate={{ y: [-15, 15, -15], x: [-5, 5, -5] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-1/2 -right-16 lg:-right-32 glass-card border border-neon-pink/40 bg-bg/80 backdrop-blur-xl shadow-[0_0_30px_rgba(255,46,99,0.25)] rounded-full px-5 py-2.5 flex items-center gap-3 z-20 hover:scale-105 transition-transform cursor-default hidden sm:flex"
              >
                <span className="text-xl drop-shadow-[0_0_8px_rgba(255,46,99,0.8)]">🔮</span>
                <span className="text-xs font-mono font-bold text-neon-pink uppercase tracking-wider">Full Stack Magic</span>
              </motion.div>

              {/* Tech Innovator */}
              <motion.div
                animate={{ y: [10, -10, 10], x: [5, -5, 5] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-12 -left-12 lg:-left-20 glass-card border border-neon-green/40 bg-bg/80 backdrop-blur-xl shadow-[0_0_30px_rgba(57,255,20,0.25)] rounded-full px-5 py-2.5 flex items-center gap-3 z-20 hover:scale-105 transition-transform cursor-default hidden sm:flex"
              >
                <span className="text-xl drop-shadow-[0_0_8px_rgba(57,255,20,0.8)]">🚀</span>
                <span className="text-xs font-mono font-bold text-neon-green uppercase tracking-wider">Tech Innovator</span>
              </motion.div>
            </div>
           </motion.div>
         </div>

        {/* Stats Row */}
        <motion.div
          ref={statsRef}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={statsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 + 0.3 }}
              className="glass-card border border-white/5 rounded-2xl px-6 py-5 text-center group hover:border-neon-cyan/20 transition-all"
            >
              <div className="text-4xl font-black font-grotesk gradient-text-cyan-purple mb-1">
                {statsInView ? (
                  <CountUp end={stat.value} duration={2} suffix={stat.suffix} />
                ) : (
                  '0'
                )}
              </div>
              <div className="text-text-muted text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted"
      >
        <span className="text-xs font-mono tracking-widest">SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ArrowDown className="w-4 h-4 text-neon-cyan" />
        </motion.div>
      </motion.div>
    </section>
  )
}
