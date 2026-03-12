import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// Data mahasiswa dari gambar
const dataMahasiswa = [
  {
    nim: '25.15.00214',
    nama: 'Abdulloh Reva Al Haris',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 80,
    kompetensi: 75,
    portofolio: 75,
    deskripsi: 'Kurang fokus saat memperhatikan pembelajaran.',
    catatan: 'lebih fokus dan memperhatikan saat pelajaran.'
  },
  {
    nim: '25.15.00215',
    nama: 'Arsal Indra Prasetya',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 80,
    kompetensi: 73.333,
    portofolio: 77.5,
    deskripsi: 'Kreativitas dan keingintahuan tinggi, Daya tangkap baik namun keseriusan belajar kurang.',
    catatan: 'Lebih serius dalam mengerjakan tugas, Juri demonstrasi sebelum mungkin'
  },
  {
    nim: '25.15.00216',
    nama: 'Dzaky Rabbani',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 80,
    kompetensi: 0,
    portofolio: 75,
    deskripsi: 'Kemauan untuk belajar kurang dan mudah menyerah.',
    catatan: 'Lebih aktif saat pembelajaran dan memperbisakan dengan baik. Perlu di tingkatkan rasa tanggung jawab'
  },
  {
    nim: '25.15.00217',
    nama: 'Hasbi Besky Nur',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 80,
    kompetensi: 81.667,
    portofolio: 80,
    deskripsi: 'Dapat memahami pembelajaran dengan baik.',
    catatan: 'Pertahankan dan tingkatkan.'
  },
  {
    nim: '25.15.00218',
    nama: 'Iratus Syahidin F. H. H Maulady',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 80,
    kompetensi: 75,
    portofolio: 80,
    deskripsi: 'Rasa tanggung jawab tinggi. Mencoba sebaik mungkin memahami pembelajaran.',
    catatan: 'Perbanyak explorasi mandiri.'
  },
  {
    nim: '25.15.00219',
    nama: 'Moh. Musa Kholilul S.',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 80,
    kompetensi: 0,
    portofolio: 75,
    deskripsi: 'Pemahaman Kurang, Namun rasa ingin bisa tinggi.',
    catatan: 'Perbanyak Explorasi mandiri maucun bersama teman.'
  },
  {
    nim: '25.15.00220',
    nama: 'Muh. Nairul Alaudin',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 80,
    kompetensi: 75,
    portofolio: 82.5,
    deskripsi: 'Pemahaman baik dan cepat',
    catatan: 'Jangan berhenti Belajar'
  },
  {
    nim: '25.15.00221',
    nama: 'Moh. Salman Alfarizi',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 80,
    kompetensi: 77.5,
    portofolio: 75,
    deskripsi: 'Pemahaman Baik, tanggung jawab dan rasa ingin tahu tinggi.',
    catatan: 'Perbanyak latihan dan explorasi mandiri'
  },
  {
    nim: '25.15.00222',
    nama: 'Muh. Fikri Nayadi',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 80,
    kompetensi: 73.333,
    portofolio: 75,
    deskripsi: 'Rasa ingin tahu tinggi namun kurang fokus saat menyimak belajaran.',
    catatan: 'Lebih fokus dan memperhatikan saat pelajaran.'
  },
  {
    nim: '25.15.00223',
    nama: 'Muh. Ramadhul Fajri',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 80,
    kompetensi: 0,
    portofolio: 0,
    deskripsi: '',
    catatan: ''
  },
  {
    nim: '25.15.00224',
    nama: 'Sayyid Nashih Musyaffa',
    lk_pr: 'LK',
    kkm: 70,
    formatif: 80,
    kompetensi: 78.333,
    portofolio: 80,
    deskripsi: 'Kreativitas Tinggi, Pemahaman Baik',
    catatan: 'Pertahankan dan tingkatkan.'
  },
  {
    nim: '25.15.00225',
    nama: 'Alika Gazella Putri Edrinaz',
    lk_pr: 'PR',
    kkm: 70,
    formatif: 80,
    kompetensi: 80,
    portofolio: 80,
    deskripsi: 'Keseriusan dalam belajar tinggi, Idealisime tinggi.',
    catatan: 'Pertahankan dan tingkatkan.'
  },
  {
    nim: '25.15.00226',
    nama: 'Najwa Aura Sasykirana',
    lk_pr: 'PR',
    kkm: 70,
    formatif: 80,
    kompetensi: 75,
    portofolio: 80,
    deskripsi: 'Dapat memahami pembelajaran dengan baik',
    catatan: 'Perbanyak latihan dan explorasi mandiri'
  },
  {
    nim: '25.15.00227',
    nama: 'Nilna Annisa',
    lk_pr: 'PR',
    kkm: 70,
    formatif: 80,
    kompetensi: 76.667,
    portofolio: 75,
    deskripsi: 'Dapat memahami pembelajaran dengan baik',
    catatan: 'Perbanyak latihan dan explorasi mandiri'
  },
  {
    nim: '25.15.00228',
    nama: 'Nuanisa Zakiyah',
    lk_pr: 'PR',
    kkm: 70,
    formatif: 80,
    kompetensi: 73.333,
    portofolio: 76.5,
    deskripsi: 'Dapat memahami pembelajaran dengan baik',
    catatan: 'Perbanyak latihan dan explorasi mandiri'
  },
  {
    nim: '25.15.00229',
    nama: 'Rif\'ah Syamilah',
    lk_pr: 'PR',
    kkm: 70,
    formatif: 80,
    kompetensi: 75,
    portofolio: 80,
    deskripsi: 'Dapat memahami pembelajaran dengan baik',
    catatan: 'Perbanyak latihan dan explorasi mandiri'
  }
]

