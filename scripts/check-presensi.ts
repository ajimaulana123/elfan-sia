import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🔍 Checking presensi data...\n')

  // Find mata kuliah Programming
  const mataKuliah = await prisma.mata_kuliah.findFirst({
    where: {
      nama: {
        contains: 'Programming',
      },
    },
  })

  if (!mataKuliah) {
    throw new Error('Mata kuliah Programming not found!')
  }

  console.log('✅ Mata Kuliah:', mataKuliah.nama, '\n')

  // Count total presensi records
  const totalPresensi = await prisma.presensi.count({
    where: {
      mataKuliahId: mataKuliah.id,
    },
  })

  console.log('📊 Total presensi records:', totalPresensi, '\n')

  // Get unique dates
  const uniqueDates = await prisma.presensi.findMany({
    where: {
      mataKuliahId: mataKuliah.id,
    },
    select: {
      tanggal: true,
    },
    distinct: ['tanggal'],
    orderBy: {
      tanggal: 'asc',
    },
  })

  console.log('📅 Unique dates:', uniqueDates.length)
  uniqueDates.forEach((d, i) => {
    console.log(`   ${i + 1}. ${d.tanggal.toISOString().split('T')[0]}`)
  })

  // Get presensi count per student
  const students = await prisma.users.findMany({
    where: {
      role: 'MAHASISWA',
    },
    select: {
      id: true,
      profile_mahasiswa: {
        select: {
          namaLengkap: true,
          nim: true,
        },
      },
    },
  })

  console.log('\n👥 Presensi count per student:')
  for (const student of students) {
    const count = await prisma.presensi.count({
      where: {
        siswaId: student.id,
        mataKuliahId: mataKuliah.id,
      },
    })
    
    if (count > 0) {
      console.log(`   ${student.profile_mahasiswa?.nim} - ${student.profile_mahasiswa?.namaLengkap}: ${count} records`)
    }
  }

  // Sample some presensi records
  console.log('\n📝 Sample presensi records (first 5):')
  const samples = await prisma.presensi.findMany({
    where: {
      mataKuliahId: mataKuliah.id,
    },
    select: {
      tanggal: true,
      status: true,
      users_presensi_siswaIdTousers: {
        select: {
          profile_mahasiswa: {
            select: {
              nim: true,
              namaLengkap: true,
            },
          },
        },
      },
    },
    orderBy: {
      tanggal: 'asc',
    },
    take: 5,
  })

  samples.forEach(s => {
    console.log(`   ${s.tanggal.toISOString().split('T')[0]} - ${s.users_presensi_siswaIdTousers.profile_mahasiswa?.nim} - ${s.status}`)
  })
}

main()
  .catch((e) => {
    console.error('❌ Error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
