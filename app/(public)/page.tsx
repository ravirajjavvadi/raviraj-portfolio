
import { CursorGlow } from '@/components/shared/CursorGlow'
import { ScrollProgress } from '@/components/shared/ScrollProgress'
import { HeroSection } from '@/components/sections/Hero'
import { AboutSection } from '@/components/sections/About'
import { SkillsSection } from '@/components/sections/Skills'
import { ProjectsSection } from '@/components/sections/Projects'
import { ExperienceSection } from '@/components/sections/Experience'
import { AchievementsSection } from '@/components/sections/Achievements'
import { StartupSection } from '@/components/sections/Startup'
import { ContactSection } from '@/components/sections/Contact'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export default async function Home() {
  let configRes = null
  let projects: any[] = []
  let heroProfile = { type: 'TEXT', text: 'RR', theme: 'neon-cyan' }
  let resumeUrl = '/resume.pdf'

  try {
    const [config, projs, resumeConfig] = await Promise.all([
      prisma.siteConfig.findUnique({ where: { key: 'hero_profile' } }),
      prisma.project.findMany({ orderBy: { order: 'asc' } }),
      prisma.siteConfig.findUnique({ where: { key: 'resume_url' } })
    ])
    configRes = config
    projects = projs

    if (configRes) {
      try {
        heroProfile = JSON.parse(configRes.value)
        if (typeof heroProfile === 'string' && (heroProfile as any).startsWith('{')) {
          try { heroProfile = JSON.parse(heroProfile) } catch {}
        }
      } catch (e) {
        console.warn('Hero config parse fail:', e)
      }
    }
    
    if (resumeConfig) {
      try {
        const parsed = JSON.parse(resumeConfig.value)
        if (parsed) resumeUrl = parsed
      } catch (e) {
        resumeUrl = resumeConfig.value
      }
    }
  } catch (err) {
    console.error('CRITICAL: Home Page Database Error:', err)
  }

  return (
    <main className="relative bg-bg">
      <CursorGlow />
      <ScrollProgress />

      <HeroSection heroProfile={heroProfile} resumeUrl={resumeUrl} />
      
      <div className="space-y-32 pb-32">
        <AboutSection />
        <SkillsSection />
        <ProjectsSection projects={projects} />
        <ExperienceSection />
        <AchievementsSection />
        <StartupSection />
        <ContactSection />
      </div>
    </main>
  )
}
