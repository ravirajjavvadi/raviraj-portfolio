'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { PERSONAL_INFO, EDUCATION } from '@/constants/data'
import { GraduationCap, MapPin, Copy, Check, Clock, Rocket, Sparkles } from 'lucide-react'
import toast from 'react-hot-toast'
import { playClick, playHover } from '@/lib/sound'

const FOCUS_TICKER = [
  'Agentic AI Systems',
  'Next.js Architecture',
  'RAG Pipelines',
  'Workflow Automation',
  'Local-First LLMs',
  'Full-Stack Engineering',
]

export function AboutSection() {
  const [time, setTime] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const tick = () => {
      try {
        setTime(
          new Intl.DateTimeFormat('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true,
          }).format(new Date())
        )
      } catch {
        setTime('--:--')
      }
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  const copyEmail = async () => {
    playClick()
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email)
      setCopied(true)
      toast.success('Email copied to clipboard!')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error('Could not copy email')
    }
  }

  return (
    <section id="about" className="section-base relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="section-label justify-center">01 // ABOUT</div>
          <h2 className="section-title text-[#F8FAFC]">
            The Mind Behind the <span className="gradient-text">Systems</span>
          </h2>
          <p className="section-subtitle mt-3">
            Engineering autonomous AI products, automation pipelines, and full-stack experiences from Hyderabad.
          </p>
        </motion.div>

        {/* 6-Tile Asymmetric Bento Identity Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 sm:gap-5">
          {/* Tile 1: Bio Hero Card (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            onMouseEnter={playHover}
            className="spotlight-card md:col-span-4 p-6 sm:p-8 flex flex-col justify-between"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-[#FF6B00] to-[#FBBF24] flex items-center justify-center font-grotesk font-black text-xl text-[#050505] shrink-0 shadow-[0_0_24px_rgba(255,107,0,0.3)]">
                RR
              </div>
              <div>
                <h3 className="font-grotesk font-bold text-lg sm:text-xl text-white">{PERSONAL_INFO.name}</h3>
                <p className="text-xs sm:text-sm font-mono text-[#FF8A33]">AI Automation & Agentic AI Engineer</p>
              </div>
            </div>
            <div className="space-y-3.5 text-zinc-400 text-sm sm:text-[15px] leading-relaxed">
              {PERSONAL_INFO.bio.split('\n\n').map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </motion.div>

          {/* Tile 2: Live Location & IST Clock (2 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: 0.08 }}
            onMouseEnter={playHover}
            className="spotlight-card md:col-span-2 p-6 flex flex-col justify-between min-h-[190px]"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-widest flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#FF6B00]" /> Base
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 text-[10px] font-mono text-[#34D399]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                LIVE
              </span>
            </div>
            <div className="my-4">
              <div className="font-grotesk font-bold text-2xl text-white">Hyderabad, IN</div>
              <div className="flex items-center gap-2 text-sm font-mono text-[#FBBF24] mt-1.5 tabular-nums">
                <Clock className="w-3.5 h-3.5" />
                {time || '--:--:--'} IST
              </div>
            </div>
            <p className="text-xs text-zinc-500 font-mono">Available globally · Remote & On-site</p>
          </motion.div>

          {/* Tile 3: Education + Radial CGPA Arc (3 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: 0.12 }}
            onMouseEnter={playHover}
            className="spotlight-card md:col-span-3 p-6 sm:p-7"
          >
            <div className="flex items-center justify-between mb-5">
              <span className="text-[11px] font-mono text-[#FF8A33] uppercase tracking-widest flex items-center gap-2">
                <GraduationCap className="w-4 h-4" /> Academic Track
              </span>
              <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-[#FF6B00]/12 border border-[#FF6B00]/30 text-[#FBBF24]">
                CGPA 8.87 / 10
              </span>
            </div>
            <div className="space-y-4">
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="flex items-start justify-between gap-3 border-b border-white/[0.06] pb-3.5 last:border-0 last:pb-0">
                  <div className="min-w-0">
                    <h4 className="font-grotesk font-semibold text-sm text-white leading-snug">{edu.degree}</h4>
                    <p className="text-xs text-zinc-400 mt-0.5">{edu.institution}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-[11px] font-mono text-[#FBBF24]">{edu.period}</div>
                    <div className="text-[10px] font-mono text-zinc-500 mt-0.5">{edu.score}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Tile 4: Right Stack — Founder Badge + Quick Connect (3 cols) */}
          <div className="md:col-span-3 flex flex-col gap-4 sm:gap-5">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: 0.16 }}
              onMouseEnter={playHover}
              className="spotlight-card p-6 flex items-center justify-between gap-4"
            >
              <div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-[#FBBF24] mb-1.5 flex items-center gap-1.5">
                  <Rocket className="w-3.5 h-3.5" /> Inc. Oct 2026 · Founder &amp; CTO
                </div>
                <h4 className="font-grotesk font-bold text-xl text-white">KEVRYN TECHNOLOGIES</h4>
                <p className="text-xs text-zinc-400 mt-1">Complete software products &amp; services · UDYAM-TS-20-0223578</p>
              </div>
              <a
                href="#startup"
                onClick={playClick}
                className="shrink-0 w-11 h-11 rounded-2xl bg-[#FF6B00]/15 border border-[#FF6B00]/40 flex items-center justify-center text-[#FF8A33] hover:bg-[#FF6B00] hover:text-[#050505] transition-colors"
                aria-label="Explore KEVRYN TECHNOLOGIES"
              >
                <Sparkles className="w-5 h-5" />
              </a>
            </motion.div>

            {/* Quick Copy Email */}
            <motion.button
              type="button"
              onClick={copyEmail}
              onMouseEnter={playHover}
              data-cursor="COPY"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: 0.2 }}
              className="spotlight-card p-6 text-left flex items-center justify-between gap-4 w-full group"
            >
              <div className="min-w-0">
                <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-1">Direct Signal</div>
                <div className="font-mono text-sm sm:text-base text-white truncate group-hover:text-[#FBBF24] transition-colors">
                  {PERSONAL_INFO.email}
                </div>
              </div>
              <div className="shrink-0 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-mono text-zinc-300 flex items-center gap-1.5 group-hover:border-[#FF6B00]/40 group-hover:text-[#FF8A33] transition-colors">
                {copied ? <Check className="w-3.5 h-3.5 text-[#10B981]" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </div>
            </motion.button>
          </div>

          {/* Tile 5: Full-Width Animated Focus Marquee (6 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            className="spotlight-card md:col-span-6 py-4 overflow-hidden"
          >
            <div className="flex w-max animate-marquee-slow gap-8 items-center">
              {[...FOCUS_TICKER, ...FOCUS_TICKER].map((item, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-3 text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-zinc-300 whitespace-nowrap"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B00]" />
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
