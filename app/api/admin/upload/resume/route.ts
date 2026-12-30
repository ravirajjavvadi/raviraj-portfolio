import { NextResponse } from 'next/server'
import { revalidatePath, revalidateTag } from 'next/cache'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { CACHE_TAGS } from '@/lib/data'
import { isCloudinaryConfigured, uploadBufferToCloudinary } from '@/lib/cloudinary'

function isAdmin(session: any): boolean {
  return Boolean(session?.user && (session.user as any).role === 'ADMIN')
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!isAdmin(session)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const formData = await req.formData()
    const file = formData.get('file') as File | null

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 })
    }

    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: 'File must be under 10MB' }, { status: 400 })
    }

    if (!isCloudinaryConfigured()) {
      return NextResponse.json(
        {
          error:
            'Cloud uploads require Cloudinary env vars (CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET). Alternatively, paste a direct URL or /resume.jpg in Settings.',
        },
        { status: 503 }
      )
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    const isImage = file.type.startsWith('image/')

    const uploaded = await uploadBufferToCloudinary(buffer, {
      folder: 'portfolio/resumes',
      resourceType: isImage ? 'image' : 'raw',
      publicId: `resume_${Date.now()}`,
    })

    await prisma.siteConfig.upsert({
      where: { key: 'resume_url' },
      update: { value: JSON.stringify(uploaded.url) },
      create: { key: 'resume_url', value: JSON.stringify(uploaded.url) },
    })

    revalidateTag(CACHE_TAGS.siteConfig)
    revalidatePath('/')
    revalidatePath('/resume')

    return NextResponse.json({ url: uploaded.url })
  } catch (error) {
    console.error('Resume upload error:', error)
    return NextResponse.json({ error: 'Failed to upload resume' }, { status: 500 })
  }
}
