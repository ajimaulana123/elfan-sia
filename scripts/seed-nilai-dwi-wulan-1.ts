import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// Data mahasiswa untuk ketiga mata kuliah
const dataMahasiswa = [
  { nim: '25.15.00214', nama: 'Abdullah Revo Al-Haris' },
  { nim: '25.15.00215', nama: 'Andi Indra Praseyta' },
  { nim: '25.15.00216', nama: 'Dzaky Rabbani' },
  { nim: '25.15.00217', nama: 'Hasbi Bezgy Nur' },
  { nim: '25.15.00218', nama: 'Ifadus Syahidin F.H. El Maududy' },
  { nim: '25.15.00219', nama: 'Moh. Musa Kholief S.' },
  { nim: '25.15.00220', nama: 'Moh. Nauval Alaudin' },
  { nim: '25.15.00221', nama: 'Moh. Salman Alfariyi' },
  { nim: '25.15.00222', nama: 'Muh. Fikri Arsyad' },
  { nim: '25.15.00223', nama: 'Muh. Ranaufal Fajri' },
  { nim: '25.15.00224', nama: 'Sayyid Naabih Musyaffa' },
  { nim: '25.15.00225', nama: 'Alika Gazella Putri Istimaz' },
  { nim: '25.15.00226', nama: 'Najwa Aulia Sassykirana' },
  { nim: '25.15.00227', nama: 'Nilna Armina' },
  { nim: '25.15.00228', nama: 'Nusaiba Zakiyah' },
  { nim: '25.15.00229', nama: 'Rif\'ah Syamilah' }
]

