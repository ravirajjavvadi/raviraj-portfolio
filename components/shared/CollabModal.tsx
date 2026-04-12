'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, LogIn, Phone, Globe, Loader2, CheckCircle2 } from 'lucide-react'
import { auth } from '@/lib/firebase'
import { 
  GoogleAuthProvider, 
  signInWithPopup, 
  RecaptchaVerifier, 
  signInWithPhoneNumber,
  ConfirmationResult 
} from 'firebase/auth'
import toast from 'react-hot-toast'

interface CollabModalProps {
  isOpen: boolean
  onClose: () => void
}

export function CollabModal({ isOpen, onClose }: CollabModalProps) {
  const [method, setMethod] = useState<'SELECT' | 'PHONE' | 'OTP'>('SELECT')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null)

  const syncCollaborator = async (user: any) => {
    try {
      await fetch('/api/collab', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firebaseUid: user.uid,
          name: user.displayName,
          email: user.email,
          phoneNumber: user.phoneNumber
        })
      })
    } catch (error) {
      console.error('Prisma sync failed:', error)
    }
  }

  const handleGoogleLogin = async () => {
    setLoading(true)
    const provider = new GoogleAuthProvider()
    try {
      const result = await signInWithPopup(auth, provider)
      await syncCollaborator(result.user)
      toast.success(`Welcome, ${result.user.displayName}!`)
      onClose()
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  const setupRecaptcha = () => {
    if ((window as any).recaptchaVerifier) return
    (window as any).recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
      size: 'invisible'
    })
  }

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      setupRecaptcha()
      const verifier = (window as any).recaptchaVerifier
      const result = await signInWithPhoneNumber(auth, phoneNumber, verifier)
      setConfirmationResult(result)
      setMethod('OTP')
      toast.success("OTP sent to your device!")
    } catch (error: any) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!confirmationResult) return
    setLoading(true)
    try {
      const result = await confirmationResult.confirm(otp)
      await syncCollaborator(result.user)
      toast.success("Authentication successful!")
      onClose()
    } catch (error: any) {
      toast.error("Invalid OTP")
    } finally {
      setLoading(false)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md glass-card border border-white/10 rounded-3xl p-8 shadow-2xl overflow-hidden"
          >
            {/* Background Glow */}
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-neon-cyan/20 rounded-full blur-[80px]" />
            <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-neon-purple/20 rounded-full blur-[80px]" />

            <button 
              onClick={onClose}
              className="absolute top-6 right-6 text-text-muted hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-neon-cyan/10 border border-neon-cyan/20 mb-4">
                <Globe className="w-8 h-8 text-neon-cyan" />
              </div>
              <h2 className="text-2xl font-bold text-white font-grotesk">Collaboration Portal</h2>
              <p className="text-text-muted text-sm mt-2">Join my network and let&apos;s build the future together.</p>
            </div>

            <div id="recaptcha-container"></div>

            {method === 'SELECT' && (
              <div className="space-y-4">
                <button 
                  onClick={handleGoogleLogin}
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-3 py-4 rounded-xl bg-white text-black font-bold hover:bg-white/90 transition-all disabled:opacity-50"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                    <>
                      <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                      </svg>
                      Continue with Google
                    </>
                  )}
                </button>
                
                <div className="relative flex items-center py-2">
                  <div className="flex-grow border-t border-white/10"></div>
                  <span className="flex-shrink mx-4 text-text-muted text-xs font-mono uppercase tracking-widest">OR</span>
                  <div className="flex-grow border-t border-white/10"></div>
                </div>

                <button 
                  onClick={() => setMethod('PHONE')}
                  className="w-full flex items-center justify-center gap-3 py-4 rounded-xl glass-card border border-white/10 text-white font-bold hover:bg-white/5 transition-all"
                >
                  <Phone className="w-5 h-5 text-neon-purple" />
                  Sign in with Phone
                </button>
              </div>
            )}

            {method === 'PHONE' && (
              <form onSubmit={handlePhoneSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-mono text-text-muted uppercase tracking-wider pl-1 font-bold">Phone Number</label>
                  <input 
                    required
                    type="tel"
                    placeholder="+91 00000 00000"
                    value={phoneNumber}
                    onChange={e => setPhoneNumber(e.target.value)}
                    className="w-full bg-bg/50 border border-white/10 rounded-xl py-4 px-4 text-white focus:outline-none focus:border-neon-cyan transition-all"
                  />
                </div>
                <div className="flex gap-4">
                  <button 
                    type="button"
                    onClick={() => setMethod('SELECT')}
                    className="flex-1 py-3 rounded-xl border border-white/10 text-white hover:bg-white/5"
                  >
                    Back
                  </button>
                  <button 
                    type="submit"
                    disabled={loading}
                    className="flex-1 py-3 rounded-xl bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/50 hover:bg-neon-cyan/30 disabled:opacity-50 flex items-center justify-center"
                  >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Send OTP"}
                  </button>
                </div>
              </form>
            )}

            {method === 'OTP' && (
              <form onSubmit={handleOtpSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-mono text-text-muted uppercase tracking-wider pl-1 font-bold">Verification code</label>
                  <input 
                    required
                    type="text"
                    placeholder="Enter 6-digit OTP"
                    value={otp}
                    onChange={e => setOtp(e.target.value)}
                    className="w-full bg-bg/50 border border-white/10 rounded-xl py-4 px-4 text-white text-center tracking-[1em] text-xl focus:outline-none focus:border-neon-purple transition-all"
                  />
                </div>
                <div className="flex gap-4">
                  <button 
                    type="button"
                    onClick={() => setMethod('PHONE')}
                    className="flex-1 py-3 rounded-xl border border-white/10 text-white hover:bg-white/5"
                  >
                    Back
                  </button>
                  <button 
                    type="submit"
                    disabled={loading}
                    className="flex-1 py-3 rounded-xl bg-neon-purple/20 text-neon-purple border border-neon-purple/50 hover:bg-neon-purple/30 disabled:opacity-50 flex items-center justify-center"
                  >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Verify Identity"}
                  </button>
                </div>
              </form>
            )}

            <p className="text-[10px] text-text-muted mt-8 text-center uppercase tracking-widest leading-relaxed">
              By continuing, you agree to the collaborator terms of service and JR tech solutions privacy protocols.
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
