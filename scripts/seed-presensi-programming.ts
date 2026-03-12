import { PrismaClient } from '@prisma/client'
import { randomUUID } from 'crypto'

const prisma = new PrismaClient()

// Data presensi dari gambar
const presensiData = [
  { nim: '25.15.00214', nama: 'Abdullah Revo Al Haris', lk_pr: 'LK', data: [1,1,1,1,1,1,3,3,1,1,3,1,3,1,0,1,3,1,1,3,1] },
  { nim: '25.15.00215', nama: 'Andi Indra Prasetya', lk_pr: 'LK', data: [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1] },
  { nim: '25.15.00216', nama: 'Dzaky Rabbani', lk_pr: 'LK', data: [1,1,1,1,1,1,1,3,1,1,3,1,1,1,1,3,3,2,1,1,1] },
  { nim: '25.15.00217', nama: 'Hasbi Bezer Nur', lk_pr: 'LK', data: [1,2,1,1,1,1,1,1,1,1,1,2,1,1,0,3,1,1,1,2,1] },
  { nim: '25.15.00218', nama: 'Iradus Syahidin F. H. El Maududy', lk_pr: 'LK', data: [1,1,1,1,1,1,1,1,1,1,1,0,0,1,1,1,1,1,1,1,1] },
  { nim: '25.15.00219', nama: 'Moh. Musa Kholilof S.', lk_pr: 'LK', data: [1,0,1,1,1,1,1,3,1,1,1,1,1,1,1,3,1,1,1,2,1] },
  { nim: '25.15.00220', nama: 'Moh. Nauvat Alaudin', lk_pr: 'LK', data: [1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,1,1,1,1,1,1] },
  { nim: '25.15.00221', nama: 'Moh. Salman Affariyi', lk_pr: 'LK', data: [1,1,0,1,1,1,1,3,1,1,3,0,0,1,1,1,3,1,0,1,1] },
  { nim: '25.15.00222', nama: 'Muh. Fikri Arsyad', lk_pr: 'LK', data: [0,1,0,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,0,1] },
  { nim: '25.15.00223', nama: 'Muh. Ranaufal Fajri', lk_pr: 'LK', data: [1,1,1,1,1,1,1,1,1,1,3,1,3,1,1,1,1,1,1,1,1] },
  { nim: '25.15.00224', nama: 'Sayyid Naabih Musyaffa', lk_pr: 'LK', data: [0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1] },
  { nim: '25.15.00225', nama: 'Atika Gazelle Putri Istimaz', lk_pr: 'PR', data: [1,1,1,1,0,1,1,1,1,1,1,1,0,1,1,0,1,1,1,1,1] },
  { nim: '25.15.00226', nama: 'Najwa Aulia Sassykirana', lk_pr: 'PR', data: [0,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1] },
  { nim: '25.15.00227', nama: 'Nilna Armina', lk_pr: 'PR', data: [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1] },
  { nim: '25.15.00228', nama: 'Nusaiba Zakiyah', lk_pr: 'PR', data: [1,1,1,1,0,0,0,1,1,1,1,0,1,1,1,1,1,2,1,1,0,0] },
  { nim: '25.15.00229', nama: 'Rif\'ah Syamilah', lk_pr: 'PR', data: [0,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,2,0,2,2,2] },
]

// Tanggal pertemuan (21 pertemuan) - urut berdasarkan tanggal
const tanggalPertemuan = [
  '2025-01-10', '2025-01-11', '2025-01-12', '2025-01-18', '2025-01-19', '2025-01-20',
  '2025-02-02', '2025-02-03', '2025-02-08', '2025-02-09', '2025-02-15', '2025-02-22',
  '2025-02-23', '2025-02-24', '2025-02-25', '2025-02-26', '2025-03-01', '2025-03-03',
  '2025-03-05', '2025-03-07', '2025-03-08'
]

// Mapping status: 0=ALFA, 1=HADIR, 2=IZIN, 3=SAKIT
const statusMap: Record<number, 'HADIR' | 'SAKIT' | 'IZIN' | 'ALFA'> = {
  0: 'ALFA',
  1: 'HADIR',
  2: 'IZIN',
  3: 'SAKIT',
}

async function main() {
  console.log('🚀 Starting presensi seeding for Programming...')

  // 1. Find guru Muhammad Haqqi Alfath
  const guru = await prisma.users.findFirst({
    where: {
      profile_staff: {
        namaLengkap: {
          contains: 'Muhammad Haqqi Alfath',
        },
      },
    },
  })

  if (!guru) {
    throw new Error('Guru Muhammad Haqqi Alfath not found!')
  }
  console.log('✅ Found guru:', guru.email)

  // 2. Find mata kuliah Programming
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
  console.log('✅ Found mata kuliah:', mataKuliah.nama)

  // 3. Find pengajaran record
  const pengajaran = await prisma.pengajaran_mata_kuliah.findFirst({
    where: {
      mataKuliahId: mataKuliah.id,
      guruId: guru.id,
    },
  })

  if (!pengajaran) {
    throw new Error('Pengajaran record not found!')
  }
  console.log('✅ Found pengajaran record')

  // 4. Delete existing presensi for this mata kuliah
  const deleted = await prisma.presensi.deleteMany({
    where: {
      mataKuliahId: mataKuliah.id,
    },
  })
  console.log(`🗑️  Deleted ${deleted.count} existing presensi records`)

  // 5. Insert presensi data
  let totalInserted = 0
  
  for (const siswaData of presensiData) {
    // Find siswa by NIM
    const siswa = await prisma.users.findFirst({
      where: {
        profile_mahasiswa: {
          nim: siswaData.nim,
        },
      },
    })

    if (!siswa) {
      console.warn(`⚠️  Siswa with NIM ${siswaData.nim} not found, skipping...`)
      continue
    }

    // Insert presensi for each date
    for (let i = 0; i < siswaData.data.length && i < tanggalPertemuan.length; i++) {
      const statusCode = siswaData.data[i]
      const status = statusMap[statusCode]
      
      if (!status) {
        console.warn(`⚠️  Invalid status code ${statusCode} for ${siswaData.nama} on ${tanggalPertemuan[i]}`)
        continue
      }

      await prisma.presensi.create({
        data: {
          id: randomUUID(),
          siswaId: siswa.id,
          guruId: guru.id,
          mataKuliahId: mataKuliah.id,
          tanggal: new Date(tanggalPertemuan[i]),
          status: status,
          keterangan: null,
          updatedAt: new Date(),
        },
      })
      
      totalInserted++
    }

    console.log(`✅ Inserted presensi for ${siswaData.nama} (${siswaData.data.length} records)`)
  }

  console.log(`\n🎉 Successfully inserted ${totalInserted} presensi records!`)
  console.log(`📊 Total students: ${presensiData.length}`)
  console.log(`📅 Total dates: ${tanggalPertemuan.length}`)
}

main()
  .catch((e) => {
    console.error('❌ Error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
