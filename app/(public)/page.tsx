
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
  const [configRes, projects] = await Promise.all([
    prisma.siteConfig.findUnique({
      where: { key: 'hero_profile' }
    }),
    prisma.project.findMany({
      orderBy: { order: 'asc' }
    })
  ])
  
  const heroProfile = configRes 
    ? JSON.parse(configRes.value) 
    : { type: 'TEXT', text: 'RR', theme: 'neon-cyan' }

  return (
    <main className="relative bg-bg">
      <CursorGlow />
      <ScrollProgress />

      <HeroSection heroProfile={heroProfile} />
      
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
