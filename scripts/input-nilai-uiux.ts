import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// Data mahasiswa dari gambar
const dataMahasiswa = [
  {
    nim: '25.15.00214',
    nama: 'Abdulloh Reva Al Haris',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 86,
    kompetensi: 86,
    portofolio: 86,
    deskripsi: 'Memahami kompetensi dengan baik, namun perlu memperbuas eksplorasi ide kreatif. Sudah mampu mengatur pekerjaan dengan baik, tetapi perlu meningkatkan orisinalitas konsep.',
    catatan: 'Perbanyak latihan mandiri dan eksplorasi referensi visual. Cobalah membuat proyek kecil untuk menembus portofolio.'
  },
  {
    nim: '25.15.00215',
    nama: 'Arsal Indra Prasetya',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 86,
    kompetensi: 86,
    portofolio: 86,
    deskripsi: 'Memiliki dasar yang baik dalam memahami konsep desain yang benar. Perlu meningkatkan keterampilan analisis desain. Sudah memahami prinsip desain dengan baik, hanya perlu menambah variasi konsep.',
    catatan: 'Luangkan waktu untuk melakukan experiment desain.'
  },
  {
    nim: '25.15.00216',
    nama: 'Dzaky Rabbani',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 72,
    kompetensi: 72,
    portofolio: 72,
    deskripsi: 'Memiliki dasar yang baik dan stabil, hanya perlu menambah variasi konsep. Perhatikan detail yang baik dan stabil, hanya perlu menambah variasi konsep.',
    catatan: 'Luangkan waktu untuk melakukan experiment desain.'
  },
  {
    nim: '25.15.00217',
    nama: 'Hasbi Besky Nur',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 90,
    kompetensi: 90,
    portofolio: 90,
    deskripsi: 'Memiliki dasar yang baik dan stabil, hanya perlu menambah variasi konsep. Perhatikan detail yang baik dan stabil, hanya perlu menambah variasi konsep.',
    catatan: 'Tetap konsisten belajar dan pelajari teknik baru. Manfaatkan waktu luang untuk membaca dan implementasi desain.'
  },
  {
    nim: '25.15.00218',
    nama: 'Iratus Syahidin F. H. H Maulady',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 87,
    kompetensi: 87.25,
    portofolio: 87,
    deskripsi: 'Memiliki dasar yang baik, hanya perlu meningkatkan kemampuan analisis desain. Sudah memahami prinsip desain dengan baik, tetapi perlu lebih berani meningkatkan keterampilan analisis desain.',
    catatan: 'Perbanyak praktik menggunakan tools desain agar lebih tersisata.'
  },
  {
    nim: '25.15.00219',
    nama: 'Moh. Musa Kholilul S.',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 83,
    kompetensi: 83,
    portofolio: 83,
    deskripsi: 'Sudah memahami prinsip desain dengan baik, tetapi perlu lebih berani meningkatkan keterampilan analisis desain. Sudah memahami prinsip desain dengan baik, tetapi perlu lebih berani.',
    catatan: 'Perbanyak praktik menggunakan tools desain agar lebih tersisata.'
  },
  {
    nim: '25.15.00220',
    nama: 'Muh. Nairul Alaudin',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 88,
    kompetensi: 88,
    portofolio: 88,
    deskripsi: 'Sudah menguasai tugas dengan baik, tetapi kreativitas masih bisa ditingkatkan. Perhatikan detail yang baik, hanya perlu menambah variasi konsep visual.',
    catatan: 'Eksplorasi warna dan tipografi agar karya semakin menarik. Buat latihan rutin untuk memasukkan referensi gaya desain.'
  },
  {
    nim: '25.15.00221',
    nama: 'Moh. Salman Alfarizi',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 83,
    kompetensi: 83,
    portofolio: 83,
    deskripsi: 'Memahami konsep dengan baik, hanya perlu lebih berani meningkatkan pada variasi konsep visual. Sudah memahami prinsip desain dengan baik, tetapi detail eksekusi perlu diperhatikan.',
    catatan: 'Cobalah membuat mini-project untuk membantu jam terbang.'
  },
  {
    nim: '25.15.00222',
    nama: 'Muh. Fikri Nayadi',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 83,
    kompetensi: 83,
    portofolio: 83,
    deskripsi: 'Sudah memahami prinsip desain dengan baik, tetapi detail eksekusi perlu diperhatikan. Sudah memahami prinsip desain dengan baik, tetapi detail eksekusi perlu diperhatikan.',
    catatan: 'Cobalah membuat mini-project untuk membantu jam terbang.'
  },
  {
    nim: '25.15.00223',
    nama: 'Muh. Ramadhul Fajri',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 70,
    kompetensi: 70,
    portofolio: 70,
    deskripsi: 'Masih perlu meningkatkan pemahaman konsep desain dengan baik, namun eksekusi perlu lebih detail. Perhatikan detail yang baik, hanya perlu menambah variasi konsep visual. Masih perlu meningkatkan pemahaman konsep desain dengan baik, namun eksekusi perlu lebih detail. Perhatikan detail yang baik, hanya perlu menambah variasi konsep visual.',
    catatan: 'Perbanyak latihan dan bisa mulai mengikuti kelas agar memperluas pemahaman yang lebih baik. Manfaatkan waktu luang untuk membaca dan eksperimen.'
  },
  {
    nim: '25.15.00224',
    nama: 'Sayyid Nashih Musyaffa',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 87,
    kompetensi: 87.25,
    portofolio: 87,
    deskripsi: 'Sudah cukup baik dalam memahami konsep desain dengan baik, namun eksplorasi ide perlu ditingkatkan. Sudah cukup baik dalam memahami konsep desain dengan baik, namun eksplorasi ide perlu ditingkatkan.',
    catatan: 'Manfaatkan waktu luang untuk membaca dan eksperimen.'
  },
  {
    nim: '25.15.00225',
    nama: 'Alika Gazella Putri Edrinaz',
    lk_pr: 'PR',
    kkm: 70,
    formatif: 90,
    kompetensi: 90,
    portofolio: 90,
    deskripsi: 'Sudah cukup baik dalam memahami konsep desain dengan baik, hanya perlu menambah variasi konsep.',
    catatan: 'Buat portofolio bertema agar ide lebih terarah. Latihan terus untuk belajar dari referensi profesional.'
  },
  {
    nim: '25.15.00226',
    nama: 'Najwa Aura Sasykirana',
    lk_pr: 'PR',
    kkm: 70,
    formatif: 88,
    kompetensi: 88,
    portofolio: 88,
    deskripsi: 'Memahami konsep dengan baik, namun kreativitas visual bisa lebih ditingkatkan. Memahami konsep dengan baik, namun kreativitas visual bisa lebih ditingkatkan.',
    catatan: 'Coba berbagai gaya desain untuk menentukan karakter sendiri.'
  },
  {
    nim: '25.15.00227',
    nama: 'Nilna Annisa',
    lk_pr: 'PR',
    kkm: 70,
    formatif: 87,
    kompetensi: 87.25,
    portofolio: 87,
    deskripsi: 'Pemahaman konsep sudah baik, tetapi perlu menonjolkan identitas desain pribadi. Pemahaman konsep sudah baik, tetapi perlu menonjolkan identitas desain pribadi.',
    catatan: 'Coba berbagai gaya desain untuk menentukan karakter sendiri. Latihan membuat kombinasi warna untuk meningkatkan estetika.'
  },
  {
    nim: '25.15.00228',
    nama: 'Nilna Annisah',
    lk_pr: 'PR',
    kkm: 70,
    formatif: 87,
    kompetensi: 87,
    portofolio: 87,
    deskripsi: 'Sudah cukup baik dalam memahami konsep desain, tetapi eksplorasi warna masih terbatas. Sudah cukup baik dalam memahami konsep desain, tetapi eksplorasi warna masih terbatas.',
    catatan: 'Latihan membuat kombinasi warna untuk meningkatkan estetika.'
  },
  {
    nim: '25.15.00229',
    nama: 'Rif\'ah Syamilah',
    lk_pr: 'PR',
    kkm: 70,
    formatif: 87,
    kompetensi: 87.25,
    portofolio: 87,
    deskripsi: 'Mampu menjelaskan konsep dengan baik, hanya perlu memperbaiki ketelitian visual. Mampu menjelaskan konsep dengan baik, hanya perlu memperbaiki ketelitian visual.',
    catatan: 'Tingkatkan latihan layout, seperti persiapan layout dan spacing.'
  }
]