// Data nilai untuk Desain Kreatif Digital
const nilaiDesainKreatifDigital = [
  { nim: '25.15.00214', formatif: 70, kompetensi: 75, portofolio: 92.5, deskripsi: 'Dari segi kompetensi, mahasiswa sudah cukup baik, namun aspek kreativitas dalam menciptakan ide masih perlu diasah', catatan: 'Saya menyarankan kamu untuk memperkaya pengalaman belajar melalui latihan yang intens dan eksplorasi mandiri yang lebih mendalam' },
  { nim: '25.15.00215', formatif: 70, kompetensi: 60, portofolio: 88.75, deskripsi: 'Mahasiswa mampu memahami kompetensi dengan baik, messki kreativitas masih memerlukan gasasan perlu ditingkatkan', catatan: 'Kamu sudah berada di jalur yang tepat, tinggal memperbanyak latihan dan memperkaya eksplorasi mandiri untuk mencapai level yang lebih tinggi' },
  { nim: '25.15.00216', formatif: 70, kompetensi: 65, portofolio: 80, deskripsi: 'Mahasiswa sudah baik, namun perlu lebih optimal jika kamu/rutin berilatih dan memperkuat eksplorasi secara mandiri', catatan: 'Kemampuan sudah baik namun lebih optimal jika kamu/rutin berilatih dan memperkuat eksplorasi secara mandiri' },
  { nim: '25.15.00217', formatif: 70, kompetensi: 90, portofolio: 90, deskripsi: 'Pemahaman kompetensi sudah diuasai dengan baik, rasa ingin tahu masih perlu ditingkatkan dalam menciptakan ide kreatif. Oke', catatan: 'Lanjutkan semangat belajarmu dengan memperbanyak eksplorasi guna memperkaya pengalaman belajar' },
  { nim: '25.15.00218', formatif: 70, kompetensi: 90, portofolio: 87.5, deskripsi: 'Mahasiswa telah memahami kompetensi dengan baik, hanya perlu memperbanyak analisis desain', catatan: 'Manfaatkan waktu sengggang untuk memperkuat skill desain' },
  { nim: '25.15.00219', formatif: 70, kompetensi: 80, portofolio: 87.5, deskripsi: 'Sudah mampu memahami materi dan teknik desain, namun perlu mambah eksplorasi untuk memperkuat kreativitas dalam menciptakan ide visual perlu lebih baik', catatan: 'Perbanyak praktik menggunakan tools desain agar lebih terbiasa' },
  { nim: '25.15.00220', formatif: 70, kompetensi: 85, portofolio: 91.25, deskripsi: 'Dapat menggunakan teknik dengan baik, tetapi kreativitas masih bisa ditingkatkan', catatan: 'Lebih terbuka dan jangan ragu untuk mencoba hal baru' },
  { nim: '25.15.00221', formatif: 70, kompetensi: 85, portofolio: 90, deskripsi: 'Pemahaman kompetensi sudah baik, tanggung jawab dan rasa ingin tahu tinggi namun perlu lebih kreatif dalam menciptakan ide visual', catatan: 'Perbanyak latihan dan eksplorasi mandiri' },
  { nim: '25.15.00222', formatif: 70, kompetensi: 85, portofolio: 84.75, deskripsi: 'Mahasiswa telah menguasai kompetensi dengan baik, namun perlu lebih fokus saat menyimak pelajaran', catatan: 'Lebih fokus dan memperhitungkan saat pelajaran' },
  { nim: '25.15.00223', formatif: 70, kompetensi: 70, portofolio: 70, deskripsi: '1 Project tugas belum terselesaikan, Komunikasi dengan guru terbatas', catatan: 'Semoga bisa muai mengikuti kelas agar memperoleh pemahaman yang lebih baik' },
  { nim: '25.15.00224', formatif: 70, kompetensi: 80, portofolio: 93.75, deskripsi: 'Mahasiswa telah menunjukkan pemahaman yang cukup baik terhadap kompetensi, namun perlu memperkuat kreativitas dalam menghasilkan ide kreatif untuk menghasilkan karya yang lebih berkombang', catatan: 'Lanjutkan semangat belajarmu dengan memperbanyak eksplorasi mandiri untuk memperdalam pemahaman' },
  { nim: '25.15.00225', formatif: 70, kompetensi: 90, portofolio: 91.25, deskripsi: 'Memiliki teknik yang baik dan stabil, hanya perlu memperkuat kreativitas dalam menciptakan ide kreatif', catatan: 'Buat portfolio bertema agar ide lebih terarah' },
  { nim: '25.15.00226', formatif: 70, kompetensi: 95, portofolio: 88.75, deskripsi: 'Mahasiswa telah memahami materi dengan cepat, namun kreativitas visual sudah cukup optimal, well', catatan: 'Lanjutkan semangat belajarmu dengan memperbanyak pengetahuan dan eksplorasi secara mandiri' },
  { nim: '25.15.00227', formatif: 70, kompetensi: 90, portofolio: 93.75, deskripsi: 'Pemahaman kompetensi sudah diuasai dengan baik, tetapi masih perlu memperkuat kreativitas dalam menciptakan karya kreatif yang sempurna', catatan: 'Teruskan antusiasme belajarmu dengan menambah intensitas dan eksplorasi mandiri untuk berkembang lebih baik' },
  { nim: '25.15.00228', formatif: 70, kompetensi: 90, portofolio: 92.5, deskripsi: 'Mahasiswa telah memahami kompetensi dengan baik, namun perlu lebih optimal jika kamu/rutin berilatih dan memperkuat eksplorasi secara mandiri', catatan: 'Pertahankan motivasi belajarmu dengan rutin berilatih dan memperbanyak wawasan melalui berbagai sumber pembelajaran' },
  { nim: '25.15.00229', formatif: 70, kompetensi: 85, portofolio: 91.75, deskripsi: 'Mahasiswa memiliki pemahaman yang baik terhadap kompetensi, tetapi perlu memperkuat kreativitas dalam menciptakan ide kreatif secara lebih inovatif. Sip', catatan: 'Tingkatkan kualitas belajarmu melalui membaca tantangan baru, memperbanyak latihan dan eksplorasi secara mandiri' }
]

