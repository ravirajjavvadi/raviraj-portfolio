import { ResumeViewer } from '@/components/sections/ResumeViewer'
import { getResumeUrl } from '@/lib/data'

export const revalidate = 60

export default async function ResumePage() {
  const resumeUrl = await getResumeUrl()

  return <ResumeViewer resumeUrl={resumeUrl} />
}
