'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export function CursorGlow() {
  const [label, setLabel] = useState('')
  const [active, setActive] = useState(false)
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const ringX = useSpring(cursorX, { stiffness: 220, damping: 26, mass: 0.5 })
  const ringY = useSpring(cursorY, { stiffness: 220, damping: 26, mass: 0.5 })

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(pointer: coarse)').matches) return

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)

      // Zero-re-render CSS custom properties for spotlight-card borders
      const target = (e.target as HTMLElement | null)?.closest('.spotlight-card') as HTMLElement | null
      if (target) {
        const rect = target.getBoundingClientRect()
        target.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`)
        target.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`)
      }
    }

    const onOver = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest('a, button, [data-cursor]') as HTMLElement | null
      if (el) {
        setActive(true)
        setLabel(el.getAttribute('data-cursor') || '')
      } else {
        setActive(false)
        setLabel('')
      }
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
    }
  }, [cursorX, cursorY])

  return (
    <>
      <motion.div
        className="cursor-dot hidden md:block"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: active ? 0 : 1,
        }}
      />
      <motion.div
        className="cursor-ring hidden md:flex"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          width: label ? 68 : active ? 46 : 32,
          height: label ? 30 : active ? 46 : 32,
          borderRadius: label ? 999 : '50%',
          background: active ? 'rgba(255,107,0,0.14)' : 'transparent',
          borderColor: active ? '#FF6B00' : 'rgba(255,107,0,0.55)',
          backdropFilter: label ? 'blur(8px)' : 'none',
        }}
      >
        {label && (
          <span className="text-[9px] font-mono font-bold tracking-widest text-[#FBBF24] uppercase">
            {label}
          </span>
        )}
      </motion.div>
    </>
  )
}
