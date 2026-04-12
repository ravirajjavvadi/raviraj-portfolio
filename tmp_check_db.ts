import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const users = await prisma.user.count()
  const projects = await prisma.project.count()
  const skills = await prisma.skill.count()
  const configs = await prisma.siteConfig.count()
  
  console.log('--- DB STATUS ---')
  console.log('Users:', users)
  console.log('Projects:', projects)
  console.log('Skills:', skills)
  console.log('Configs:', configs)
  
  if (projects > 0) {
    const p = await prisma.project.findFirst()
    console.log('Sample Project:', JSON.stringify(p, null, 2))
  }
}

main()
  .catch(e => console.error(e))
  .finally(() => prisma.$disconnect())
