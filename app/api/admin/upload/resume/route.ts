import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { writeFile, mkdir } from 'fs/promises'
import path from 'path'
import { prisma } from '@/lib/db'

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const formData = await req.formData()
    const file = formData.get('file') as File
    
    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 })
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    const uploadDir = path.join(process.cwd(), 'public', 'resumes')
    try {
      await mkdir(uploadDir, { recursive: true })
    } catch (e) {
      // Ignore if directory already exists
    }

    const filename = `resume_${Date.now()}.pdf`
    const filePath = path.join(uploadDir, filename)
    await writeFile(filePath, buffer)

    const resumeUrl = `/resumes/${filename}`

    // Update SiteConfig immediately with JSON stringified value
    await prisma.siteConfig.upsert({
      where: { key: 'resume_url' },
      update: { value: JSON.stringify(resumeUrl) },
      create: { key: 'resume_url', value: JSON.stringify(resumeUrl) }
    })

    return NextResponse.json({ url: resumeUrl })
  } catch (error) {
    console.error('Resume upload error:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
