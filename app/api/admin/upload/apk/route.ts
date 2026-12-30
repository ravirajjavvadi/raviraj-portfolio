import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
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

    if (!isCloudinaryConfigured()) {
      return NextResponse.json(
        {
          error:
            'APK uploads on Vercel require Cloudinary or an external release URL (e.g. GitHub Releases). Paste the URL directly in the APK field.',
        },
        { status: 503 }
      )
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_')

    const uploaded = await uploadBufferToCloudinary(buffer, {
      folder: 'portfolio/apks',
      resourceType: 'raw',
      publicId: `${Date.now()}_${safeName}`,
    })

    return NextResponse.json({ url: uploaded.url })
  } catch (error) {
    console.error('APK upload error:', error)
    return NextResponse.json({ error: 'Failed to upload APK' }, { status: 500 })
  }
}
