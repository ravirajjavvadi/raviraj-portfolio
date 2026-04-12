import { prisma } from '@/lib/db'
import { ProjectList } from '@/components/admin/ProjectList'

export default async function AdminProjectsPage() {
  const projects = await prisma.project.findMany({
    orderBy: { order: 'asc' },
  })

  return <ProjectList initialProjects={projects} />
}
