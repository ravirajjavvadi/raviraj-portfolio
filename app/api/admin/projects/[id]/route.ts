import { NextResponse } from 'next/server'
import { revalidatePath, revalidateTag } from 'next/cache'
import { prisma } from '@/lib/db'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { CACHE_TAGS } from '@/lib/data'
import { normalizeStringArray, projectSchema } from '@/lib/validators'

function isAdmin(session: any): boolean {
  return Boolean(session?.user && (session.user as any).role === 'ADMIN')
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions)
    if (!isAdmin(session)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = params
    const rawBody = await req.json()
    const parsed = projectSchema.safeParse(rawBody)

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid project data' },
        { status: 400 }
      )
    }

    const data = parsed.data

    const project = await prisma.project.update({
      where: { id },
      data: {
        title: data.title,
        description: data.description,
        longDesc: data.longDesc,
        techStack: JSON.stringify(normalizeStringArray(data.techStack)),
        images: JSON.stringify(normalizeStringArray(data.images)),
        githubUrl: data.githubUrl,
        liveUrl: data.liveUrl,
        apkUrl: data.apkUrl,
        category: data.category.toLowerCase(),
        featured: data.featured,
        status: data.status,
        order: data.order,
      },
    })

    revalidateTag(CACHE_TAGS.projects)
    revalidatePath('/')
    revalidatePath('/admin/projects')

    return NextResponse.json(project)
  } catch (error: any) {
    console.error('Update project error:', error)
    if (error?.code === 'P2025') {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 })
    }
    return NextResponse.json({ error: 'Failed to update project' }, { status: 500 })
  }
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions)
    if (!isAdmin(session)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = params
    await prisma.project.delete({
      where: { id },
    })

    revalidateTag(CACHE_TAGS.projects)
    revalidatePath('/')
    revalidatePath('/admin/projects')

    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error('Delete project error:', error)
    if (error?.code === 'P2025') {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 })
    }
    return NextResponse.json({ error: 'Failed to delete project' }, { status: 500 })
  }
}
