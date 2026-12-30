'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Terminal, Lock, Mail, Loader2, ArrowRight } from 'lucide-react'
import toast from 'react-hot-toast'
import { NeuralCanvas } from '@/components/shared/NeuralCanvas'
import { playClick, playSuccess } from '@/lib/sound'

export default function AdminLogin() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    playClick()
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    try {
      const res = await signIn('credentials', {
        email,
        password,
        redirect: false,
      })

      if (res?.error) {
        toast.error('Invalid credentials.')
      } else {
        playSuccess()
        toast.success('Access granted.')
        router.push('/admin/dashboard')
      }
    } catch {
      toast.error('System error encountered.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center p-5 relative overflow-hidden">
      <NeuralCanvas className="opacity-65" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#FF6B00]/12 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#FBBF24]/8 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="spotlight-card w-full max-w-md p-7 sm:p-9 relative z-10 shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
      >
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#FF6B00] via-[#FBBF24] to-transparent" />

        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FF6B00] to-[#FBBF24] shadow-[0_0_32px_rgba(255,107,0,0.4)] mb-5">
            <Terminal className="w-7 h-7 text-[#050505]" />
          </div>
          <h1 className="font-grotesk font-black text-2xl text-white tracking-tight mb-1.5">
            Mission Control
          </h1>
          <p className="text-xs font-mono text-[#FF8A33] uppercase tracking-[0.2em]">
            JR Tech Solutions · Admin Vault
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-[11px] font-mono text-zinc-400 uppercase tracking-widest">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input
                required
                type="email"
                name="email"
                placeholder="admin@domain.com"
                className="w-full bg-[#050505]/80 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#FF6B00] transition-colors"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-mono text-zinc-400 uppercase tracking-widest">
              Passcode
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input
                required
                type="password"
                name="password"
                placeholder="••••••••"
                className="w-full bg-[#050505]/80 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-[#FBBF24] transition-colors font-mono tracking-widest"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-neon btn-neon-primary w-full py-3.5 mt-2 disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Authenticating...
              </>
            ) : (
              <>
                Grant Access <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </motion.div>
    </div>
  )
}
