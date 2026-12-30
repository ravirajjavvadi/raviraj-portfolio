import { NextResponse } from 'next/server'
import { revalidatePath, revalidateTag } from 'next/cache'
import { prisma } from '@/lib/db'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { CACHE_TAGS, DEFAULT_HERO_PROFILE, DEFAULT_IDENTITY } from '@/lib/data'
import { safeParseJson } from '@/lib/validators'

export const dynamic = 'force-dynamic'

function isAdmin(session: any): boolean {
  return Boolean(session?.user && (session.user as any).role === 'ADMIN')
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const key = searchParams.get('key') || 'hero_profile'

    const config = await prisma.siteConfig.findUnique({
      where: { key },
    })

    if (!config) {
      if (key === 'hero_profile') {
        return NextResponse.json(DEFAULT_HERO_PROFILE)
      }
      if (key === 'site_identity') {
        return NextResponse.json(DEFAULT_IDENTITY)
      }
      if (key === 'resume_url') {
        return NextResponse.json('/resume.jpg')
      }
      return NextResponse.json(null)
    }

    const parsed = safeParseJson<any>(config.value, config.value)
    return NextResponse.json(parsed)
  } catch (error) {
    console.error('Failed to get site config:', error)
    return NextResponse.json({ error: 'Database unavailable' }, { status: 503 })
  }
}

export async function PUT(req: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!isAdmin(session)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const key = typeof body?.key === 'string' && body.key.trim() ? body.key.trim() : 'hero_profile'
    const hasExplicitValue = body && Object.prototype.hasOwnProperty.call(body, 'value')
    const rawValue = hasExplicitValue ? body.value : body

    if (rawValue === undefined) {
      return NextResponse.json({ error: 'Missing config value' }, { status: 400 })
    }

    const serialized = JSON.stringify(rawValue)

    const config = await prisma.siteConfig.upsert({
      where: { key },
      update: { value: serialized },
      create: { key, value: serialized },
    })

    revalidateTag(CACHE_TAGS.siteConfig)
    revalidatePath('/')
    revalidatePath('/resume')

    return NextResponse.json(safeParseJson<any>(config.value, rawValue))
  } catch (error) {
    console.error('Failed to update site config:', error)
    return NextResponse.json({ error: 'Failed to save configuration' }, { status: 500 })
  }
}
