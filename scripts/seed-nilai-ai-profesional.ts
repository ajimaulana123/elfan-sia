import { PrismaClient } from '@prisma/client'
import { randomUUID } from 'crypto'

const prisma = new PrismaClient()

// Data nilai dari gambar
const nilaiData = [
  { nim: '25.15.00214', nama: 'Abdullah Revo Al-Haris', formatif: 90, kompetensi: 85, portofolio: 88.75 },
  { nim: '25.15.00215', nama: 'Andi Indra Prasetya', formatif: 100, kompetensi: 100, portofolio: 97.5 },
  { nim: '25.15.00216', nama: 'Dzaky Rabbani', formatif: 80, kompetensi: null, portofolio: 85 },
  { nim: '25.15.00217', nama: 'Hasbi Bezgy Nur', formatif: 98, kompetensi: 100, portofolio: 100 },
  { nim: '25.15.00218', nama: 'Ifadus Syahidin F.H. El Maududy', formatif: 100, kompetensi: 90, portofolio: 92.5 },
  { nim: '25.15.00219', nama: 'Moh. Musa Kholief S.', formatif: 95, kompetensi: 83.3333, portofolio: 85 },
  { nim: '25.15.00220', nama: 'Moh. Nauval Alaudin', formatif: 100, kompetensi: 95, portofolio: 96.25 },
  { nim: '25.15.00221', nama: 'Moh. Salman Alfariyi', formatif: 95, kompetensi: 85, portofolio: 86.667 },
  { nim: '25.15.00222', nama: 'Muh. Fikri Arsyad', formatif: 98, kompetensi: 95, portofolio: 95 },
  { nim: '25.15.00223', nama: 'Muh. Ranaufal Fajri', formatif: 70, kompetensi: null, portofolio: null },
  { nim: '25.15.00224', nama: 'Sayyid Naabih Musyaffa', formatif: 98, kompetensi: 95, portofolio: 95 },
  { nim: '25.15.00225', nama: 'Alika Gazella Putri Istimaz', formatif: 95, kompetensi: 97.5, portofolio: 96.25 },
  { nim: '25.15.00226', nama: 'Najwa Aulia Sassykirana', formatif: 90, kompetensi: 100, portofolio: 97.5 },
  { nim: '25.15.00227', nama: 'Nilna Armina', formatif: 95, kompetensi: 100, portofolio: 97.5 },
  { nim: '25.15.00228', nama: 'Nusaiba Zakiyah', formatif: 95, kompetensi: 97.5, portofolio: 93.333 },
  { nim: '25.15.00229', nama: "Rif'ah Syamilah", formatif: 98, kompetensi: 90, portofolio: 90 },
]

