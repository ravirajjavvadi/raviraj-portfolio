import { ProjectList } from '@/components/admin/ProjectList'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export default async function AdminProjectsPage() {
  let projects: any[] = []
  try {
    projects = await prisma.project.findMany({
      orderBy: { order: 'asc' },
    })
  } catch (err) {
    console.error('Admin Projects Fetch Error:', err)
  }

  return <ProjectList initialProjects={projects} />
}
