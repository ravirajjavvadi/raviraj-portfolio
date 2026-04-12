'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, User, Mail, MessageSquare, Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'

export function ContactSection() {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      
      if (!res.ok) throw new Error('Failed to send message')
      
      toast.success("Message transmitted securely!")
      setFormData({ name: '', email: '', subject: '', message: '' })
      ;(e.target as HTMLFormElement).reset()
    } catch (error) {
      toast.error("Transmission failed. Please try again.")
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="section-base relative">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="section-label justify-center">06 // INITIATE COMMS</div>
          <h2 className="section-title">
            Let&apos;s <span className="gradient-text">Build Something</span>
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Whether for collaboration, consultation, or visionary ideas — ping my neural network.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <form 
            onSubmit={handleSubmit}
            className="glass-card border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden"
          >
            {/* Decorative background vectors */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-radial from-neon-cyan/10 to-transparent pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-radial from-neon-purple/10 to-transparent pointer-events-none" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
              <div className="space-y-2">
                <label className="text-xs font-mono text-text-muted uppercase tracking-wider pl-1">Identification</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your Name"
                    className="w-full bg-bg/50 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder:text-text-muted/50 focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-text-muted uppercase tracking-wider pl-1">Return Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your.email@server.com"
                    className="w-full bg-bg/50 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder:text-text-muted/50 focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all"
                  />
                </div>
              </div>

              <div className="md:col-span-2 space-y-2">
                <label className="text-xs font-mono text-text-muted uppercase tracking-wider pl-1">Protocol Header</label>
                <input
                  required
                  type="text"
                  value={formData.subject}
                  onChange={e => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Subject Matter"
                  className="w-full bg-bg/50 border border-white/10 rounded-xl py-3 px-4 text-sm text-white placeholder:text-text-muted/50 focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all"
                />
              </div>

              <div className="md:col-span-2 space-y-2">
                <label className="text-xs font-mono text-text-muted uppercase tracking-wider pl-1">Encrypted Payload</label>
                <div className="relative">
                  <MessageSquare className="absolute left-4 top-4 w-4 h-4 text-text-muted" />
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Type your message here..."
                    className="w-full bg-bg/50 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder:text-text-muted/50 focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all resize-none"
                  />
                </div>
              </div>

              <div className="md:col-span-2 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-neon btn-neon-primary justify-center py-4 text-sm disabled:opacity-70 disabled:cursor-not-allowed group"
                >
                  {loading ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> Transmitting...</>
                  ) : (
                    <><Send className="w-4 h-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" /> Transmit Message</>
                  )}
                </button>
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
