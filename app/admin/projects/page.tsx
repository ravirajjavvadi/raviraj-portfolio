import { ProjectList } from '@/components/admin/ProjectList'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export default async function AdminProjectsPage() {
  const projects = await prisma.project.findMany({
    orderBy: { order: 'asc' },
  })

  return <ProjectList initialProjects={projects} />
}
