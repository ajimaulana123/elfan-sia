import prisma from '@/lib/prisma'
import { randomUUID } from 'crypto'

// Data dari spreadsheet "Desain Kreatif AI"
const nilaiData = [
  {
    nim: '25.15.00214',
    nama: 'Abdul Ilah Revo Al-Haris',
    formatif: 75,
    kompetensi: 92.5,
    portofolio: 81.25,
  },
  {
    nim: '25.15.00215',
    nama: 'Andi Indra Prasetya',
    formatif: 80,
    kompetensi: 88.75,
    portofolio: 90,
  },
  {
    nim: '25.15.00216',
    nama: 'Dzaky Rabbani',
    formatif: 65,
    kompetensi: 80,
    portofolio: 70,
  },
  {
    nim: '25.15.00217',
    nama: 'Hasbi Rezgy Nur',
    formatif: 90,
    kompetensi: 90,
    portofolio: 96.25,
  },
  {
    nim: '25.15.00218',
    nama: 'Fadus Syahidin F.H. El Maududi',
    formatif: 90,
    kompetensi: 87.5,
    portofolio: 90,
  },
  {
    nim: '25.15.00219',
    nama: 'Moh. Musa Kholief S.',
    formatif: 80,
    kompetensi: 87.5,
    portofolio: 82.5,
  },
  {
    nim: '25.15.00220',
    nama: 'Moh. Neuvel Alaudin',
    formatif: 85,
    kompetensi: 91.25,
    portofolio: 91.25,
  },
  {
    nim: '25.15.00221',
    nama: 'Moh. Saimen Alfa\'iyi',
    formatif: 85,
    kompetensi: 90,
    portofolio: 87.5,
  },
  {
    nim: '25.15.00222',
    nama: 'Muh. Fikri Arsyad',
    formatif: 85,
    kompetensi: 84.75,
    portofolio: 82.75,
  },
  {
    nim: '25.15.00223',
    nama: 'Muh. Ranaufal Fajri',
    formatif: 70,
    kompetensi: 70,
    portofolio: 70,
  },
  {
    nim: '25.15.00224',
    nama: 'Sayyid Naabih Musyaffa',
    formatif: 80,
    kompetensi: 83.75,
    portofolio: 90,
  },
  {
    nim: '25.15.00225',
    nama: 'Alika Gazella Putri Istimaz',
    formatif: 90,
    kompetensi: 91.25,
    portofolio: 93.75,
  },
  {
    nim: '25.15.00226',
    nama: 'Najwa Aulia Sassykira na',
    formatif: 95,
    kompetensi: 88.75,
    portofolio: 88.75,
  },
  {
    nim: '25.15.00227',
    nama: 'Ni\'uu Armina',
    formatif: 90,
    kompetensi: 83.75,
    portofolio: 91,
  },
  {
    nim: '25.15.00228',
    nama: 'Nusaiba Zakiyah',
    formatif: 90,
    kompetensi: 92.5,
    portofolio: 89.25,
  },
  {
    nim: '25.15.00229',
    nama: 'Ni\'ah Syamilah',
    formatif: 85,
    kompetensi: 91.75,
    portofolio: 89,
  },
]

async function importNilai() {
  try {
    console.log('🚀 Memulai import data nilai Desain Kreatif AI...')

    // Cari mata kuliah "Desain Kreatif AI"
    const mataKuliah = await prisma.mata_kuliah.findFirst({
      where: {
        nama: {
          contains: 'Desain Kreatif',
          mode: 'insensitive',
        },
      },
    })

    if (!mataKuliah) {
      console.error('❌ Mata kuliah "Desain Kreatif AI" tidak ditemukan')
      process.exit(1)
    }

    console.log(`✅ Mata kuliah ditemukan: ${mataKuliah.nama} (ID: ${mataKuliah.id})`)

    // Cari guru (user dengan role GURU) - gunakan guru pertama yang ditemukan
    const guru = await prisma.users.findFirst({
      where: { role: 'GURU' },
    })

    if (!guru) {
      console.error('❌ Guru tidak ditemukan')
      process.exit(1)
    }

    console.log(`✅ Guru ditemukan: ${guru.email} (ID: ${guru.id})`)

    let successCount = 0
    let errorCount = 0

    for (const data of nilaiData) {
      try {
        // Cari siswa berdasarkan NIM
        const siswa = await prisma.users.findFirst({
          where: {
            profile_mahasiswa: {
              nim: data.nim,
            },
          },
        })

        if (!siswa) {
          console.warn(`⚠️  Siswa dengan NIM ${data.nim} (${data.nama}) tidak ditemukan`)
          errorCount++
          continue
        }

        // Buat 3 record nilai (FORMATIF, KOMPETENSI, PORTOFOLIO)
        const jenisAsesmen = [
          { tipe: 'FORMATIF' as const, nilai: data.formatif },
          { tipe: 'KOMPETENSI' as const, nilai: data.kompetensi },
          { tipe: 'PORTOFOLIO' as const, nilai: data.portofolio },
        ]

        for (const asesmen of jenisAsesmen) {
          // Cek apakah sudah ada record dengan kombinasi yang sama
          const existing = await prisma.nilai.findFirst({
            where: {
              siswaId: siswa.id,
              mataKuliahId: mataKuliah.id,
              jenisAsesmen: asesmen.tipe,
              guruId: guru.id,
              deletedAt: null,
            },
          })

          if (existing) {
            console.log(
              `⏭️  Skip: ${data.nama} - ${asesmen.tipe} (sudah ada)`
            )
            continue
          }

          await prisma.nilai.create({
            data: {
              id: randomUUID(),
              siswaId: siswa.id,
              guruId: guru.id,
              mataKuliahId: mataKuliah.id,
              jenisAsesmen: asesmen.tipe,
              nilai: asesmen.nilai,
              keterangan: `Import dari spreadsheet - ${asesmen.tipe}`,
              updatedAt: new Date(),
            },
          })

          console.log(
            `✅ ${data.nama} - ${asesmen.tipe}: ${asesmen.nilai}`
          )
          successCount++
        }
      } catch (error) {
        console.error(`❌ Error untuk ${data.nama}:`, error)
        errorCount++
      }
    }

    console.log(`\n📊 Hasil Import:`)
    console.log(`   ✅ Berhasil: ${successCount}`)
    console.log(`   ❌ Gagal: ${errorCount}`)
    console.log(`   📝 Total: ${successCount + errorCount}`)
  } catch (error) {
    console.error('❌ Error:', error)
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

importNilai()
