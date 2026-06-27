'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, useAnimation, useMotionValue } from 'framer-motion'
import { ZoomIn, ZoomOut, RotateCcw, X, ExternalLink, Download } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export function ResumeViewer({ resumeUrl }: { resumeUrl: string }) {
  const [scale, setScale] = useState(1)
  const containerRef = useRef<HTMLDivElement>(null)
  
  // Is this an image or a PDF?
  const isImage = resumeUrl.match(/\.(jpeg|jpg|gif|png|webp)$/i) != null || resumeUrl.includes('drive.google.com') || resumeUrl.includes('cloudinary.com')
  // For PDFs, we might just want to use an iframe or let the browser handle it, but the user specifically asked for an image viewer with zoom.
  // We'll treat the URL as an image source.

  const handleZoomIn = () => {
    setScale((prev) => Math.min(prev + 0.25, 3))
  }

  const handleZoomOut = () => {
    setScale((prev) => Math.max(prev - 0.25, 0.5))
  }

  const handleReset = () => {
    setScale(1)
  }

  return (
    <div className="fixed inset-0 z-50 bg-bg flex flex-col overflow-hidden">
      {/* Top Navigation Bar */}
      <div className="absolute top-0 left-0 right-0 h-20 bg-bg/80 backdrop-blur-xl border-b border-white/5 z-50 flex items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <Link href="/" className="w-10 h-10 rounded-full glass-card border border-white/10 flex items-center justify-center text-text-muted hover:text-white hover:border-neon-cyan/50 hover:shadow-neon-cyan transition-all">
            <X className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="font-grotesk font-bold text-white tracking-wide">Javvadi Ravi Raj</h1>
            <p className="font-mono text-[10px] text-neon-cyan uppercase tracking-widest">Resume Document</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2 glass-card p-1.5 rounded-full border border-white/10">
          <button 
            onClick={handleZoomOut}
            className="w-10 h-10 rounded-full flex items-center justify-center text-text-muted hover:text-white hover:bg-white/5 transition-colors"
            title="Zoom Out"
          >
            <ZoomOut className="w-5 h-5" />
          </button>
          <div className="w-12 text-center font-mono text-xs text-white">
            {Math.round(scale * 100)}%
          </div>
          <button 
            onClick={handleZoomIn}
            className="w-10 h-10 rounded-full flex items-center justify-center text-text-muted hover:text-white hover:bg-white/5 transition-colors"
            title="Zoom In"
          >
            <ZoomIn className="w-5 h-5" />
          </button>
          <div className="w-px h-6 bg-white/10 mx-1" />
          <button 
            onClick={handleReset}
            className="w-10 h-10 rounded-full flex items-center justify-center text-text-muted hover:text-white hover:bg-white/5 transition-colors"
            title="Reset View"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <a 
            href={resumeUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-white/10 text-xs font-mono text-text-muted hover:text-white hover:border-white/30 transition-all"
          >
            <ExternalLink className="w-4 h-4" /> Open Original
          </a>
        </div>
      </div>

      {/* Viewer Area */}
      <div 
        ref={containerRef}
        className="flex-1 relative mt-20 flex items-center justify-center bg-black/50 overflow-hidden cursor-grab active:cursor-grabbing"
      >
        {/* Background Grid */}
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(0,245,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />

        {resumeUrl ? (
          <motion.div
            drag
            dragConstraints={containerRef}
            dragElastic={0.1}
            animate={{ scale }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="relative will-change-transform shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10"
            style={{ 
              maxWidth: '90vw', 
              maxHeight: '80vh',
              width: 'auto',
              height: 'auto',
              aspectRatio: '1/1.414', // A4 proportion approx
            }}
          >
            {/* If the URL is just a string pointing to an image, render standard img to support external blobs/drive links easily */}
            {/* Using Next.js Image with unoptimized for external arbitrary URLs like G-Drive */}
            <img 
              src={resumeUrl} 
              alt="Resume" 
              className="w-full h-full object-contain pointer-events-none"
              onError={(e) => {
                // Fallback for non-image links (e.g. standard PDF URL)
                e.currentTarget.style.display = 'none';
                e.currentTarget.parentElement!.innerHTML = `<iframe src="${resumeUrl}" class="w-full h-full border-0 bg-white" style="min-width: 800px; min-height: 1000px;"></iframe>`;
              }}
            />
          </motion.div>
        ) : (
          <div className="text-text-muted font-mono flex flex-col items-center gap-4">
            <span className="text-4xl">📄</span>
            <p>No resume uploaded yet.</p>
          </div>
        )}
      </div>
    </div>
  )
}
