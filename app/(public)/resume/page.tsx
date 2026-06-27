import { prisma } from '@/lib/db'
import { ResumeViewer } from '@/components/sections/ResumeViewer'

export const dynamic = 'force-dynamic'

export default async function ResumePage() {
  let resumeUrl = ''

  try {
    const resumeConfig = await prisma.siteConfig.findUnique({
      where: { key: 'resume_url' }
    })
    
    if (resumeConfig) {
      try {
        const parsed = JSON.parse(resumeConfig.value)
        if (parsed) resumeUrl = parsed
      } catch (e) {
        resumeUrl = resumeConfig.value
      }
    }
  } catch (err) {
    console.error('Database Error Fetching Resume:', err)
  }

  return <ResumeViewer resumeUrl={resumeUrl} />
}
