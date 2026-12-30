'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ZoomIn, ZoomOut, RotateCcw, ArrowLeft, ExternalLink, Download } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { playClick, playHover } from '@/lib/sound'

export function ResumeViewer({ resumeUrl }: { resumeUrl: string }) {
  const router = useRouter()
  const [scale, setScale] = useState(1)
  const [useIframeFallback, setUseIframeFallback] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const zoomIn = useCallback(() => {
    playClick()
    setScale((prev) => Math.min(Number((prev + 0.25).toFixed(2)), 3))
  }, [])

  const zoomOut = useCallback(() => {
    playClick()
    setScale((prev) => Math.max(Number((prev - 0.25).toFixed(2)), 0.5))
  }, [])

  const resetZoom = useCallback(() => {
    playClick()
    setScale(1)
  }, [])

  // Keyboard shortcuts: +, -, 0, Esc
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '+' || e.key === '=') zoomIn()
      else if (e.key === '-' || e.key === '_') zoomOut()
      else if (e.key === '0') resetZoom()
      else if (e.key === 'Escape') router.push('/')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [zoomIn, zoomOut, resetZoom, router])

  // Wheel zoom with Ctrl or direct wheel on viewer
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault()
      setScale((prev) => {
        const delta = e.deltaY < 0 ? 0.15 : -0.15
        return Math.min(Math.max(Number((prev + delta).toFixed(2)), 0.5), 3)
      })
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 bg-[#050505] flex flex-col overflow-hidden"
    >
      {/* Top Minimal Header */}
      <header className="relative z-30 h-16 px-4 sm:px-6 flex items-center justify-between bg-[#0B0B0D]/85 backdrop-blur-2xl border-b border-white/[0.08]">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/"
            onClick={playClick}
            className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white hover:border-[#FF6B00]/50 transition-colors shrink-0"
            aria-label="Back to portfolio"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="min-w-0">
            <h1 className="font-grotesk font-bold text-sm sm:text-base text-white truncate">
              Javvadi Ravi Raj
            </h1>
            <p className="font-mono text-[10px] text-[#FF8A33] uppercase tracking-[0.2em]">
              Resume Arena
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={resumeUrl}
            download
            onClick={playClick}
            onMouseEnter={playHover}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-mono text-zinc-200 hover:border-[#FF6B00]/45 hover:text-[#FBBF24] transition-colors"
          >
            <Download className="w-3.5 h-3.5" /> Save
          </a>
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={playClick}
            className="btn-neon btn-neon-primary !py-2 !px-3.5 !text-[11px] !rounded-xl"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">Original</span>
          </a>
        </div>
      </header>

      {/* Arena Canvas Area */}
      <div
        ref={containerRef}
        onWheel={handleWheel}
        onDoubleClick={() => setScale((s) => (s > 1.2 ? 1 : 1.75))}
        className="flex-1 relative flex items-center justify-center overflow-auto p-4 sm:p-8 pb-24 cursor-grab active:cursor-grabbing"
      >
        {/* Subtle Solar Grid */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,107,0,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(255,107,0,0.14) 1px, transparent 1px)',
            backgroundSize: '42px 42px',
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,107,0,0.08),transparent_65%)] pointer-events-none" />

        {resumeUrl ? (
          <motion.div
            drag
            dragConstraints={containerRef}
            dragElastic={0.12}
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale, y: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            className="relative z-10 origin-center rounded-xl overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,107,0,0.28)] bg-[#111113] max-w-full"
          >
            {useIframeFallback ? (
              <iframe
                src={resumeUrl}
                title="Javvadi Ravi Raj Resume"
                className="w-[90vw] sm:w-[780px] h-[76vh] border-0 bg-white"
              />
            ) : (
              <img
                src={resumeUrl}
                alt="Javvadi Ravi Raj Resume"
                draggable={false}
                className="block max-h-[78vh] w-auto max-w-[92vw] object-contain select-none"
                onError={() => setUseIframeFallback(true)}
              />
            )}
          </motion.div>
        ) : (
          <div className="relative z-10 text-zinc-400 font-mono text-sm text-center">
            No resume configured yet.
          </div>
        )}
      </div>

      {/* Floating Bottom HUD Dock */}
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-[#0B0B0D]/90 backdrop-blur-2xl border border-[#FF6B00]/30 shadow-[0_14px_45px_rgba(0,0,0,0.75)]">
        <button
          onClick={zoomOut}
          aria-label="Zoom out"
          title="Zoom Out (-)"
          className="w-9 h-9 rounded-xl flex items-center justify-center text-zinc-300 hover:bg-white/[0.06] hover:text-[#FF8A33] transition-colors"
        >
          <ZoomOut className="w-4 h-4" />
        </button>

        <span className="w-12 text-center font-mono text-xs font-bold text-[#FBBF24] tabular-nums select-none">
          {Math.round(scale * 100)}%
        </span>

        <button
          onClick={zoomIn}
          aria-label="Zoom in"
          title="Zoom In (+)"
          className="w-9 h-9 rounded-xl flex items-center justify-center text-zinc-300 hover:bg-white/[0.06] hover:text-[#FF8A33] transition-colors"
        >
          <ZoomIn className="w-4 h-4" />
        </button>

        <div className="w-px h-5 bg-white/10 mx-1" />

        <button
          onClick={resetZoom}
          aria-label="Reset zoom"
          title="Reset View (0)"
          className="w-9 h-9 rounded-xl flex items-center justify-center text-zinc-300 hover:bg-white/[0.06] hover:text-white transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        <a
          href={resumeUrl}
          download
          aria-label="Download resume"
          className="sm:hidden w-9 h-9 rounded-xl flex items-center justify-center text-[#FF8A33] hover:bg-[#FF6B00]/15 transition-colors"
        >
          <Download className="w-4 h-4" />
        </a>
      </div>
    </motion.div>
  )
}
