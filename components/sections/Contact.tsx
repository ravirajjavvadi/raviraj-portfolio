'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, User, Mail, MessageSquare, Loader2, CheckCircle2, Github, Linkedin, Phone } from 'lucide-react'
import toast from 'react-hot-toast'
import { PERSONAL_INFO } from '@/constants/data'
import { playClick, playHover, playSuccess } from '@/lib/sound'

export function ContactSection() {
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    playClick()
    setLoading(true)

    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.error || 'Failed to send message')
      }

      playSuccess()
      setSent(true)
      toast.success('Transmission received!')
      setFormData({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setSent(false), 5000)
    } catch (error: any) {
      toast.error(error?.message || 'Transmission failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="section-base relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-12 sm:mb-16"
        >
          <div className="section-label justify-center">06 // COMMS PORTAL</div>
          <h2 className="section-title text-[#F8FAFC]">
            Let&apos;s <span className="gradient-text">Build Together</span>
          </h2>
          <p className="section-subtitle mt-3">
            AI systems, product engineering, collaborations, or bold ideas — send a signal straight to my inbox.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left Direct Channels Rail */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {[
              {
                icon: <Mail className="w-4 h-4 text-[#FF8A33]" />,
                label: 'Email',
                value: PERSONAL_INFO.email,
                href: `mailto:${PERSONAL_INFO.email}`,
              },
              {
                icon: <Phone className="w-4 h-4 text-[#FBBF24]" />,
                label: 'Phone',
                value: PERSONAL_INFO.phone,
                href: `tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`,
              },
              {
                icon: <Linkedin className="w-4 h-4 text-[#FF8A33]" />,
                label: 'LinkedIn',
                value: 'in/raviraj-javvadi512',
                href: PERSONAL_INFO.linkedin,
              },
              {
                icon: <Github className="w-4 h-4 text-[#FBBF24]" />,
                label: 'GitHub',
                value: '@ravirajjavvadi',
                href: PERSONAL_INFO.github,
              },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                onMouseEnter={playHover}
                onClick={playClick}
                className="spotlight-card p-5 flex items-center gap-4 group"
              >
                <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0 group-hover:border-[#FF6B00]/45 transition-colors">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">{item.label}</div>
                  <div className="text-sm font-medium text-white truncate group-hover:text-[#FBBF24] transition-colors">
                    {item.value}
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* Right Form Console */}
          <div className="lg:col-span-3 spotlight-card p-6 sm:p-9">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full min-h-[340px] flex flex-col items-center justify-center text-center py-10"
                >
                  <div className="w-16 h-16 rounded-2xl bg-[#10B981]/15 border border-[#10B981]/40 flex items-center justify-center mb-5 shadow-[0_0_32px_rgba(16,185,129,0.28)]">
                    <CheckCircle2 className="w-8 h-8 text-[#34D399]" />
                  </div>
                  <h3 className="font-grotesk font-bold text-2xl text-white mb-2">Signal Received</h3>
                  <p className="text-sm text-zinc-400 max-w-sm mb-6">
                    Your message has been logged securely. I&apos;ll respond as soon as possible.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="btn-neon btn-neon-outline text-xs py-2.5 px-5"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5"
                >
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">Name</label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                      <input
                        required
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your name"
                        className="w-full bg-[#050505]/70 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#FF6B00] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">Email</label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                      <input
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@domain.com"
                        className="w-full bg-[#050505]/70 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#FF6B00] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2 space-y-1.5">
                    <label className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">Subject</label>
                    <input
                      required
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="What are we building?"
                      className="w-full bg-[#050505]/70 border border-white/10 rounded-xl py-3 px-4 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#FF6B00] transition-colors"
                    />
                  </div>

                  <div className="sm:col-span-2 space-y-1.5">
                    <label className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider">Message</label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-500" />
                      <textarea
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Share your project, role, or idea..."
                        className="w-full bg-[#050505]/70 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#FF6B00] transition-colors resize-none"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2 pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-neon btn-neon-primary w-full py-3.5 disabled:opacity-60"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" /> Transmitting...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" /> Transmit Message
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
