import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'
import { PROJECTS_DATA, SKILLS_DATA, ACHIEVEMENTS_DATA, PERSONAL_INFO, STARTUP_INFO } from '../constants/data'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Admin user
  const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'Sandhya@5974', 12)
  await prisma.user.upsert({
    where: { email: process.env.ADMIN_EMAIL || 'ravirajjavvadi@gmail.com' },
    update: {},
    create: {
      email: process.env.ADMIN_EMAIL || 'ravirajjavvadi@gmail.com',
      password: hashedPassword,
      name: 'Javvadi Ravi Raj',
      role: 'ADMIN',
    },
  })
  console.log('✅ Admin user created')

  // Projects
  for (const project of PROJECTS_DATA) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: {},
      create: {
        title: project.title,
        slug: project.slug,
        description: project.description,
        longDesc: project.longDesc,
        techStack: JSON.stringify(project.techStack),
        images: JSON.stringify(project.images),
        githubUrl: project.githubUrl,
        liveUrl: project.liveUrl,
        category: project.category,
        featured: project.featured,
        status: project.status,
        order: project.order,
      },
    })
  }
  console.log(`✅ ${PROJECTS_DATA.length} projects seeded`)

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
  console.log(`✅ ${SKILLS_DATA.length} skills seeded`)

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
  console.log(`✅ ${ACHIEVEMENTS_DATA.length} achievements seeded`)

  // Site Config
  const configs = [
    { key: 'profile_image', value: '/profile.jpg' },
    { key: 'resume_url', value: '/resume.pdf' },
    { key: 'hero_tagline', value: PERSONAL_INFO.tagline },
    { key: 'about_bio', value: PERSONAL_INFO.bio },
    { key: 'startup_mission', value: STARTUP_INFO.mission },
    { key: 'startup_vision', value: STARTUP_INFO.vision },
    { key: 'visitor_count', value: '0' },
    { key: 'site_name', value: 'Javvadi Ravi Raj Portfolio' },
    { key: 'contact_email', value: PERSONAL_INFO.email },
    { key: 'github_url', value: PERSONAL_INFO.github },
    { key: 'linkedin_url', value: PERSONAL_INFO.linkedin },
  ]
  for (const cfg of configs) {
    await prisma.siteConfig.upsert({ where: { key: cfg.key }, update: {}, create: cfg })
  }
  console.log('✅ Site config seeded')

  console.log('\n🚀 Database seeded successfully!')
  console.log('👤 Admin login: ravirajjavvadi@gmail.com / [New Password]')
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
