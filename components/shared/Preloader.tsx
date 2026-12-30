'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const STEPS = ['INIT SOLAR_CORE', 'SYNC PROJECTS', 'SYSTEM READY']

export function Preloader() {
  const [visible, setVisible] = useState(false)
  const [stepIndex, setStepIndex] = useState(0)

  useEffect(() => {
    try {
      if (sessionStorage.getItem('jr_booted')) return
      sessionStorage.setItem('jr_booted', '1')
    } catch {
      return
    }

    setVisible(true)
    const t1 = setTimeout(() => setStepIndex(1), 240)
    const t2 = setTimeout(() => setStepIndex(2), 500)
    const t3 = setTimeout(() => setVisible(false), 820)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', opacity: 0.9 }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#050505] cursor-pointer select-none px-6"
          aria-label="Loading portfolio"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col items-center gap-6"
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FF6B00] to-[#FBBF24] flex items-center justify-center shadow-[0_0_50px_rgba(255,107,0,0.45)]">
              <span className="font-grotesk font-black text-2xl text-[#050505]">RR</span>
            </div>

            <div className="w-56 space-y-2">
              <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full origin-left bg-gradient-to-r from-[#FF6B00] to-[#FBBF24]"
                />
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono tracking-widest uppercase">
                <span className="text-[#FF8A33]">{STEPS[stepIndex]}</span>
                <span className="text-zinc-500">TAP TO SKIP</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
