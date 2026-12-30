import { CursorGlow } from '@/components/shared/CursorGlow'
import { ScrollProgress } from '@/components/shared/ScrollProgress'
import { Preloader } from '@/components/shared/Preloader'
import { HeroSection } from '@/components/sections/Hero'
import { AboutSection } from '@/components/sections/About'
import { SkillsSection } from '@/components/sections/Skills'
import { ProjectsSection } from '@/components/sections/Projects'
import { ExperienceSection } from '@/components/sections/Experience'
import { AchievementsSection } from '@/components/sections/Achievements'
import { StartupSection } from '@/components/sections/Startup'
import { ContactSection } from '@/components/sections/Contact'
import { getPublicHomeData } from '@/lib/data'

export const revalidate = 60

export default async function Home() {
  const { heroProfile, resumeUrl, projects } = await getPublicHomeData()

  return (
    <main className="relative bg-bg overflow-x-hidden">
      <Preloader />
      <CursorGlow />
      <ScrollProgress />

      <HeroSection heroProfile={heroProfile} resumeUrl={resumeUrl} />

      <div className="space-y-8 sm:space-y-12 pb-24">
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