// Data deskripsi dan catatan
const deskripsiData = [
  { nim: '25.15.00214', deskripsi: 'Saya menyarankan kamu untuk memperbanyak pengalaman belajar melalui latihan yang lebih mendalam serta riset mandiri yang lebih mendalam.', catatan: 'Saya menyarankan kamu untuk memperbanyak pengalaman belajar melalui latihan yang lebih mendalam serta riset mandiri yang lebih mendalam.' },
  { nim: '25.15.00215', deskripsi: 'Kamu sudah berada di jalur yang tepat; tingkat memperbanyak latihan dan memperluas eksplorasi mandiri untuk mencapai level yang lebih tinggi.', catatan: 'Kamu sudah berada di jalur yang tepat; tingkat memperbanyak latihan dan memperluas eksplorasi mandiri untuk mencapai level yang lebih tinggi.' },
  { nim: '25.15.00216', deskripsi: 'Kemajuanmu sudah baik; namun akan lebih optimal jika kamu rutin berlatih dan memperluas eksplorasi secara mandiri; orangtua berperan penting padamu.', catatan: 'Kemajuanmu sudah baik; namun akan lebih optimal jika kamu rutin berlatih dan memperluas eksplorasi secara mandiri; orangtua berperan penting padamu.' },
  { nim: '25.15.00217', deskripsi: 'Lanjutkan semangat belajarmu dengan memperbanyak latihan serta memperdalam pengetahuan melalui eksplorasi mandiri.', catatan: 'Lanjutkan semangat belajarmu dengan memperbanyak latihan serta memperdalam pengetahuan melalui eksplorasi mandiri.' },
  { nim: '25.15.00218', deskripsi: 'Kemajuanmu sudah baik; namun akan lebih optimal jika kamu rutin berlatih dan memperluas eksplorasi secara mandiri.', catatan: 'Kemajuanmu sudah baik; namun akan lebih optimal jika kamu rutin berlatih dan memperluas eksplorasi secara mandiri.' },
  { nim: '25.15.00219', deskripsi: 'Jadikan latihan dan eksplorasi mandiri sebagai kebiasaan agar pemahamanmu semakin kuat dan menyeluruh.', catatan: 'Jadikan latihan dan eksplorasi mandiri sebagai kebiasaan agar pemahamanmu semakin kuat dan menyeluruh.' },
  { nim: '25.15.00220', deskripsi: 'Eksplorasi mandiri yang lebih mendalami serta latihan berkelanjutan akan membantu meningkatkan kualitas hasil belajarmu.', catatan: 'Eksplorasi mandiri yang lebih mendalami serta latihan berkelanjutan akan membantu meningkatkan kualitas hasil belajarmu.' },
  { nim: '25.15.00221', deskripsi: 'Saya mendorong kamu untuk lebih sering berlatih serta mencoba hal-hal baru melalui eksplorasi mandiri.', catatan: 'Saya mendorong kamu untuk lebih sering berlatih serta mencoba hal-hal baru melalui eksplorasi mandiri.' },
  { nim: '25.15.00222', deskripsi: 'Teruskan antusiasme belajarmu dengan menambah intensitas latihan dan mencari pengetahuan tambahan secara mandiri.', catatan: 'Teruskan antusiasme belajarmu dengan menambah intensitas latihan dan mencari pengetahuan tambahan secara mandiri.' },
  { nim: '25.15.00223', deskripsi: 'Saya mendorong kamu untuk lebih aktif berlatih serta menggali referensi tambahan melalui eksplorasi mandiri.', catatan: 'Saya mendorong kamu untuk lebih aktif berlatih serta menggali referensi tambahan melalui eksplorasi mandiri.' },
  { nim: '25.15.00224', deskripsi: 'Lanjutkan progresmu dengan latihan yang konsisten dan eksplorasi mandiri untuk memperdalam pemahaman.', catatan: 'Lanjutkan progresmu dengan latihan yang konsisten dan eksplorasi mandiri untuk memperdalam pemahaman.' },
  { nim: '25.15.00225', deskripsi: 'Potensimu akan berkembang pesat bila diimbangi dengan latihan yang konsisten dan eksplorasi mandiri yang lebih luas.', catatan: 'Potensimu akan berkembang pesat bila diimbangi dengan latihan yang konsisten dan eksplorasi mandiri yang lebih luas.' },
  { nim: '25.15.00226', deskripsi: 'Lanjutkan semangat belajarmu dengan memperbanyak latihan serta memperdalam pengetahuan melalui eksplorasi mandiri.', catatan: 'Lanjutkan semangat belajarmu dengan memperbanyak latihan serta memperdalam pengetahuan melalui eksplorasi mandiri.' },
  { nim: '25.15.00227', deskripsi: 'Teruskan performa baikmu melalui latihan berkelanjutan dan eksplorasi mandiri guna memperkaya pengetahuan.', catatan: 'Teruskan performa baikmu melalui latihan berkelanjutan dan eksplorasi mandiri guna memperkaya pengetahuan.' },
  { nim: '25.15.00228', deskripsi: 'Pertahankan motivasi belajarmu dengan rutin berlatih dan memperkaya wawasan melalui riset mandiri.', catatan: 'Pertahankan motivasi belajarmu dengan rutin berlatih dan memperkaya wawasan melalui riset mandiri.' },
  { nim: '25.15.00229', deskripsi: 'Tingkatkan kualitas belajarmu dengan memilih tantangan baru, memperbanyak latihan, dan melakukan eksplorasi mandiri.', catatan: 'Tingkatkan kualitas belajarmu dengan memilih tantangan baru, memperbanyak latihan, dan melakukan eksplorasi mandiri.' },
]

async function main() {
  console.log('🚀 Starting data seeding for Kreativ AI Profesional...\n')

  // 1. Find guru Herlambang Gilang
  const guru = await prisma.users.findFirst({
    where: {
      profile_staff: {
        namaLengkap: {
          contains: 'Herlambang Gilang',
        },
      },
    },
  })

  if (!guru) {
    throw new Error('Guru Herlambang Gilang not found!')
  }
  console.log('✅ Found guru:', guru.email)

  // 2. Find mata kuliah Kreativ AI Profesional
  const mataKuliah = await prisma.mata_kuliah.findFirst({
    where: {
      nama: {
        contains: 'Kreativ AI Profesional',
      },
    },
  })

  if (!mataKuliah) {
    throw new Error('Mata kuliah Kreativ AI Profesional not found!')
  }
  console.log('✅ Found mata kuliah:', mataKuliah.nama, '\n')

  // 3. Delete existing data for this mata kuliah
  const deletedNilai = await prisma.nilai.deleteMany({
    where: {
      mataKuliahId: mataKuliah.id,
    },
  })
  console.log(`🗑️  Deleted ${deletedNilai.count} existing nilai records`)

  const deletedDeskripsi = await prisma.deskripsi_capaian.deleteMany({
    where: {
      mataKuliahId: mataKuliah.id,
    },
  })
  console.log(`🗑️  Deleted ${deletedDeskripsi.count} existing deskripsi records\n`)

  // 4. Insert nilai data
  let totalNilai = 0
  let totalDeskripsi = 0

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
      totalNilai++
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
      totalNilai++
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
      totalNilai++
    }

    // Find deskripsi for this siswa
    const deskripsi = deskripsiData.find(d => d.nim === data.nim)
    if (deskripsi) {
      await prisma.deskripsi_capaian.create({
        data: {
          id: randomUUID(),
          siswaId: siswa.id,
          guruId: guru.id,
          mataKuliahId: mataKuliah.id,
          deskripsi: deskripsi.deskripsi,
          catatan: deskripsi.catatan,
          updatedAt: new Date(),
        },
      })
      totalDeskripsi++
    }

    console.log(`✅ Inserted data for ${data.nama}`)
  }

  console.log(`\n🎉 Successfully inserted:`)
  console.log(`   📊 ${totalNilai} nilai records`)
  console.log(`   📝 ${totalDeskripsi} deskripsi capaian records`)
  console.log(`   👥 ${nilaiData.length} students processed`)
}

main()
  .catch((e) => {
    console.error('❌ Error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
