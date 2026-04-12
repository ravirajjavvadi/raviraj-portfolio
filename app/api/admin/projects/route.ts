import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    
    // Auto generate slug if missing
    const slug = body.slug || body.title.toLowerCase().replaceAll(' ', '-')

    const project = await prisma.project.create({
      data: {
        title: body.title,
        slug,
        description: body.description,
        longDesc: body.longDesc || "",
        techStack: JSON.stringify(body.techStack || []),
        images: JSON.stringify(body.images || []),
        githubUrl: body.githubUrl || "",
        liveUrl: body.liveUrl || "",
        apkUrl: body.apkUrl || "",
        category: body.category || "web",
        featured: body.featured || false,
        status: body.status || "live",
        order: body.order || 0,
      }
    })

    return NextResponse.json(project)
  } catch (error) {
    console.error('Create project error:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
