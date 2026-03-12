import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'
import { randomUUID } from 'crypto'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting seed...')

  // KOSONGKAN DATABASE
  console.log('🗑️  Clearing database...')
  await prisma.pengajaran_mata_kuliah.deleteMany({})
  console.log('  ✓ Cleared pengajaran_mata_kuliah')
  
  await prisma.mata_kuliah.deleteMany({})
  console.log('  ✓ Cleared mata_kuliah')
  
  await prisma.profile_staff.deleteMany({})
  console.log('  ✓ Cleared profile_staff')
  
  await prisma.profile_mahasiswa.deleteMany({})
  console.log('  ✓ Cleared profile_mahasiswa')
  
  await prisma.users.deleteMany({})
  console.log('  ✓ Cleared users')

  // Data Dosen/Guru (tanpa no 15, 16, 17)
  const dosenData = [
    { no: 1, nama: 'Dewan Asatidz', email: 'dewan.asatidz@example.com', role: 'ADMIN' },
    { no: 2, nama: 'Ust. Junaedy Alfan', email: 'junaedy.alfan@example.com', role: 'GURU' },
    { no: 3, nama: 'Ustzh. Atie Aflahah', email: 'atie.aflahah@example.com', role: 'GURU' },
    { no: 4, nama: 'Ust. Rizal Al Maududy', email: 'rizal.maududy@example.com', role: 'GURU' },
    { no: 5, nama: 'Ust. Qoid Asykari', email: 'qoid.asykari@example.com', role: 'GURU' },
    { no: 6, nama: 'Ustzh. Evi Fitriana Hanifah, LC.', email: 'evi.fitriana@example.com', role: 'GURU' },
    { no: 8, nama: 'Ust. Arif Fatoni Rohman, S.Ds.', email: 'arif.fatoni@example.com', role: 'GURU' },
    { no: 9, nama: 'Ust. Herlambang Gilang SN.', email: 'herlambang.gilang@example.com', role: 'GURU' },
    { no: 10, nama: 'Ust. M. Haqqi Alfath, S.Kom', email: 'haqqi.alfath@example.com', role: 'GURU' },
    { no: 11, nama: 'Ust. Aji Maulana', email: 'aji.maulana@example.com', role: 'GURU' },
    { no: 12, nama: 'Ust. Hadi Wibowo, S.T', email: 'hadi.wibowo@example.com', role: 'GURU' },
    { no: 13, nama: 'Ustzh. Haliza Assyifa M., A.Md', email: 'haliza.assyifa@example.com', role: 'GURU' },
    { no: 14, nama: 'Ust. Akbar Ramadhan, S.Ds', email: 'akbar.ramadhan@example.com', role: 'GURU' },
  ]

  // Data Mata Kuliah
  const mataKuliahData = [
    { code: 'A', nama: 'Morning Spirit', blokKe: null },
    { code: 'B', nama: 'Adab Filsafis', blokKe: null },
    { code: 'C', nama: 'Parenting', blokKe: null },
    { code: 'D', nama: 'Adab Praktis', blokKe: null },
    { code: 'E', nama: 'Fadhilah Amal', blokKe: null },
    { code: 'F', nama: 'Tsaqofah Islamiyah', blokKe: null },
    { code: 'G', nama: 'Kreativ Digital Profesional', blokKe: null },
    { code: 'H', nama: 'Kreativ AI Profesional', blokKe: null },
    { code: 'I', nama: 'Programming', blokKe: null },
    { code: 'J', nama: 'AI Engineering', blokKe: null },
    { code: 'K', nama: 'Teknologi & Inovasi Digital (IOT)', blokKe: null },
    { code: 'L', nama: 'UI/UX', blokKe: null },
    { code: 'M', nama: 'Eksplorasi & Fortpolio', blokKe: null },
    { code: 'N', nama: 'Super Star', blokKe: null },
    { code: 'O', nama: 'Literasi', blokKe: null },
    { code: 'P', nama: 'Elfan Teaching', blokKe: null },
  ]

  // Data Mahasiswa/Siswa (semua NIM diubah ke 25.15.xxxxx)
  const mahasiswaData = [
    { nim: '00.00.00000', nama: 'Fulan', email: 'fulan@example.com' },
    { nim: '25.15.00214', nama: 'Abdullah Revo Al-Haris', email: 'abdullah.revo@example.com' },
    { nim: '25.15.00215', nama: 'Andi Indra Prasetya', email: 'andi.indra@example.com' },
    { nim: '25.15.00216', nama: 'Dzaky Rabbani', email: 'dzaky.rabbani@example.com' },
    { nim: '25.15.00217', nama: 'Hasbi Bezgy Nur', email: 'hasbi.bezgy@example.com' },
    { nim: '25.15.00218', nama: 'Ifadus Syahidin F.H. El Maududy', email: 'ifadus.syahidin@example.com' },
    { nim: '25.15.00219', nama: 'Moh. Musa Kholief S.', email: 'moh.musa@example.com' },
    { nim: '25.15.00220', nama: 'Moh. Nauval Alaudin', email: 'moh.nauval@example.com' },
    { nim: '25.15.00221', nama: 'Moh. Salman Alfariyi', email: 'moh.salman@example.com' },
    { nim: '25.15.00222', nama: 'Muh. Fikri Arsyad', email: 'muh.fikri@example.com' },
    { nim: '25.15.00223', nama: 'Muh. Ranaufal Fajri', email: 'muh.ranaufal@example.com' },
    { nim: '25.15.00224', nama: 'Sayyid Naabih Musyaffa', email: 'sayyid.naabih@example.com' },
    { nim: '25.15.00212', nama: 'Alika Gazella Putri Istimaz', email: 'alika.gazella@example.com' },
    { nim: '25.15.00213', nama: 'Najwa Aulia Sassykirana', email: 'najwa.aulia@example.com' },
    { nim: '25.15.00225', nama: 'Nilna Armina', email: 'nilna.armina@example.com' },
    { nim: '25.15.00226', nama: 'Nusaiba Zakiyah', email: 'nusaiba.zakiyah@example.com' },
    { nim: '25.15.00227', nama: "Rif'ah Syamilah", email: 'rifah.syamilah@example.com' },
  ]

  // Mapping jadwal ke mata kuliah dan dosen (tanpa no 15, 16, 17)
  const jadwalMapping = [
    // Senin
    { hari: 'Senin', jam: '07.45-08.45', kode: 'H9', dosenNo: 9 },
    { hari: 'Senin', jam: '08.45-09.45', kode: 'H9', dosenNo: 9 },
    { hari: 'Senin', jam: '10.00-11.00', kode: 'H9', dosenNo: 9 },
    { hari: 'Senin', jam: '11.00-12.00', kode: 'H9', dosenNo: 9 },
    
    // Selasa
    { hari: 'Selasa', jam: '07.45-08.45', kode: 'J11', dosenNo: 11 },
    { hari: 'Selasa', jam: '08.45-09.45', kode: 'J11', dosenNo: 11 },
    { hari: 'Selasa', jam: '10.00-11.00', kode: 'J11', dosenNo: 11 },
    { hari: 'Selasa', jam: '11.00-12.00', kode: 'J11', dosenNo: 11 },
    
    // Rabu
    { hari: 'Rabu', jam: '07.45-08.45', kode: 'J11', dosenNo: 11 },
    { hari: 'Rabu', jam: '08.45-09.45', kode: 'J11', dosenNo: 11 },
    { hari: 'Rabu', jam: '10.00-11.00', kode: 'J11', dosenNo: 11 },
    { hari: 'Rabu', jam: '11.00-12.00', kode: 'J11', dosenNo: 11 },
    
    // Kamis
    { hari: 'Kamis', jam: '07.45-08.45', kode: 'I10', dosenNo: 10 },
    { hari: 'Kamis', jam: '08.45-09.45', kode: 'I10', dosenNo: 10 },
    { hari: 'Kamis', jam: '10.00-11.00', kode: 'I10', dosenNo: 10 },
    { hari: 'Kamis', jam: '11.00-12.00', kode: 'I10', dosenNo: 10 },
    
    // Jumat
    { hari: 'Jumat', jam: '07.45-08.45', kode: 'I10', dosenNo: 10 },
    { hari: 'Jumat', jam: '08.45-09.45', kode: 'I10', dosenNo: 10 },
    { hari: 'Jumat', jam: '10.00-11.00', kode: 'I10', dosenNo: 10 },
    { hari: 'Jumat', jam: '11.00-12.00', kode: 'I10', dosenNo: 10 },
    
    // Sabtu
    { hari: 'Sabtu', jam: '07.45-08.45', kode: 'L13', dosenNo: 13 },
    { hari: 'Sabtu', jam: '08.45-09.45', kode: 'L13', dosenNo: 13 },
    { hari: 'Sabtu', jam: '10.00-11.00', kode: 'L13', dosenNo: 13 },
  ]

  const hashedPassword = await bcrypt.hash('123123', 10)

  // Create Dosen/Guru
  console.log('\n📝 Creating dosen/guru...')
  const dosenMap = new Map()
  
  for (const dosen of dosenData) {
    const user = await prisma.users.create({
      data: {
        id: randomUUID(),
        email: dosen.email,
        password: hashedPassword,
        role: dosen.role as any,
        updatedAt: new Date(),
        profile_staff: {
          create: {
            id: randomUUID(),
            namaLengkap: dosen.nama,
            updatedAt: new Date(),
          },
        },
      },
    })
    dosenMap.set(dosen.no, user.id)
    console.log(`  ✓ ${dosen.nama} (${dosen.role})`)
  }

  // Create Mata Kuliah
  console.log('\n📚 Creating mata kuliah...')
  const mataKuliahMap = new Map()
  
  for (const mk of mataKuliahData) {
    const mataKuliah = await prisma.mata_kuliah.create({
      data: {
        id: randomUUID(),
        nama: mk.nama,
        status: true,
        updatedAt: new Date(),
      },
    })
    mataKuliahMap.set(mk.code, mataKuliah.id)
    console.log(`  ✓ [${mk.code}] ${mk.nama}`)
  }

  // Create Mahasiswa/Siswa
  console.log('\n👨‍🎓 Creating mahasiswa/siswa...')
  
  for (const mhs of mahasiswaData) {
    await prisma.users.create({
      data: {
        id: randomUUID(),
        email: mhs.email,
        password: hashedPassword,
        role: 'MAHASISWA',
        updatedAt: new Date(),
        profile_mahasiswa: {
          create: {
            id: randomUUID(),
            nim: mhs.nim,
            namaLengkap: mhs.nama,
            updatedAt: new Date(),
          },
        },
      },
    })
    console.log(`  ✓ ${mhs.nim} - ${mhs.nama}`)
  }

  // Create Pengajaran Mata Kuliah
  console.log('\n🎓 Creating pengajaran mata kuliah...')
  
  // Group by kode and dosenNo to avoid duplicates
  const pengajaranUnique = new Map()
  
  for (const jadwal of jadwalMapping) {
    const key = `${jadwal.kode}-${jadwal.dosenNo}`
    if (!pengajaranUnique.has(key)) {
      pengajaranUnique.set(key, {
        kode: jadwal.kode,
        dosenNo: jadwal.dosenNo,
        hari: [jadwal.hari],
      })
    } else {
      const existing = pengajaranUnique.get(key)
      if (!existing.hari.includes(jadwal.hari)) {
        existing.hari.push(jadwal.hari)
      }
    }
  }

  for (const [key, data] of pengajaranUnique) {
    const mataKuliahId = mataKuliahMap.get(data.kode.replace(/\d+$/, ''))
    const guruId = dosenMap.get(data.dosenNo)

    if (mataKuliahId && guruId) {
      const mataKuliah = await prisma.mata_kuliah.findUnique({
        where: { id: mataKuliahId },
      })

      const dosen = await prisma.users.findUnique({
        where: { id: guruId },
        include: { profile_staff: true },
      })

      await prisma.pengajaran_mata_kuliah.create({
        data: {
          guruId,
          mataKuliahId,
          semester: 'Dwi Wulan 1',
          tahunAjaran: '2024/2025',
          jumlahSiswa: 30, // Default, bisa diubah nanti
          keterangan: `Hari: ${data.hari.join(', ')}`,
          status: true,
        },
      })

      console.log(`  ✓ ${dosen?.profile_staff?.namaLengkap} mengampu ${mataKuliah?.nama}`)
    }
  }

  console.log('\n✅ Seed completed successfully!')
  console.log('\n📊 Summary:')
  console.log(`  - Dosen/Guru: ${dosenData.length} (1 ADMIN, ${dosenData.length - 1} GURU)`)
  console.log(`  - Mahasiswa/Siswa: ${mahasiswaData.length}`)
  console.log(`  - Mata Kuliah: ${mataKuliahData.length}`)
  console.log(`  - Pengajaran: ${pengajaranUnique.size}`)
  console.log('\n🔑 Password for all users: 123123')
  console.log('\n👤 Admin Account:')
  console.log('   Email: dewan.asatidz@example.com')
  console.log('   Password: 123123')
  console.log('\n👨‍🏫 Contoh Guru:')
  console.log('   Email: haqqi.alfath@example.com')
  console.log('   Password: 123123')
  console.log('\n👨‍🎓 Contoh Mahasiswa:')
  console.log('   Email: abdullah.revo@example.com')
  console.log('   Password: 123123')
  console.log('   NIM: 25.15.00214')
}

main()
  .catch((e) => {
    console.error('❌ Error during seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
