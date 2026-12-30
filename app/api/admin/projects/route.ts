import { NextResponse } from 'next/server'
import { revalidatePath, revalidateTag } from 'next/cache'
import { prisma } from '@/lib/db'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { CACHE_TAGS } from '@/lib/data'
import { normalizeStringArray, projectSchema, slugify } from '@/lib/validators'

export const dynamic = 'force-dynamic'

function isAdmin(session: any): boolean {
  return Boolean(session?.user && (session.user as any).role === 'ADMIN')
}

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    if (!isAdmin(session)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const projects = await prisma.project.findMany({
      orderBy: { order: 'asc' },
    })
    return NextResponse.json(projects)
  } catch (error) {
    console.error('List projects error:', error)
    return NextResponse.json({ error: 'Database unavailable' }, { status: 503 })
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!isAdmin(session)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const rawBody = await req.json()
    const parsed = projectSchema.safeParse(rawBody)

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid project data' },
        { status: 400 }
      )
    }

    const data = parsed.data
    const baseSlug = slugify(data.slug || data.title) || `project-${Date.now()}`
    let slug = baseSlug
    const existing = await prisma.project.findUnique({ where: { slug } })
    if (existing) {
      slug = `${baseSlug}-${Date.now().toString(36)}`
    }

    const project = await prisma.project.create({
      data: {
        title: data.title,
        slug,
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

    return NextResponse.json(project, { status: 201 })
  } catch (error: any) {
    console.error('Create project error:', error)
    if (error?.code === 'P2002') {
      return NextResponse.json({ error: 'A project with this slug already exists' }, { status: 409 })
    }
    return NextResponse.json({ error: 'Failed to create project' }, { status: 500 })
  }
}