// Data nilai untuk UI/UX Design 1
const nilaiUIUXDesign1 = [
  { nim: '25.15.00214', formatif: 70, kompetensi: 80, portofolio: 80, deskripsi: 'Memahami kompetensi dengan baik, namun perlu eksplorasi ide kreatif', catatan: 'Perbanyak latihan mandiri dan eksplorasi referensi visual' },
  { nim: '25.15.00215', formatif: 70, kompetensi: 80, portofolio: 80, deskripsi: 'Sudah mampu menguasai desain dengan baik, tetapi perlu meningkatkan orisinalitas konsep', catatan: 'Kamu sudah membuat proyek kecil untuk menambah portofolio' },
  { nim: '25.15.00216', formatif: 70, kompetensi: 72, portofolio: 72, deskripsi: 'Pemahaman dasar cukup baik, namun perlu lebih sering berlatih', catatan: 'Langsung praktik untuk melakukan experiment desain' },
  { nim: '25.15.00217', formatif: 70, kompetensi: 90, portofolio: 90, deskripsi: 'Memiliki teknik yang sangat baik dan stabil, hanya perlu menambah variasi konsep', catatan: 'Tetap konsisten berilatih dan pelajari teknik baru' },
  { nim: '25.15.00218', formatif: 70, kompetensi: 87, portofolio: 87.25, deskripsi: 'Menunjukkan perkembangan yang baik, hanya perlu memperbanyak analisis desain', catatan: 'Manfaatkan waktu sengggang untuk memperkuat skill desain' },
  { nim: '25.15.00219', formatif: 70, kompetensi: 83, portofolio: 83, deskripsi: 'Sudah mampu mengikuti pembelajaran dengan baik, tetapi perlu lebih dalam', catatan: 'Perbanyak praktik menggunakan tools desain agar lebih terbiasa' },
  { nim: '25.15.00220', formatif: 70, kompetensi: 88, portofolio: 88, deskripsi: 'Dapat menggunakan teknik dengan baik, tetapi kreativitas masih bisa ditingkatkan', catatan: 'Lebih terbuka dan jangan ragu untuk mencoba hal baru' },
  { nim: '25.15.00221', formatif: 70, kompetensi: 83, portofolio: 83, deskripsi: 'Memahami kompetensi dengan baik, hanya perlu lebih kreatif dalam menciptakan visual', catatan: 'Perbanyak latihan dan eksplorasi mandiri' },
  { nim: '25.15.00222', formatif: 70, kompetensi: 83, portofolio: 83, deskripsi: 'Sudah mampu mengikuti materi dengan baik, tetapi detail eksplorasi perlu ditingkatkan', catatan: 'Cobalah membuat mini-project untuk menambah jam terbang' },
  { nim: '25.15.00223', formatif: 70, kompetensi: 70, portofolio: 70, deskripsi: 'Belum menunjukkan partisipasi di kelas sebagaimana kompetensi harus dipelajari', catatan: 'Semoga bisa muai mengikuti kelas agar memperoleh pemahaman yang lebih baik' },
  { nim: '25.15.00224', formatif: 70, kompetensi: 87, portofolio: 87.25, deskripsi: 'Sudah dapat menerangkan kompetensi dengan baik, namun eksplorasi ide perlu ditingkatkan', catatan: 'Gunakan waktu luang untuk membuat karya eksperimen' },
  { nim: '25.15.00225', formatif: 70, kompetensi: 90, portofolio: 90, deskripsi: 'Memiliki teknik yang baik dan stabil, hanya perlu memperkuat kreativitas', catatan: 'Buat portfolio bertema agar ide lebih terarah' },
  { nim: '25.15.00226', formatif: 70, kompetensi: 88, portofolio: 88, deskripsi: 'Mampu memahami materi dengan cepat, namun kreativitas visual sudah cukup optimal', catatan: 'Lanjutkan semangat belajarmu dengan memperbanyak pengetahuan' },
  { nim: '25.15.00227', formatif: 70, kompetensi: 87, portofolio: 87.25, deskripsi: 'Pemahaman cukup mendalam, tetapi perlu perlu memperkuat kreativitas', catatan: 'Coba berbagai style desain untuk menemukan gaya unik sendiri' },
  { nim: '25.15.00228', formatif: 70, kompetensi: 87, portofolio: 87, deskripsi: 'Mahasiswa telah memahami kompetensi dengan baik, namun perlu lebih optimal', catatan: 'Pertahankan motivasi belajarmu dengan rutin berilatih' },
  { nim: '25.15.00229', formatif: 70, kompetensi: 87, portofolio: 87.25, deskripsi: 'Mampu memahami materi dengan cepat, namun perlu pendalaman visual', catatan: 'Tingkatkan kualitas belajarmu melalui membaca tantangan baru' }
]

