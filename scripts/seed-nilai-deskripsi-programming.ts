import { PrismaClient } from '@prisma/client'
import { randomUUID } from 'crypto'

const prisma = new PrismaClient()

// Data dari gambar
const studentData = [
  {
    nim: '25.15.00214',
    nama: 'Abdullah Revo Al-Haris',
    nilaiKompetensi: 76.25,
    nilaiPortofolio: 78.333,
    deskripsi: 'Menunjukkan penguasaan yang stabil pada dasar pemograman web, dengan pencapaian sangat baik pada aspek CSS dan performa portofolio yang konsisten.',
    catatan: 'Optimalkan potensi akademik melalui intensitas latihan dan eksplorasi materi secara mandiri.'
  },
  {
    nim: '25.15.00215',
    nama: 'Andi Indra Prasetya',
    nilaiKompetensi: 85,
    nilaiPortofolio: 88.667,
    deskripsi: 'Mencapai kompetensi tingkat tinggi di seluruh materi (HTML, CSS, JS, Laravel) dengan nilai rata-rata portofolio yang sangat memuaskan di angka 95.',
    catatan: 'Pertahankan progres positif ini dengan meningkatkan frekuensi latihan demi mencapai kompetensi yang lebih tinggi.'
  },
  {
    nim: '25.15.00216',
    nama: 'Dzaky Rabbani',
    nilaiKompetensi: null,
    nilaiPortofolio: null,
    deskripsi: 'Telah menyelesaikan penilaian formatif dengan baik dan menunjukkan partisipasi aktif dalam pengerjaan tugas kelompok portofolio.',
    catatan: 'Teruslah mengasah kemampuan dan kedisiplinan guna memperkaya khazanah keilmuan.'
  },
  {
    nim: '25.15.00217',
    nama: 'Hasbi Bezgy Nur',
    nilaiKompetensi: 80.75,
    nilaiPortofolio: 81.667,
    deskripsi: 'Sangat kompeten dalam teknik styling menggunakan CSS dan menunjukkan hasil karya portofolio yang rapi serta terstruktur.',
    catatan: 'Teruskan antusiasme belajarmu dengan memperdalam wawasan melalui riset mandiri yang terstruktur.'
  },
  {
    nim: '25.15.00218',
    nama: 'Ifadus Syahidin F.H. El Maududy',
    nilaiKompetensi: 80.5,
    nilaiPortofolio: 80.333,
    deskripsi: 'Memiliki pemahaman yang merata pada logika JavaScript dan Laravel, didukung dengan kolaborasi tim yang sangat efektif pada tugas kelompok.',
    catatan: 'Dedikasi dalam berlatih dan kedalaman eksplorasi akan berkontribusi signifikan terhadap kualitas capaian belajar.'
  },
  {
    nim: '25.15.00219',
    nama: 'Moh. Musa Kholief S.',
    nilaiKompetensi: 78,
    nilaiPortofolio: 77,
    deskripsi: 'Menunjukkan penguasaan teknis yang solid pada CSS serta konsistensi dalam penyelesaian tugas portofolio individu maupun kelompok.',
    catatan: 'Perbanyak latihan mandiri sebagai fondasi untuk membangun pemahaman yang komprehensif.'
  },
  {
    nim: '25.15.00220',
    nama: 'Moh. Nauval Alaudin',
    nilaiKompetensi: 78.25,
    nilaiPortofolio: 81.667,
    deskripsi: 'Berhasil menguasai fundamental CSS dengan sangat baik dan menunjukkan progres yang stabil dalam pengembangan aplikasi menggunakan Laravel.',
    catatan: 'Pertahankan ritme belajar; pengayaan literatur mandiri akan sangat membantu penguasaan materi.'
  },
  {
    nim: '25.15.00221',
    nama: 'Moh. Salman Alfariyi',
    nilaiKompetensi: 78,
    nilaiPortofolio: 77.667,
    deskripsi: 'Menunjukkan pemahaman yang baik pada kerangka kerja Laravel dan memiliki performa yang seimbang antara teori formatif dan praktik portofolio.',
    catatan: 'Tingkatkan capaian belajar melalui latihan berkala guna memperkokoh pemahaman konseptual.'
  },
  {
    nim: '25.15.00222',
    nama: 'Muh. Fikri Arsyad',
    nilaiKompetensi: 77.75,
    nilaiPortofolio: 80.667,
    deskripsi: 'Sangat unggul dalam penguasaan CSS dan menunjukkan ketelitian yang tinggi dalam pengerjaan detail portofolio teknis.',
    catatan: 'Potensimu akan berkembang optimal apabila didukung dengan kedisiplinan dan bereksplorasi secara luas.'
  },
  {
    nim: '25.15.00223',
    nama: 'Muh. Ranaufal Fajri',
    nilaiKompetensi: null,
    nilaiPortofolio: 75,
    deskripsi: 'Telah memenuhi standar ketuntasan minimal (KKM) dan menunjukkan potensi pengembangan pada pengerjaan proyek portofolio awal.',
    catatan: 'Teruslah mengasah kemampuan guna memperkaya khazanah keilmuan.'
  },
  {
    nim: '25.15.00224',
    nama: 'Sayyid Naabih Musyaffa',
    nilaiKompetensi: 83.25,
    nilaiPortofolio: 78,
    deskripsi: 'Menunjukkan keahlian yang sangat menonjol pada pengembangan backend dengan Laravel serta koordinasi kelompok yang sangat baik.',
    catatan: 'Teruskan peforma belajarmu; Asah pengalaman lebih banyak lagi; Jangan lupa perbanyak literasi.'
  },
  {
    nim: '25.15.00225',
    nama: 'Alika Gazella Putri Istimaz',
    nilaiKompetensi: 80,
    nilaiPortofolio: 79.667,
    deskripsi: 'Mencapai nilai formatif yang istimewa (92) dan menunjukkan kualitas estetika yang tinggi pada pengerjaan CSS dan proyek kelompok.',
    catatan: 'Jaga stabilitas motivasi Anda melalui latihan rutin demi memperluas cakrawala pengetahuan.'
  },
  {
    nim: '25.15.00226',
    nama: 'Najwa Aulia Sassykirana',
    nilaiKompetensi: 79.75,
    nilaiPortofolio: 80.667,
    deskripsi: 'Memiliki penguasaan yang sangat kuat pada CSS dan menunjukkan stabilitas nilai yang baik di seluruh aspek penilaian portofolio.',
    catatan: 'Tingkatkan standar belajar Anda dengan menantang diri pada materi yang lebih kompleks secara mandiri.'
  },
  {
    nim: '25.15.00227',
    nama: 'Nilna Armina',
    nilaiKompetensi: 78,
    nilaiPortofolio: 79.667,
    deskripsi: 'Menunjukkan kompetensi yang solid dalam desain antarmuka (CSS) dan memiliki kedisiplinan tinggi dalam pengerjaan tugas-tugas portofolio.',
    catatan: 'Pertahankan kinerja akademik yang positif; tingkatkan kedalaman wawasan melalui latihan berkelanjutan dan eksplorasi materi secara komprehensif.'
  },
  {
    nim: '25.15.00228',
    nama: 'Nusaiba Zakiyah',
    nilaiKompetensi: 76.75,
    nilaiPortofolio: 81.667,
    deskripsi: 'Menunjukkan progres yang baik dalam pemahaman logika JavaScript dan pengerjaan portofolio individu secara mandiri.',
    catatan: 'Konsistensi dalam motivasi belajar dapat diperkuat melalui latihan rutin dan pengayaan wawasan melalui riset mandiri yang terstruktur.'
  },
  {
    nim: '25.15.00229',
    nama: "Rif'ah Syamilah",
    nilaiKompetensi: 76.75,
    nilaiPortofolio: 82.333,
    deskripsi: 'Memiliki kemampuan yang sangat merata di seluruh kompetensi dan menunjukkan hasil portofolio kelompok yang sangat memuaskan (85).',
    catatan: 'Eskalasi kualitas capaian belajar Anda dengan mengambil tantangan baru, optimalisasi latihan, serta proaktif dalam melakukan eksplorasi secara mandiri.'
  },
]

