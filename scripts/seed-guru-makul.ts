import prisma from '../lib/prisma';
import bcrypt from 'bcryptjs';

interface GuruData {
  nama: string;
  mataKuliah: string[];
}

const guruList: GuruData[] = [
  { nama: 'Junaedy Alfan', mataKuliah: ['Adab FLs'] },
  { nama: 'Rizal Al Maudy', mataKuliah: ['Adab Pts'] },
  { nama: 'Qoid Asykari', mataKuliah: ['Fadhilah Amal', 'Literasi & Komunikasi'] },
  { nama: 'Atie Aflahah', mataKuliah: ['Parentig'] },
  { nama: 'Evi Fitriana Hanifah', mataKuliah: ['Staqofah Islamiyah'] },
  { nama: 'Akbar Ramadhan', mataKuliah: ['Desain Kreatif Digital 1'] },
  { nama: 'Herlambang Gilang', mataKuliah: ['Desain Kreatif AI'] },
  { nama: 'Haliza Asyifa Maulida', mataKuliah: ['UI/UX'] },
  { nama: 'Atina Sayidatul Ummah', mataKuliah: ['Ms Office'] },
];

async function seedGuruMakul() {
  console.log('Starting seed guru and mata kuliah assignment...');

  const defaultPassword = await bcrypt.hash('123456', 10);

  for (const guru of guruList) {
    try {
      // Generate email from name
      const email = guru.nama
        .toLowerCase()
        .replace(/\s+/g, '.')
        .replace(/[^a-z.]/g, '') + '@guru.com';

      console.log(`\nProcessing: ${guru.nama} (${email})`);

      // Check if user already exists
      let user = await prisma.users.findUnique({
        where: { email },
      });

      if (!user) {
        // Create user with role GURU
        user = await prisma.users.create({
          data: {
            id: crypto.randomUUID(),
            email,
            password: defaultPassword,
            role: 'GURU',
            isWaliKelas: false,
            updatedAt: new Date(),
          },
        });

        // Create profile_staff for the guru
        await prisma.profile_staff.create({
          data: {
            id: crypto.randomUUID(),
            userId: user.id,
            namaLengkap: guru.nama,
            nip: `NIP${Date.now()}${Math.floor(Math.random() * 1000)}`,
            jabatan: 'Guru',
            statusKepegawaian: 'TETAP',
            updatedAt: new Date(),
          },
        });

        console.log(`✓ Created user and profile for ${guru.nama}`);
      } else {
        console.log(`- User already exists for ${guru.nama}`);
      }

      // Assign mata kuliah
      for (const namaMatKul of guru.mataKuliah) {
        const mataKuliah = await prisma.mata_kuliah.findFirst({
          where: {
            nama: namaMatKul,
            deletedAt: null,
          },
        });

        if (!mataKuliah) {
          console.log(`  ✗ Mata kuliah "${namaMatKul}" not found`);
          continue;
        }

        // Check if assignment already exists
        const existingAssignment = await prisma.pengajaran_mata_kuliah.findFirst({
          where: {
            guruId: user.id,
            mataKuliahId: mataKuliah.id,
            deletedAt: null,
          },
        });

        if (!existingAssignment) {
          await prisma.pengajaran_mata_kuliah.create({
            data: {
              id: crypto.randomUUID(),
              guruId: user.id,
              mataKuliahId: mataKuliah.id,
              semester: 'Ganjil',
              tahunAjaran: '2024/2025',
              status: true,
            },
          });
          console.log(`  ✓ Assigned to "${namaMatKul}"`);
        } else {
          console.log(`  - Already assigned to "${namaMatKul}"`);
        }
      }
    } catch (error) {
      console.error(`Error processing ${guru.nama}:`, error);
    }
  }

  console.log('\n✓ Seed completed!');
}

seedGuruMakul()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
