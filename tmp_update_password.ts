import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const newPassword = 'Sandhya@5974'
  const email = 'ravirajjavvadi@gmail.com'
  
  console.log(`🔐 Updating password for ${email}...`)
  
  const hashedPassword = await bcrypt.hash(newPassword, 12)
  
  await prisma.user.update({
    where: { email },
    data: { password: hashedPassword }
  })
  
  console.log('✅ Password updated successfully in database!')
}

main()
  .catch(e => console.error(e))
  .finally(() => prisma.$disconnect())
