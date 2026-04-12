import { Navbar } from '@/components/shared/Navbar'
import { Footer } from '@/components/shared/Footer'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  let resumeUrl = '/resume.pdf'
  try {
    const resumeConfig = await prisma.siteConfig.findUnique({
      where: { key: 'resume_url' }
    })
    
    if (resumeConfig) {
      try {
        resumeUrl = JSON.parse(resumeConfig.value)
        if (typeof resumeUrl === 'string' && resumeUrl.startsWith('"')) {
          try { resumeUrl = JSON.parse(resumeUrl) } catch {}
        }
      } catch (e) {
        resumeUrl = resumeConfig.value
      }
    }
  } catch (err) {
    console.error('CRITICAL: Layout Database Error:', err)
  }

  return (
    <>
      <Navbar resumeUrl={resumeUrl} />
      {children}
      <Footer />
    </>
  )
}
