import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function POST(req: Request) {
  try {
    const { name, email, subject, message } = await req.json()

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const newMessage = await prisma.message.create({
      data: {
        name,
        email,
        subject,
        message,
      }
    })

    return NextResponse.json(newMessage)
  } catch (error) {
    console.error('Failed to create message:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