async function main() {
  try {
    console.log('🔍 Mencari mata kuliah UI/UX Design 1...')
    
    // Cari mata kuliah UI/UX Design 1
    const mataKuliah = await prisma.mata_kuliah.findFirst({
      where: {
        nama: {
          contains: 'UI/UX Design 1',
          mode: 'insensitive'
        }
      }
    })

    if (!mataKuliah) {
      console.error('❌ Mata kuliah UI/UX Design 1 tidak ditemukan!')
      return
    }

    console.log(`✅ Mata kuliah ditemukan: ${mataKuliah.nama} (ID: ${mataKuliah.id})`)

    console.log('🔍 Mencari guru Haliza Asyifa Maulida...')
    
    // Cari guru
    const guru = await prisma.users.findFirst({
      where: {
        profile_staff: {
          namaLengkap: {
            contains: 'Haliza Asyifa Maulida',
            mode: 'insensitive'
          }
        }
      },
      include: {
        profile_staff: true
      }
    })

    if (!guru) {
      console.error('❌ Guru Haliza Asyifa Maulida tidak ditemukan!')
      return
    }

    console.log(`✅ Guru ditemukan: ${guru.profile_staff?.namaLengkap} (ID: ${guru.id})`)

    console.log('\n📝 Memulai input data nilai...\n')

    let successCount = 0
    let errorCount = 0

    for (const data of dataMahasiswa) {
      try {
        // Cari siswa berdasarkan NIM
        const siswa = await prisma.users.findFirst({
          where: {
            profile_mahasiswa: {
              nim: data.nim
            }
          },
          include: {
            profile_mahasiswa: true
          }
        })

        if (!siswa) {
          console.log(`⚠️  Siswa ${data.nim} - ${data.nama} tidak ditemukan, skip...`)
          errorCount++
          continue
        }

        // Input nilai (3 jenis: Formatif, Kompetensi, Portofolio)
        const nilaiData = [
          {
            jenisAsesmen: 'FORMATIF',
            nilai: data.formatif
          },
          {
            jenisAsesmen: 'KOMPETENSI',
            nilai: data.kompetensi
          },
          {
            jenisAsesmen: 'PORTOFOLIO',
            nilai: data.portofolio
          }
        ]

        for (const nilai of nilaiData) {
          // Cek apakah nilai sudah ada
          const existingNilai = await prisma.nilai.findFirst({
            where: {
              siswaId: siswa.id,
              mataKuliahId: mataKuliah.id,
              guruId: guru.id,
              jenisAsesmen: nilai.jenisAsesmen as any
            }
          })

          if (existingNilai) {
            // Update jika sudah ada
            await prisma.nilai.update({
              where: { id: existingNilai.id },
              data: {
                nilai: nilai.nilai,
                updatedAt: new Date()
              }
            })
          } else {
            // Create jika belum ada
            await prisma.nilai.create({
              data: {
                id: crypto.randomUUID(),
                siswaId: siswa.id,
                mataKuliahId: mataKuliah.id,
                guruId: guru.id,
                jenisAsesmen: nilai.jenisAsesmen as any,
                nilai: nilai.nilai,
                updatedAt: new Date()
              }
            })
          }
        }

        // Input deskripsi capaian dan catatan
        await prisma.deskripsi_capaian.upsert({
          where: {
            siswaId_mataKuliahId_guruId: {
              siswaId: siswa.id,
              mataKuliahId: mataKuliah.id,
              guruId: guru.id
            }
          },
          update: {
            deskripsi: data.deskripsi,
            catatan: data.catatan,
            updatedAt: new Date()
          },
          create: {
            id: crypto.randomUUID(),
            siswaId: siswa.id,
            mataKuliahId: mataKuliah.id,
            guruId: guru.id,
            deskripsi: data.deskripsi,
            catatan: data.catatan,
            updatedAt: new Date()
          }
        })

        console.log(`✅ ${data.nim} - ${data.nama}: Berhasil`)
        successCount++

      } catch (error) {
        console.error(`❌ ${data.nim} - ${data.nama}: Error -`, error)
        errorCount++
      }
    }

    console.log('\n' + '='.repeat(60))
    console.log('📊 RINGKASAN:')
    console.log(`✅ Berhasil: ${successCount} mahasiswa`)
    console.log(`❌ Gagal: ${errorCount} mahasiswa`)
    console.log('='.repeat(60))

  } catch (error) {
    console.error('❌ Error:', error)
  } finally {
    await prisma.$disconnect()
  }
}

main()
