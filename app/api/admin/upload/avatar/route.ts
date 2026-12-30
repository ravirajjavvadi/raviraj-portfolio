import { NextResponse } from 'next/server'
import { revalidatePath, revalidateTag } from 'next/cache'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { CACHE_TAGS, DEFAULT_HERO_PROFILE } from '@/lib/data'
import { isCloudinaryConfigured, uploadBufferToCloudinary } from '@/lib/cloudinary'
import { safeParseJson } from '@/lib/validators'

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
      return NextResponse.json({ error: 'No image uploaded' }, { status: 400 })
    }

    if (!file.type.startsWith('image/')) {
      return NextResponse.json({ error: 'File must be an image' }, { status: 400 })
    }

    if (file.size > 4 * 1024 * 1024) {
      return NextResponse.json({ error: 'Image must be under 4MB' }, { status: 400 })
    }

    if (!isCloudinaryConfigured()) {
      return NextResponse.json(
        {
          error:
            'Avatar cloud upload requires Cloudinary env vars (CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET).',
        },
        { status: 503 }
      )
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    const uploaded = await uploadBufferToCloudinary(buffer, {
      folder: 'portfolio/avatars',
      resourceType: 'image',
      publicId: 'hero-avatar',
    })

    const existing = await prisma.siteConfig.findUnique({ where: { key: 'hero_profile' } })
    const current = existing?.value
      ? safeParseJson(existing.value, DEFAULT_HERO_PROFILE)
      : DEFAULT_HERO_PROFILE

    await prisma.siteConfig.upsert({
      where: { key: 'hero_profile' },
      update: { value: JSON.stringify({ ...current, imageUrl: uploaded.url }) },
      create: { key: 'hero_profile', value: JSON.stringify({ ...current, imageUrl: uploaded.url }) },
    })

    revalidateTag(CACHE_TAGS.siteConfig)
    revalidatePath('/')

    return NextResponse.json({ url: uploaded.url })
  } catch (error) {
    console.error('Avatar upload error:', error)
    return NextResponse.json({ error: 'Failed to upload avatar' }, { status: 500 })
  }
}
