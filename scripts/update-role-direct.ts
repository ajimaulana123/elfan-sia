/**
 * Script: Update KARYAWAN role to GURU (Direct SQL)
 * Usage: npx tsx scripts/update-role-direct.ts
 * 
 * This script uses raw SQL to avoid Prisma enum validation issues
 */

import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🚀 Starting role update: KARYAWAN → GURU')
  console.log('=' .repeat(50))
  console.log('')

  try {
    // Step 1: Check current data using raw SQL
    console.log('📊 Step 1: Checking current data...')
    
    const beforeUpdate: any[] = await prisma.$queryRaw`
      SELECT role, COUNT(*) as count
      FROM users
      GROUP BY role
      ORDER BY role
    `

    console.log('\n📋 Current role distribution:')
    for (const row of beforeUpdate) {
      console.log(`  - ${row.role}: ${row.count} users`)
    }

    // Show users with KARYAWAN role
    const karyawanUsers: any[] = await prisma.$queryRaw`
      SELECT u.email, p."namaLengkap"
      FROM users u
      LEFT JOIN profiles p ON u.id = p."userId"
      WHERE u.role = 'KARYAWAN'
      ORDER BY u.email
    `

    if (karyawanUsers.length > 0) {
      console.log('\n👥 Users with KARYAWAN role:')
      karyawanUsers.forEach((user, index) => {
        console.log(`  ${index + 1}. ${user.email} - ${user.namaLengkap || 'No name'}`)
      })
      console.log(`\n📊 Total KARYAWAN users: ${karyawanUsers.length}`)
    } else {
      console.log('\n✅ No users with KARYAWAN role found.')
      console.log('   All users already updated or no KARYAWAN users exist.')
      return
    }

    // Step 2: Update KARYAWAN to GURU using raw SQL
    console.log('\n🔄 Step 2: Updating KARYAWAN → GURU...')
    
    const updateResult: any = await prisma.$executeRaw`
      UPDATE users 
      SET role = 'GURU' 
      WHERE role = 'KARYAWAN'
    `

    console.log(`✅ Updated ${updateResult} users`)

    // Step 3: Verify the update
    console.log('\n📊 Step 3: Verifying update...')
    
    const afterUpdate: any[] = await prisma.$queryRaw`
      SELECT role, COUNT(*) as count
      FROM users
      GROUP BY role
      ORDER BY role
    `

    console.log('\n📋 New role distribution:')
    for (const row of afterUpdate) {
      console.log(`  - ${row.role}: ${row.count} users`)
    }

    // Check if any KARYAWAN still exists
    const remainingKaryawan: any[] = await prisma.$queryRaw`
      SELECT COUNT(*) as count
      FROM users
      WHERE role = 'KARYAWAN'
    `

    const remaining = Number(remainingKaryawan[0].count)

    if (remaining === 0) {
      console.log('\n✅ SUCCESS! All KARYAWAN users have been updated to GURU')
    } else {
      console.log(`\n⚠️  WARNING: ${remaining} KARYAWAN users still exist`)
    }

    // Show all GURU users
    const guruUsers: any[] = await prisma.$queryRaw`
      SELECT u.email, p."namaLengkap"
      FROM users u
      LEFT JOIN profiles p ON u.id = p."userId"
      WHERE u.role = 'GURU'
      ORDER BY u.email
    `

    console.log('\n👨‍🏫 All GURU users:')
    guruUsers.forEach((user, index) => {
      console.log(`  ${index + 1}. ${user.email} - ${user.namaLengkap || 'No name'}`)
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
