/**
 * Script: Update KARYAWAN role to GURU
 * Usage: npx tsx scripts/update-role-to-guru.ts
 */

import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🚀 Starting role update: KARYAWAN → GURU')
  console.log('=' .repeat(50))
  console.log('')

  try {
    // Step 1: Check current data
    console.log('📊 Step 1: Checking current data...')
    const beforeUpdate = await prisma.user.groupBy({
      by: ['role'],
      _count: {
        role: true,
      },
    })

    console.log('\n📋 Current role distribution:')
    for (const group of beforeUpdate) {
      console.log(`  - ${group.role}: ${group._count.role} users`)
    }

    // Show users with KARYAWAN role
    const karyawanUsers = await prisma.user.findMany({
      where: { role: 'KARYAWAN' as any },
      select: {
        email: true,
        profile: {
          select: {
            namaLengkap: true,
          },
        },
      },
    })

    if (karyawanUsers.length > 0) {
      console.log('\n👥 Users with KARYAWAN role:')
      karyawanUsers.forEach((user, index) => {
        console.log(`  ${index + 1}. ${user.email} - ${user.profile?.namaLengkap || 'No name'}`)
      })
    } else {
      console.log('\n✅ No users with KARYAWAN role found.')
      console.log('   All users already updated or no KARYAWAN users exist.')
      return
    }

    // Step 2: Update KARYAWAN to GURU
    console.log('\n🔄 Step 2: Updating KARYAWAN → GURU...')
    const updateResult = await prisma.user.updateMany({
      where: { role: 'KARYAWAN' as any },
      data: { role: 'GURU' as any },
    })

    console.log(`✅ Updated ${updateResult.count} users`)

    // Step 3: Verify the update
    console.log('\n📊 Step 3: Verifying update...')
    const afterUpdate = await prisma.user.groupBy({
      by: ['role'],
      _count: {
        role: true,
      },
    })

    console.log('\n📋 New role distribution:')
    for (const group of afterUpdate) {
      console.log(`  - ${group.role}: ${group._count.role} users`)
    }

    // Check if any KARYAWAN still exists
    const remainingKaryawan = await prisma.user.count({
      where: { role: 'KARYAWAN' as any },
    })

    if (remainingKaryawan === 0) {
      console.log('\n✅ SUCCESS! All KARYAWAN users have been updated to GURU')
    } else {
      console.log(`\n⚠️  WARNING: ${remainingKaryawan} KARYAWAN users still exist`)
    }

    // Show all GURU users
    const guruUsers = await prisma.user.findMany({
      where: { role: 'GURU' as any },
      select: {
        email: true,
        profile: {
          select: {
            namaLengkap: true,
          },
        },
      },
    })

    console.log('\n👨‍🏫 All GURU users:')
    guruUsers.forEach((user, index) => {
      console.log(`  ${index + 1}. ${user.email} - ${user.profile?.namaLengkap || 'No name'}`)
    })

    console.log('\n' + '=' .repeat(50))
    console.log('✅ Role update completed successfully!')
    console.log('')
    console.log('📝 Next steps:')
    console.log('  1. Verify in Prisma Studio: npx prisma studio')
    console.log('  2. Test login with GURU account')
    console.log('  3. Check menu "Makul Ajar" is visible')
    console.log('')

  } catch (error) {
    console.error('\n❌ Error during update:', error)
    throw error
  }
}

main()
  .catch((e) => {
    console.error('❌ Fatal error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
