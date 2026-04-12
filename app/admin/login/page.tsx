'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Terminal, Lock, Mail, Loader2, ArrowRight } from 'lucide-react'
import toast from 'react-hot-toast'

export default function AdminLogin() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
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
        toast.error('Invalid command sequences.')
      } else {
        toast.success('Access Granted. Entering secure area.')
        router.push('/admin/dashboard')
      }
    } catch {
      toast.error('System error encountered.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-bg flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-cyber-grid bg-grid-md opacity-20 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-cyan/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="glass-card w-full max-w-md p-8 relative z-10 border border-white/10 shadow-2xl overflow-hidden group hover:border-neon-cyan/30 transition-all duration-500">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink" />
        
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 border border-neon-cyan/30 shadow-neon-cyan mb-6 group-hover:scale-110 transition-transform">
            <Terminal className="w-8 h-8 text-neon-cyan" />
          </div>
          <h1 className="font-grotesk font-black text-2xl text-white tracking-tight mb-2">Restricted Access</h1>
          <p className="text-sm font-mono text-neon-cyan">JR Tech Solutions Admin Core</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-mono text-text-muted uppercase tracking-widest pl-1">Admin ID</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input
                required
                type="email"
                name="email"
                defaultValue="ravirajjavvadi@gmail.com"
                className="w-full bg-bg/80 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder:text-text-muted/50 focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-mono text-text-muted uppercase tracking-widest pl-1">Passcode</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input
                required
                type="password"
                name="password"
                defaultValue="Admin@JR2024"
                className="w-full bg-bg/80 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition-all tracking-widest font-mono"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 btn-neon btn-neon-primary justify-center py-3 text-sm flex items-center gap-2"
          >
            {loading ? (
              <><Loader2 className="w-4 h-4 animate-spin" /> Authenticating...</>
            ) : (
              <><ArrowRight className="w-4 h-4" /> Grant Access</>
            )}
          </button>
        </form>
      </div>
    </div>
  )
}
