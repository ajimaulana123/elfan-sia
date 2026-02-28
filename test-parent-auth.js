// Test script untuk parent authentication
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error'],
});

async function testAuth() {
  try {
    console.log('Testing parent authentication...\n');
    
    const nim = '25.15.00225';
    const accessToken = '15082005';
    
    console.log('1. Finding student by NIM:', nim);
    const siswa = await prisma.user.findFirst({
      where: {
        role: 'MAHASISWA',
        profileMahasiswa: {
          nim: nim,
        },
      },
      select: {
        id: true,
      },
    });
    
    console.log('Student found:', siswa);
    
    if (!siswa) {
      console.log('ERROR: Student not found!');
      return;
    }
    
    console.log('\n2. Finding parent access with token:', accessToken);
    const parentAccess = await prisma.parentAccess.findFirst({
      where: {
        siswaId: siswa.id,
        accessToken: accessToken,
        isActive: true,
        OR: [
          { expiresAt: null },
          { expiresAt: { gt: new Date() } },
        ],
      },
      select: {
        id: true,
        siswaId: true,
        namaOrangTua: true,
        hubungan: true,
        accessToken: true,
      },
    });
    
    console.log('Parent access found:', parentAccess);
    
    if (!parentAccess) {
      console.log('ERROR: Parent access not found!');
      
      // Try without token filter to see what's there
      console.log('\n3. Checking all parent access for this student:');
      const allAccess = await prisma.parentAccess.findMany({
        where: {
          siswaId: siswa.id,
        },
        select: {
          id: true,
          namaOrangTua: true,
          accessToken: true,
          isActive: true,
        },
      });
      console.log('All parent access:', allAccess);
    } else {
      console.log('\nSUCCESS! Authentication would work.');
    }
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

testAuth();