async function main() {
  try {
    console.log('🔍 Mencari mata kuliah Desain Kreatif Digital 1...')
    
    // Cari mata kuliah Desain Kreatif Digital 1
    const mataKuliah = await prisma.mata_kuliah.findFirst({
      where: {
        nama: {
          contains: 'Desain Kreatif Digital 1',
          mode: 'insensitive'
        }
      }
    })

    if (!mataKuliah) {
      console.error('❌ Mata kuliah Desain Kreatif Digital 1 tidak ditemukan!')
      return
    }

    console.log(`✅ Mata kuliah ditemukan: ${mataKuliah.nama} (ID: ${mataKuliah.id})`)

    console.log('🔍 Mencari guru pengampu...')
    
    // Cari guru yang mengampu mata kuliah ini
    const pengajaran = await prisma.pengajaran_mata_kuliah.findFirst({
      where: {
        mataKuliahId: mataKuliah.id
      },
      include: {
        users: {
          include: {
            profile_staff: true
          }
        }
      }
    })

    if (!pengajaran) {
      console.error('❌ Guru pengampu tidak ditemukan!')
      return
    }

    const guru = pengajaran.users

    console.log(`✅ Guru ditemukan: ${guru.profile_staff?.namaLengkap || guru.email} (ID: ${guru.id})`)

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

        // Input deskripsi capaian dan catatan (hanya jika ada isinya)
        if (data.deskripsi || data.catatan) {
          await prisma.deskripsi_capaian.upsert({
            where: {
              siswaId_mataKuliahId_guruId: {
                siswaId: siswa.id,
                mataKuliahId: mataKuliah.id,
                guruId: guru.id
              }
            },
            update: {
              deskripsi: data.deskripsi || '',
              catatan: data.catatan || null,
              updatedAt: new Date()
            },
            create: {
              id: crypto.randomUUID(),
              siswaId: siswa.id,
              mataKuliahId: mataKuliah.id,
              guruId: guru.id,
              deskripsi: data.deskripsi || '',
              catatan: data.catatan || null,
              updatedAt: new Date()
            }
          })
        }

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
