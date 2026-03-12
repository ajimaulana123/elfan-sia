import prisma from '../lib/prisma'
import { generateTokenFromDOB } from '../lib/parent-auth'
import { randomUUID } from 'crypto'

async function main() {
  console.log('🌱 Seeding parent access...')

  // Get all mahasiswa
  const mahasiswaList = await prisma.users.findMany({
    where: {
      role: 'MAHASISWA',
    },
    include: {
      profile_mahasiswa: true,
    },
  })

  console.log(`Found ${mahasiswaList.length} students`)

  let created = 0

  for (const mahasiswa of mahasiswaList) {
    if (!mahasiswa.profile_mahasiswa) {
      console.log(`⚠️  Skipping ${mahasiswa.email} - no profile`)
      continue
    }

    const profile = mahasiswa.profile_mahasiswa

    // Generate token from date of birth
    // If no DOB, use default: 01011990
    const dob = profile.tanggalLahir || new Date('1990-01-01')
    const accessToken = generateTokenFromDOB(dob)

    // Check if parent access already exists
    const existing = await prisma.parent_access.findFirst({
      where: {
        siswa_id: mahasiswa.id,
      },
    })

    if (existing) {
      console.log(`⏭️  Skipping ${profile.namaLengkap} (${profile.nim}) - already has parent access`)
      continue
    }

    // Create parent access
    await prisma.parent_access.create({
      data: {
        id: randomUUID(),
        siswa_id: mahasiswa.id,
        nama_orang_tua: `Orang Tua ${profile.namaLengkap}`,
        hubungan: 'Orang Tua',
        access_token: accessToken,
        is_active: true,
        expires_at: null, // No expiration
        updated_at: new Date(),
      },
    })

    console.log(`✅ Created parent access for ${profile.namaLengkap} (${profile.nim})`)
    console.log(`   Token: ${accessToken}`)
    created++
  }

  console.log(`\n✨ Done! Created ${created} parent access records`)
  console.log('\n📝 Login Instructions:')
  console.log('   1. Go to /parent/login')
  console.log('   2. Enter student NIM')
  console.log('   3. Enter date of birth in format DDMMYYYY')
  console.log('   4. If no DOB in database, use: 01011990')
}

main()
  .catch((e) => {
    console.error('❌ Error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
