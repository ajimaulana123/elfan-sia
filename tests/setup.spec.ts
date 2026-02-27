import { test } from '@playwright/test'
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

test.describe.configure({ mode: 'serial' })

test.describe('Setup Test Data', () => {
  test('Create test users', async () => {
    // Create GURU user
    const guruExists = await prisma.user.findUnique({
      where: { email: 'guru@test.com' },
    })

    if (!guruExists) {
      await prisma.user.create({
        data: {
          email: 'guru@test.com',
          password: await bcrypt.hash('guru123', 12),
          role: 'GURU',
        },
      })
      console.log('✅ Created guru@test.com')
    } else {
      console.log('⚠️  guru@test.com already exists')
    }

    // Create ADMIN user
    const adminExists = await prisma.user.findUnique({
      where: { email: 'admin@test.com' },
    })

    if (!adminExists) {
      await prisma.user.create({
        data: {
          email: 'admin@test.com',
          password: await bcrypt.hash('admin123', 12),
          role: 'ADMIN',
        },
      })
      console.log('✅ Created admin@test.com')
    } else {
      console.log('⚠️  admin@test.com already exists')
    }
  })

  test('Clean up existing profiles', async () => {
    // Delete existing profiles for clean test
    const guru = await prisma.user.findUnique({
      where: { email: 'guru@test.com' },
    })

    const admin = await prisma.user.findUnique({
      where: { email: 'admin@test.com' },
    })

    if (guru) {
      await prisma.profile.deleteMany({
        where: { userId: guru.id },
      })
      console.log('✅ Cleaned guru profile')
    }

    if (admin) {
      await prisma.profile.deleteMany({
        where: { userId: admin.id },
      })
      console.log('✅ Cleaned admin profile')
    }
  })

  test.afterAll(async () => {
    await prisma.$disconnect()
  })
})