async function main() {
  console.log('🚀 Starting nilai and deskripsi seeding for Programming...\n')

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

  // 3. Delete existing nilai and deskripsi for this mata kuliah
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

  // 4. Insert nilai and deskripsi data
  let totalNilai = 0
  let totalDeskripsi = 0

  for (const data of studentData) {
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

    // Insert nilai kompetensi if exists
    if (data.nilaiKompetensi !== null) {
      await prisma.nilai.create({
        data: {
          id: randomUUID(),
          siswaId: siswa.id,
          guruId: guru.id,
          mataKuliahId: mataKuliah.id,
          jenisAsesmen: 'KOMPETENSI' as const,
          nilai: data.nilaiKompetensi,
          keterangan: null,
          updatedAt: new Date(),
        },
      })
      totalNilai++
    }

    // Insert nilai portofolio if exists
    if (data.nilaiPortofolio !== null) {
      await prisma.nilai.create({
        data: {
          id: randomUUID(),
          siswaId: siswa.id,
          guruId: guru.id,
          mataKuliahId: mataKuliah.id,
          jenisAsesmen: 'PORTOFOLIO' as const,
          nilai: data.nilaiPortofolio,
          keterangan: null,
          updatedAt: new Date(),
        },
      })
      totalNilai++
    }

    // Insert deskripsi capaian
    await prisma.deskripsi_capaian.create({
      data: {
        id: randomUUID(),
        siswaId: siswa.id,
        guruId: guru.id,
        mataKuliahId: mataKuliah.id,
        deskripsi: data.deskripsi,
        catatan: data.catatan,
        updatedAt: new Date(),
      },
    })
    totalDeskripsi++

    console.log(`✅ Inserted data for ${data.nama}`)
  }

  console.log(`\n🎉 Successfully inserted:`)
  console.log(`   📊 ${totalNilai} nilai records`)
  console.log(`   📝 ${totalDeskripsi} deskripsi capaian records`)
  console.log(`   👥 ${studentData.length} students processed`)
}

main()
  .catch((e) => {
    console.error('❌ Error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
