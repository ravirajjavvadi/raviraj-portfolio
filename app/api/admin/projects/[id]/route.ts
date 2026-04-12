import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = params
    const body = await req.json()

    const project = await prisma.project.update({
      where: { id },
      data: {
        title: body.title,
        description: body.description,
        longDesc: body.longDesc,
        techStack: JSON.stringify(body.techStack),
        images: JSON.stringify(body.images || []),
        githubUrl: body.githubUrl,
        liveUrl: body.liveUrl,
        apkUrl: body.apkUrl,
        category: body.category,
        featured: body.featured,
        status: body.status,
        order: body.order,
      }
    })

    return NextResponse.json(project)
  } catch (error) {
    console.error('Update project error:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = params
    await prisma.project.delete({
      where: { id }
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Delete project error:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
