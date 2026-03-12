import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting guru seeding...');

  // Hash password default
  const hashedPassword = await bcrypt.hash('123456', 10);

  // Data guru dengan mata kuliah yang mereka ampu
  const guruData = [
    {
      nama: 'Junaedy Alfan',
      email: 'junaedy.alfan@example.com',
      mataKuliah: ['Adab Filosofis']
    },
    {
      nama: 'Rizal Al Maududy',
      email: 'rizal.almaududy@example.com',
      mataKuliah: ['Adab Praktis']
    },
    {
      nama: 'Qoid Asykari',
      email: 'qoid.asykari@example.com',
      mataKuliah: ['Fadhilah Amal', 'Literasi & Komunikasi']
    },
    {
      nama: 'Atie Aflahah',
      email: 'atie.aflahah@example.com',
      mataKuliah: ['Parenting']
    },
    {
      nama: 'Evi Fitriana Hanifah',
      email: 'evi.fitriana@example.com',
      mataKuliah: ['Tsaqofah Islamiyah']
    },
    {
      nama: 'Akbar Ramadhan',
      email: 'akbar.ramadhan@example.com',
      mataKuliah: ['Desain Kreatif Digital 1']
    },
    {
      nama: 'Herlambang Gilang',
      email: 'herlambang.gilang@example.com',
      mataKuliah: ['Desain Visual Kreatif AI']
    },
    {
      nama: 'Haliza Asyifa Maulida',
      email: 'haliza.asyifa@example.com',
      mataKuliah: ['UI/UX']
    },
    {
      nama: 'Atina Sayidatul Ummah',
      email: 'atina.sayidatul@example.com',
      mataKuliah: ['Microsoft Office (Word, Excel & Power Point)']
    }
  ];

  for (const guru of guruData) {
    console.log(`\nProcessing ${guru.nama}...`);

    // Create user
    const user = await prisma.users.create({
      data: {
        id: crypto.randomUUID(),
        email: guru.email,
        password: hashedPassword,
        role: 'GURU',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    });

    console.log(`✓ User created: ${user.email}`);

    // Create profile_staff
    await prisma.profile_staff.create({
      data: {
        id: crypto.randomUUID(),
        userId: user.id,
        namaLengkap: guru.nama,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    });

    console.log(`✓ Profile created for ${guru.nama}`);

    // Link to mata kuliah
    for (const namaMataKuliah of guru.mataKuliah) {
      const mataKuliah = await prisma.mata_kuliah.findFirst({
        where: { nama: namaMataKuliah }
      });

      if (mataKuliah) {
        await prisma.pengajaran_mata_kuliah.create({
          data: {
            id: crypto.randomUUID(),
            guruId: user.id,
            mataKuliahId: mataKuliah.id,
            status: true,
            createdAt: new Date(),
            updatedAt: new Date()
          }
        });
        console.log(`✓ Linked to mata kuliah: ${namaMataKuliah}`);
      } else {
        console.log(`✗ Mata kuliah not found: ${namaMataKuliah}`);
      }
    }
  }

  console.log('\n✅ Guru seeding completed!');
}

main()
  .catch((e) => {
    console.error('Error seeding guru:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
