import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'
import { PROJECTS_DATA, SKILLS_DATA, ACHIEVEMENTS_DATA, PERSONAL_INFO, STARTUP_INFO } from '../constants/data'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Syncing database...')

  // Admin user (only created/updated when ADMIN_PASSWORD is supplied)
  const adminEmail = process.env.ADMIN_EMAIL || 'ravirajjavvadi@gmail.com'
  const adminPassword = process.env.ADMIN_PASSWORD
  if (adminPassword) {
    const hashedPassword = await bcrypt.hash(adminPassword, 12)
    await prisma.user.upsert({
      where: { email: adminEmail },
      update: {},
      create: {
        email: adminEmail,
        password: hashedPassword,
        name: PERSONAL_INFO.name,
        role: 'ADMIN',
      },
    })
    console.log('✅ Admin user synced')
  } else {
    console.log('⚠️  Skipped admin user seed (ADMIN_PASSWORD env var not set)')
  }

  // Projects (idempotent upsert synced with constants/data.ts)
  for (const project of PROJECTS_DATA) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: {
        title: project.title,
        description: project.description,
        longDesc: project.longDesc,
        techStack: JSON.stringify(project.techStack),
        images: JSON.stringify(project.images || []),
        githubUrl: project.githubUrl || '',
        liveUrl: project.liveUrl || '',
        apkUrl: ('apkUrl' in project ? project.apkUrl : '') || '',
        category: project.category.toLowerCase(),
        featured: project.featured,
        status: project.status,
        order: project.order,
      },
      create: {
        title: project.title,
        slug: project.slug,
        description: project.description,
        longDesc: project.longDesc,
        techStack: JSON.stringify(project.techStack),
        images: JSON.stringify(project.images || []),
        githubUrl: project.githubUrl || '',
        liveUrl: project.liveUrl || '',
        apkUrl: ('apkUrl' in project ? project.apkUrl : '') || '',
        category: project.category.toLowerCase(),
        featured: project.featured,
        status: project.status,
        order: project.order,
      },
    })
  }
  console.log(`✅ ${PROJECTS_DATA.length} projects synced`)

  // Skills
  for (let i = 0; i < SKILLS_DATA.length; i++) {
    const skill = SKILLS_DATA[i]
    const existing = await prisma.skill.findFirst({ where: { name: skill.name } })
    if (!existing) {
      await prisma.skill.create({
        data: {
          name: skill.name,
          icon: skill.icon,
          category: skill.category,
          proficiency: skill.proficiency,
          color: skill.color,
          order: i,
        },
      })
    }
  }
  console.log(`✅ ${SKILLS_DATA.length} skills synced`)

  // Achievements as certificates
  for (const ach of ACHIEVEMENTS_DATA) {
    const existing = await prisma.certificate.findFirst({ where: { title: ach.title } })
    if (!existing) {
      await prisma.certificate.create({
        data: {
          title: ach.title,
          issuer: ach.issuer,
          date: ach.date,
          category: ach.category,
        },
      })
    }
  }
  console.log(`✅ ${ACHIEVEMENTS_DATA.length} achievements synced`)

  // Site Config defaults (does not overwrite existing admin customizations)
  const configs = [
    {
      key: 'hero_profile',
      value: JSON.stringify({ type: 'TEXT', text: 'RR', theme: 'neon-cyan' }),
    },
    {
      key: 'site_identity',
      value: JSON.stringify({
        name: PERSONAL_INFO.name,
        role: PERSONAL_INFO.roles[0],
        tagline: PERSONAL_INFO.tagline,
      }),
    },
    { key: 'profile_image', value: JSON.stringify('/profile.jpg') },
    { key: 'resume_url', value: JSON.stringify('/resume.jpg') },
    { key: 'hero_tagline', value: JSON.stringify(PERSONAL_INFO.tagline) },
    { key: 'about_bio', value: JSON.stringify(PERSONAL_INFO.bio) },
    { key: 'startup_mission', value: JSON.stringify(STARTUP_INFO.mission) },
    { key: 'startup_vision', value: JSON.stringify(STARTUP_INFO.vision) },
    { key: 'site_name', value: JSON.stringify('Javvadi Ravi Raj Portfolio') },
    { key: 'contact_email', value: JSON.stringify(PERSONAL_INFO.email) },
    { key: 'github_url', value: JSON.stringify(PERSONAL_INFO.github) },
    { key: 'linkedin_url', value: JSON.stringify(PERSONAL_INFO.linkedin) },
  ]
  for (const cfg of configs) {
    await prisma.siteConfig.upsert({ where: { key: cfg.key }, update: {}, create: cfg })
  }
  console.log('✅ Site config synced')

  console.log('\n🚀 Database synced successfully!')
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
