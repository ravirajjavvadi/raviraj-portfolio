import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function POST(req: Request) {
  try {
    const { firebaseUid, name, email, phoneNumber } = await req.json()

    if (!firebaseUid) {
      return NextResponse.json({ error: 'Missing firebaseUid' }, { status: 400 })
    }

    const collaborator = await prisma.collaborator.upsert({
      where: { firebaseUid },
      update: {
        name: name || undefined,
        email: email || undefined,
        phoneNumber: phoneNumber || undefined,
      },
      create: {
        firebaseUid,
        name: name || null,
        email: email || null,
        phoneNumber: phoneNumber || null,
        status: 'pending',
      }
    })

    return NextResponse.json(collaborator)
  } catch (error) {
    console.error('Failed to sync collaborator:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
