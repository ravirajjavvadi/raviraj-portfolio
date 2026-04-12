import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export const dynamic = 'force-dynamic'


export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const key = searchParams.get('key') || 'hero_profile'

    const config = await prisma.siteConfig.findUnique({
      where: { key }
    })
    
    if (!config) {
      if (key === 'hero_profile') {
        return NextResponse.json({
          type: "TEXT",
          text: "RR",
          theme: "neon-cyan"
        })
      }
      return NextResponse.json(null)
    }
    
    try {
      let val = JSON.parse(config.value)
      // Beast level safety: check for double-stringified quotes
      if (typeof val === 'string' && val.startsWith('"') && val.endsWith('"')) {
        try { val = JSON.parse(val) } catch {}
      }
      return NextResponse.json(val)
    } catch (e) {
      // If it's not JSON, return the raw value
      // But first check if the raw value itself has extra quotes
      let rawVal = config.value
      if (rawVal.startsWith('"') && rawVal.endsWith('"')) {
        rawVal = rawVal.slice(1, -1)
      }
      return NextResponse.json(rawVal)
    }
  } catch (error) {
    console.error('Failed to get site config:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}

export async function PUT(req: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    // Support either { key, value } or raw JSON body which defaults to hero_profile
    const key = body.key || 'hero_profile'
    const value = body.value || body

    const config = await prisma.siteConfig.upsert({
      where: { key },
      update: { value: JSON.stringify(value) },
      create: { key, value: JSON.stringify(value) }
    })

    return NextResponse.json(JSON.parse(config.value))
  } catch (error) {
    console.error('Failed to update site config:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