// Data nilai untuk Desain Kreatif AI
const nilaiDesainKreatifAI = [
  { nim: '25.15.00214', formatif: 70, kompetensi: 75, portofolio: 92.5, deskripsi: 'Dari segi kompetensi, mahasiswa sudah cukup baik, namun aspek kreativitas dalam menciptakan ide masih perlu diasah', catatan: 'Saya menyarankan kamu untuk memperkaya pengalaman belajar melalui latihan yang intens dan eksplorasi mandiri yang lebih mendalam' },
  { nim: '25.15.00215', formatif: 70, kompetensi: 60, portofolio: 88.75, deskripsi: 'Mahasiswa mampu memahami kompetensi dengan baik, messki kreativitas masih memerlukan gasasan perlu ditingkatkan', catatan: 'Kamu sudah berada di jalur yang tepat, tinggal memperbanyak latihan dan memperkaya eksplorasi mandiri untuk mencapai level yang lebih tinggi' },
  { nim: '25.15.00216', formatif: 70, kompetensi: 65, portofolio: 80, deskripsi: 'Mahasiswa sudah baik, namun perlu lebih optimal jika kamu/rutin berilatih dan memperkuat eksplorasi secara mandiri', catatan: 'Kemampuan sudah baik namun lebih optimal jika kamu/rutin berilatih dan memperkuat eksplorasi secara mandiri' },
  { nim: '25.15.00217', formatif: 70, kompetensi: 90, portofolio: 90, deskripsi: 'Pemahaman kompetensi sudah diuasai dengan baik, rasa ingin tahu masih perlu ditingkatkan dalam menciptakan ide kreatif', catatan: 'Lanjutkan semangat belajarmu dengan memperbanyak eksplorasi guna memperkaya pengalaman belajar' },
  { nim: '25.15.00218', formatif: 70, kompetensi: 90, portofolio: 87.5, deskripsi: 'Mahasiswa telah memahami kompetensi dengan baik, hanya perlu memperbanyak analisis desain', catatan: 'Manfaatkan waktu sengggang untuk memperkuat skill desain' },
  { nim: '25.15.00219', formatif: 70, kompetensi: 80, portofolio: 87.5, deskripsi: 'Sudah mampu memahami materi dan teknik desain, namun perlu mambah eksplorasi untuk memperkuat kreativitas', catatan: 'Perbanyak praktik menggunakan tools desain agar lebih terbiasa' },
  { nim: '25.15.00220', formatif: 70, kompetensi: 85, portofolio: 91.25, deskripsi: 'Penguasaan kompetensi mahasiswa terlalui baik, namun inisiatif dari ide kreatif masih perlu diperbaiki. Semangat', catatan: 'Eksplorasi mandiri yang lebih intens dan sertai latihan berkelanjutan akan membawa kualitas hasil pelajarmu' },
  { nim: '25.15.00221', formatif: 70, kompetensi: 85, portofolio: 90, deskripsi: 'Pemahaman kompetensi sudah baik, tanggung jawab dan rasa ingin tahu tinggi namun perlu lebih kreatif dalam menciptakan ide visual', catatan: 'Perbanyak latihan dan eksplorasi mandiri' },
  { nim: '25.15.00222', formatif: 70, kompetensi: 85, portofolio: 84.75, deskripsi: 'Mahasiswa telah menguasai kompetensi dengan baik, namun perlu lebih fokus saat menyimak pelajaran', catatan: 'Teruskan antusiasme belajarmu dengan menambah intensitas dan eksplorasi mandiri untuk berkembang lebih baik' },
  { nim: '25.15.00223', formatif: 70, kompetensi: 70, portofolio: 70, deskripsi: '1 Project tugas belum terselesaikan, Komunikasi dengan guru terbatas', catatan: 'Saya mendorong kamu untuk lebih sering bertanya dan mengikuti pelajaran dengan lebih aktif' },
  { nim: '25.15.00224', formatif: 70, kompetensi: 80, portofolio: 93.75, deskripsi: 'Mahasiswa telah menunjukkan pemahaman yang cukup baik terhadap kompetensi, namun perlu memperkuat kreativitas', catatan: 'Lanjutkan progresmu dengan latihan yang konsisten dan eksplorasi mandiri untuk memperdalam pemahaman' },
  { nim: '25.15.00225', formatif: 70, kompetensi: 90, portofolio: 91.25, deskripsi: 'Memiliki teknik yang baik dan stabil, hanya perlu memperkuat kreativitas dalam menciptakan ide kreatif', catatan: 'Potensi ini berterima kasih tahun konsisten dengan eksplorasi mandiri yang lebih luas' },
  { nim: '25.15.00226', formatif: 70, kompetensi: 95, portofolio: 88.75, deskripsi: 'Mahasiswa telah memahami kompetensi dengan cepat, namun kreativitas visual sudah diuasai dengan baik, well', catatan: 'Lanjutkan semangat belajarmu dengan memperbanyak pengetahuan dan eksplorasi mandiri untuk memperdalam pemahaman' },
  { nim: '25.15.00227', formatif: 70, kompetensi: 90, portofolio: 93.75, deskripsi: 'Pemahaman kompetensi sudah diuasai dengan baik, tetapi masih perlu memperkuat kreativitas dalam menciptakan karya kreatif', catatan: 'Teruskan antusiasme belajarmu dengan menambah intensitas dan eksplorasi mandiri guna memperkaya pengalaman' },
  { nim: '25.15.00228', formatif: 70, kompetensi: 90, portofolio: 92.5, deskripsi: 'Mahasiswa telah memahami kompetensi dengan baik, namun perlu lebih optimal jika kamu/rutin berilatih dan memperkuat eksplorasi secara mandiri', catatan: 'Pertahankan motivasi belajarmu dengan rutin berilatih dan memperbanyak wawasan melalui berbagai sumber pembelajaran' },
  { nim: '25.15.00229', formatif: 70, kompetensi: 85, portofolio: 91.75, deskripsi: 'Mahasiswa memiliki pemahaman yang baik terhadap kompetensi, tetapi perlu memperkuat kreativitas dalam menciptakan ide kreatif secara lebih inovatif', catatan: 'Tingkatkan kualitas belajarmu melalui membaca tantangan baru, memperbanyak latihan dan eksplorasi secara mandiri' }
]

