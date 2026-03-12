import { PrismaClient } from '@prisma/client'
import { randomUUID } from 'crypto'

const prisma = new PrismaClient()

// Data nilai dari gambar
const nilaiData = [
  { nim: '25.15.00214', nama: 'Abdullah Revo Al-Haris', formatif: 80, kompetensi: 76.25, portofolio: 78.333 },
  { nim: '25.15.00215', nama: 'Andi Indra Prasetya', formatif: 95, kompetensi: 85, portofolio: 88.667 },
  { nim: '25.15.00216', nama: 'Dzaky Rabbani', formatif: 75, kompetensi: null, portofolio: 70 },
  { nim: '25.15.00217', nama: 'Hasbi Bezgy Nur', formatif: 90, kompetensi: 80.75, portofolio: 81.667 },
  { nim: '25.15.00218', nama: 'Ifadus Syahidin F.H. El Maududy', formatif: 88, kompetensi: 80.5, portofolio: 80.333 },
  { nim: '25.15.00219', nama: 'Moh. Musa Kholief S.', formatif: 85, kompetensi: 78, portofolio: 77 },
  { nim: '25.15.00220', nama: 'Moh. Nauval Alaudin', formatif: 86, kompetensi: 78.25, portofolio: 81.667 },
  { nim: '25.15.00221', nama: 'Moh. Salman Alfariyi', formatif: 80, kompetensi: 78, portofolio: 77.667 },
  { nim: '25.15.00222', nama: 'Muh. Fikri Arsyad', formatif: 86, kompetensi: 77.75, portofolio: 80.667 },
  { nim: '25.15.00223', nama: 'Muh. Ranaufal Fajri', formatif: 70, kompetensi: null, portofolio: 70 },
  { nim: '25.15.00224', nama: 'Sayyid Naabih Musyaffa', formatif: 88, kompetensi: 83.25, portofolio: 78 },
  { nim: '25.15.00225', nama: 'Alika Gazella Putri Istimaz', formatif: 92, kompetensi: 80, portofolio: 79.667 },
  { nim: '25.15.00226', nama: 'Najwa Aulia Sassykirana', formatif: 86, kompetensi: 79.75, portofolio: 80.667 },
  { nim: '25.15.00227', nama: 'Nilna Armina', formatif: 84, kompetensi: 78, portofolio: 79.667 },
  { nim: '25.15.00228', nama: 'Nusaiba Zakiyah', formatif: 84, kompetensi: 76.75, portofolio: 81.667 },
  { nim: '25.15.00229', nama: "Rif'ah Syamilah", formatif: 85, kompetensi: 76.75, portofolio: 82.333 },
]

async function main() {
  console.log('🚀 Starting nilai seeding for Programming (with Formatif)...\n')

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
  console.log('✅ Found mata kuliah:', mataKuliah.nama, '\n')

  // 3. Delete existing nilai for this mata kuliah
  const deleted = await prisma.nilai.deleteMany({
    where: {
      mataKuliahId: mataKuliah.id,
    },
  })
  console.log(`🗑️  Deleted ${deleted.count} existing nilai records\n`)

  // 4. Insert nilai data
  let totalInserted = 0

  for (const data of nilaiData) {
    // Find siswa by NIM
    const siswa = await prisma.users.findFirst({
      where: {
        profile_mahasiswa: {
          nim: data.nim,
        },
      },
    })

    if (!siswa) {
      console.warn(`⚠️  Siswa with NIM ${data.nim} not found, skipping...`)
      continue
    }

    // Insert nilai formatif
    if (data.formatif !== null) {
      await prisma.nilai.create({
        data: {
          id: randomUUID(),
          siswaId: siswa.id,
          guruId: guru.id,
          mataKuliahId: mataKuliah.id,
          jenisAsesmen: 'FORMATIF' as const,
          nilai: data.formatif,
          keterangan: null,
          updatedAt: new Date(),
        },
      })
      totalInserted++
    }

    // Insert nilai kompetensi
    if (data.kompetensi !== null) {
      await prisma.nilai.create({
        data: {
          id: randomUUID(),
          siswaId: siswa.id,
          guruId: guru.id,
          mataKuliahId: mataKuliah.id,
          jenisAsesmen: 'KOMPETENSI' as const,
          nilai: data.kompetensi,
          keterangan: null,
          updatedAt: new Date(),
        },
      })
      totalInserted++
    }

    // Insert nilai portofolio
    if (data.portofolio !== null) {
      await prisma.nilai.create({
        data: {
          id: randomUUID(),
          siswaId: siswa.id,
          guruId: guru.id,
          mataKuliahId: mataKuliah.id,
          jenisAsesmen: 'PORTOFOLIO' as const,
          nilai: data.portofolio,
          keterangan: null,
          updatedAt: new Date(),
        },
      })
      totalInserted++
    }

    console.log(`✅ Inserted nilai for ${data.nama} (F:${data.formatif}, K:${data.kompetensi}, P:${data.portofolio})`)
  }

  console.log(`\n🎉 Successfully inserted ${totalInserted} nilai records!`)
  console.log(`📊 Total students: ${nilaiData.length}`)
}

main()
  .catch((e) => {
    console.error('❌ Error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
