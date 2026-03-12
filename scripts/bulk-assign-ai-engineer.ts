/**
 * Bulk Assign All Mata Kuliah to AI Engineer Prodi
 * 
 * This script assigns all existing mata kuliah (that don't have prodi yet)
 * to the AI Engineer program, including their existing guru assignments.
 */

import prisma from '../lib/prisma'

const AI_ENGINEER_PRODI_ID = '039b9174-5a95-49eb-9ed5-5591c946f858'
const AI_ENGINEER_CODE = 'AE'

async function bulkAssignToAIEngineer() {
  console.log('🚀 Starting bulk assign to AI Engineer prodi...\n')

  try {
    // 1. Get all mata kuliah without prodi
    const mataKuliahList = await prisma.mata_kuliah.findMany({
      where: {
        deletedAt: null,
        mata_kuliah_prodi: {
          none: {
            deletedAt: null
          }
        }
      },
      include: {
        pengajaran_mata_kuliah: {
          where: {
            deletedAt: null,
            mataKuliahId: { not: null } // Old structure
          },
          include: {
            users: {
              include: {
                profile_staff: {
                  select: { namaLengkap: true }
                }
              }
            }
          }
        }
      },
      orderBy: { nama: 'asc' }
    })

    console.log(`📚 Found ${mataKuliahList.length} mata kuliah without prodi\n`)

    if (mataKuliahList.length === 0) {
      console.log('✅ All mata kuliah already have prodi assigned!')
      return
    }

    // 2. Get last sequence number for AE code
    const lastMataKuliahProdi = await prisma.mata_kuliah_prodi.findFirst({
      where: {
        code: {
          startsWith: `${AI_ENGINEER_CODE}-`
        }
      },
      orderBy: {
        code: 'desc'
      },
      select: { code: true }
    })

    let nextSequence = 1
    if (lastMataKuliahProdi) {
      const match = lastMataKuliahProdi.code.match(/-(\d+)$/)
      if (match) {
        nextSequence = parseInt(match[1]) + 1
      }
    }

    console.log(`🔢 Starting sequence: ${AI_ENGINEER_CODE}-${String(nextSequence).padStart(3, '0')}\n`)

    // 3. Process each mata kuliah
    let successCount = 0
    let errorCount = 0

    for (const mk of mataKuliahList) {
      const code = `${AI_ENGINEER_CODE}-${String(nextSequence).padStart(3, '0')}`
      const guruIds = mk.pengajaran_mata_kuliah.map(p => p.guruId)
      const guruNames = mk.pengajaran_mata_kuliah
        .map(p => p.users.profile_staff?.namaLengkap || p.users.email)
        .join(', ')

      try {
        console.log(`📝 Processing: ${mk.nama}`)
        console.log(`   Code: ${code}`)
        console.log(`   SKS: ${mk.sks || 'N/A'}`)
        console.log(`   Guru: ${guruNames || 'None'}`)

        // Create mata_kuliah_prodi
        const mataKuliahProdi = await prisma.mata_kuliah_prodi.create({
          data: {
            id: crypto.randomUUID(),
            mataKuliahId: mk.id,
            prodiId: AI_ENGINEER_PRODI_ID,
            code: code,
            blokKe: null,
            status: true,
            createdAt: new Date(),
            updatedAt: new Date(),
          },
        })

        // Create pengajaran_mata_kuliah for each guru
        if (guruIds.length > 0) {
          await prisma.pengajaran_mata_kuliah.createMany({
            data: guruIds.map(guruId => ({
              id: crypto.randomUUID(),
              guruId,
              mataKuliahProdiId: mataKuliahProdi.id,
              mataKuliahId: null, // New structure
              status: true,
              createdAt: new Date(),
              updatedAt: new Date(),
            }))
          })
          console.log(`   ✅ Assigned ${guruIds.length} guru to ${code}`)
        } else {
          console.log(`   ⚠️  No guru to assign`)
        }

        successCount++
        nextSequence++
        console.log('')

      } catch (error) {
        console.error(`   ❌ Error: ${error instanceof Error ? error.message : 'Unknown error'}`)
        errorCount++
        console.log('')
      }
    }

    // 4. Summary
    console.log('=' .repeat(60))
    console.log('📊 SUMMARY')
    console.log('=' .repeat(60))
    console.log(`✅ Successfully assigned: ${successCount} mata kuliah`)
    console.log(`❌ Failed: ${errorCount} mata kuliah`)
    console.log(`📚 Total processed: ${mataKuliahList.length} mata kuliah`)
    console.log(`🎓 All assigned to: AI Engineer (${AI_ENGINEER_CODE})`)
    console.log('=' .repeat(60))

  } catch (error) {
    console.error('❌ Fatal error:', error)
    throw error
  } finally {
    await prisma.$disconnect()
  }
}

// Run the script
bulkAssignToAIEngineer()
  .then(() => {
    console.log('\n✨ Script completed successfully!')
    process.exit(0)
  })
  .catch((error) => {
    console.error('\n💥 Script failed:', error)
    process.exit(1)
  })
