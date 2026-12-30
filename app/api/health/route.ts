import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function GET() {
  const start = Date.now()
  let dbHost = 'unknown'

  try {
    const raw = process.env.DATABASE_URL
    if (raw) {
      const u = new URL(raw)
      dbHost = `${u.hostname}:${u.port || 'default'}`
    }
  } catch {
    dbHost = 'invalid-url'
  }

  try {
    const [projects, users, configs, messages] = await Promise.all([
      prisma.project.count(),
      prisma.user.count(),
      prisma.siteConfig.count(),
      prisma.message.count(),
    ])

    return NextResponse.json({
      ok: true,
      db: 'connected',
      latencyMs: Date.now() - start,
      host: dbHost,
      counts: { projects, users, configs, messages },
    })
  } catch (error: any) {
    const looksLikeSupabasePoolerMismatch =
      dbHost.includes('.supabase.co:6543')

    return NextResponse.json(
      {
        ok: false,
        db: 'unreachable',
        latencyMs: Date.now() - start,
        host: dbHost,
        error: error?.code || error?.name || 'DB_CONNECTION_ERROR',
        hint: looksLikeSupabasePoolerMismatch
          ? 'Port 6543 on Supabase requires the pooler host (aws-0-<region>.pooler.supabase.com:6543) with username postgres.<project-ref>, not db.<project-ref>.supabase.co.'
          : 'Verify DATABASE_URL in environment variables and confirm your database project is active (not paused).',
      },
      { status: 503 }
    )
  }
}
