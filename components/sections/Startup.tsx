'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { STARTUP_INFO } from '@/constants/data'
import { Rocket, Target, Globe, Zap, ArrowRight } from 'lucide-react'

export function StartupSection() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <section id="startup" className="relative py-32 overflow-hidden border-t border-white/5">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-bg opacity-90 z-10" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, rgba(0, 245, 255, 0.15) 0%, transparent 50%),
                             radial-gradient(circle at 100% 0%, rgba(124, 58, 237, 0.15) 0%, transparent 50%)`,
          }}
        />
        {/* Animated grid perspective */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
            transform: 'perspective(500px) rotateX(60deg) translateY(-100px) translateZ(-200px)',
          }}
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Branding & Vision */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm border border-neon-cyan/30 bg-neon-cyan/5 text-neon-cyan text-xs font-mono mb-8 uppercase tracking-widest">
              <Rocket className="w-3 h-3" /> Founded {STARTUP_INFO.founded}
            </div>
            
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black font-grotesk tracking-tighter mb-4">
              <span className="text-white">JR Tech</span><br />
              <span className="gradient-text">Solutions</span>
            </h2>
            
            <p className="text-xl font-mono text-neon-purple mb-8">
              &quot; {STARTUP_INFO.tagline} &quot;
            </p>

            <div className="space-y-6">
              <div className="glass-card border-none bg-white/5 p-6 rounded-2xl border-l-2 border-l-neon-cyan">
                <h4 className="flex items-center gap-2 font-grotesk font-bold text-white mb-2">
                  <Target className="w-4 h-4 text-neon-cyan" /> Mission
                </h4>
                <p className="text-text-secondary text-sm leading-relaxed">{STARTUP_INFO.mission}</p>
              </div>
              
              <div className="glass-card border-none bg-white/5 p-6 rounded-2xl border-l-2 border-l-neon-purple">
                <h4 className="flex items-center gap-2 font-grotesk font-bold text-white mb-2">
                  <Globe className="w-4 h-4 text-neon-purple" /> Vision
                </h4>
                <p className="text-text-secondary text-sm leading-relaxed">{STARTUP_INFO.vision}</p>
              </div>
            </div>
            
            <button className="mt-8 flex items-center gap-2 text-sm font-mono text-text-muted hover:text-neon-cyan transition-colors group">
              Explore the JR ecosystem <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          {/* Right: Goals Roadmap */}
          <div ref={ref} className="relative">
            {/* Holographic wrapper */}
            <div className="absolute inset-0 bg-gradient-to-tr from-neon-cyan/10 to-neon-purple/10 rounded-3xl blur-xl" />
            
            <div className="relative glass-card border border-white/10 rounded-3xl p-8 bg-bg/80 backdrop-blur-2xl overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink" />
              
              <h3 className="font-grotesk font-bold text-xl text-white mb-8 flex items-center gap-3">
                <Zap className="w-5 h-5 text-neon-pink" /> Strategic Goals
              </h3>

              <div className="space-y-6 relative">
                <div className="absolute left-2.5 top-2 bottom-2 w-px bg-white/10" />
                
                {STARTUP_INFO.goals.map((goal, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: i * 0.15 + 0.3 }}
                    className="flex items-start gap-4 relative z-10"
                  >
                    <div className="w-5 h-5 rounded-full bg-bg border-2 border-neon-cyan flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-text-secondary w-full glass-card border border-white/5 p-3 rounded-lg group hover:border-neon-cyan/30 transition-colors">
                      {goal}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
