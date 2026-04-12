import { Navbar } from '@/components/shared/Navbar'
import { Footer } from '@/components/shared/Footer'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const resumeConfig = await prisma.siteConfig.findUnique({
    where: { key: 'resume_url' }
  })
  
  let resumeUrl = '/resume.pdf'
  if (resumeConfig) {
    try {
      resumeUrl = JSON.parse(resumeConfig.value)
      // Safety: in case of double stringification
      if (typeof resumeUrl === 'string' && resumeUrl.startsWith('"') && resumeUrl.endsWith('"')) {
        try { resumeUrl = JSON.parse(resumeUrl) } catch {}
      }
    } catch (e) {
      resumeUrl = resumeConfig.value
      // Clean raw quotes if they exist
      if (resumeUrl.startsWith('"') && resumeUrl.endsWith('"')) {
        resumeUrl = resumeUrl.slice(1, -1)
      }
    }
  }

  return (
    <>
      <Navbar resumeUrl={resumeUrl} />
      {children}
      <Footer />
    </>
  )
}