// Mapping mata kuliah dengan data nilai
const mataKuliahData = [
  { nama: 'Desain Kreatif Digital', data: nilaiDesainKreatifDigital },
  { nama: 'UI/UX Design 1', data: nilaiUIUXDesign1 },
  { nama: 'Desain Kreatif AI', data: nilaiDesainKreatifAI }
]

async function inputDataForMataKuliah(mataKuliahNama: string, nilaiData: any[]) {
  console.log(`\n${'='.repeat(60)}`)
  console.log(`📚 Memproses: ${mataKuliahNama}`)
  console.log('='.repeat(60))

  try {
    // Cari mata kuliah
    const mataKuliah = await prisma.mata_kuliah.findFirst({
      where: {
        nama: {
          contains: mataKuliahNama,
          mode: 'insensitive'
        }
      }
    })

    if (!mataKuliah) {
      console.error(`❌ Mata kuliah "${mataKuliahNama}" tidak ditemukan!`)
      return { success: 0, error: 0 }
    }

    console.log(`✅ Mata kuliah ditemukan: ${mataKuliah.nama} (ID: ${mataKuliah.id})`)

    // Cari guru pengampu
    const pengajaran = await prisma.pengajaran_mata_kuliah.findFirst({
      where: { mataKuliahId: mataKuliah.id },
      include: { users: { include: { profile_staff: true } } }
    })

    if (!pengajaran) {
      console.error(`❌ Guru pengampu untuk "${mataKuliahNama}" tidak ditemukan!`)
      return { success: 0, error: 0 }
    }

    const guru = pengajaran.users
    console.log(`✅ Guru ditemukan: ${guru.profile_staff?.namaLengkap || guru.email}`)

    // Cari Dwi Wulan 1
    const dwiWulan = await prisma.dwi_wulan.findFirst({
      where: {
        dwiWulanKe: 1,
        semester_angkatan: {
          angkatan: {
            tahun: new Date().getFullYear()
          }
        }
      }
    })

    if (!dwiWulan) {
      console.error(`❌ Dwi Wulan 1 tidak ditemukan!`)
      return { success: 0, error: 0 }
    }

    console.log(`✅ Dwi Wulan ditemukan: ${dwiWulan.nama}`)

    let successCount = 0
    let errorCount = 0

    for (const data of nilaiData) {
      try {
        // Cari siswa berdasarkan NIM
        const siswa = await prisma.users.findFirst({
          where: { profile_mahasiswa: { nim: data.nim } },
          include: { profile_mahasiswa: true }
        })

        if (!siswa) {
          console.log(`⚠️  ${data.nim} - ${data.nama}: Tidak ditemukan`)
          errorCount++
          continue
        }

        // Input nilai (Formatif, Kompetensi, Portofolio)
        const nilaiTypes = [
          { jenisAsesmen: 'FORMATIF', nilai: data.formatif },
          { jenisAsesmen: 'KOMPETENSI', nilai: data.kompetensi },
          { jenisAsesmen: 'PORTOFOLIO', nilai: data.portofolio }
        ]

        for (const nilaiType of nilaiTypes) {
          const existingNilai = await prisma.nilai.findFirst({
            where: {
              siswaId: siswa.id,
              mataKuliahId: mataKuliah.id,
              guruId: guru.id,
              jenisAsesmen: nilaiType.jenisAsesmen as any,
              dwiWulanId: dwiWulan.id
            }
          })

          if (existingNilai) {
            await prisma.nilai.update({
              where: { id: existingNilai.id },
              data: { nilai: nilaiType.nilai, updatedAt: new Date() }
            })
          } else {
            await prisma.nilai.create({
              data: {
                id: crypto.randomUUID(),
                siswaId: siswa.id,
                mataKuliahId: mataKuliah.id,
                guruId: guru.id,
                jenisAsesmen: nilaiType.jenisAsesmen as any,
                nilai: nilaiType.nilai,
                dwiWulanId: dwiWulan.id,
                updatedAt: new Date()
              }
            })
          }
        }

        // Input deskripsi capaian
        if (data.deskripsi) {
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
              catatan: data.catatan || null,
              updatedAt: new Date()
            },
            create: {
              id: crypto.randomUUID(),
              siswaId: siswa.id,
              mataKuliahId: mataKuliah.id,
              guruId: guru.id,
              deskripsi: data.deskripsi,
              catatan: data.catatan || null,
              updatedAt: new Date()
            }
          })
        }

        console.log(`✅ ${data.nim} - ${data.nama}`)
        successCount++

      } catch (error) {
        console.error(`❌ ${data.nim} - ${data.nama}: ${error}`)
        errorCount++
      }
    }

    console.log(`\n📊 ${mataKuliahNama}:`)
    console.log(`   ✅ Berhasil: ${successCount}`)
    console.log(`   ❌ Gagal: ${errorCount}`)

    return { success: successCount, error: errorCount }

  } catch (error) {
    console.error(`❌ Error memproses ${mataKuliahNama}:`, error)
    return { success: 0, error: 0 }
  }
}

async function main() {
  try {
    console.log('\n🚀 Memulai input data nilai Dwi Wulan 1...\n')

    let totalSuccess = 0
    let totalError = 0

    for (const { nama, data } of mataKuliahData) {
      const result = await inputDataForMataKuliah(nama, data)
      totalSuccess += result.success
      totalError += result.error
    }

    console.log(`\n${'='.repeat(60)}`)
    console.log('📊 RINGKASAN TOTAL:')
    console.log(`✅ Total Berhasil: ${totalSuccess}`)
    console.log(`❌ Total Gagal: ${totalError}`)
    console.log('='.repeat(60) + '\n')

  } catch (error) {
    console.error('❌ Error:', error)
  } finally {
    await prisma.$disconnect()
  }
}

main()
