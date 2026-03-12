import { NextRequest, NextResponse } from 'next/server';
import { verifySession } from '@/lib/session';
import prisma from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const session = await verifySession();

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const mataKuliahId = searchParams.get('mataKuliahId');
    const siswaId = searchParams.get('siswaId');

    const where: any = {};
    
    if (session.role === 'GURU') {
      where.guruId = session.userId;
    } else if (session.role === 'MAHASISWA') {
      where.siswaId = session.userId;
    }

    if (mataKuliahId) where.mataKuliahId = mataKuliahId;
    if (siswaId) where.siswaId = siswaId;

    const deskripsiList = await prisma.deskripsiCapaian.findMany({
      where,
      select: {
        id: true,
        deskripsi: true,
        catatan: true,
        createdAt: true,
        updatedAt: true,
        siswa: {
          select: {
            id: true,
            email: true,
            role: true,
            profile_mahasiswa: {
              select: {
                namaLengkap: true,
                nim: true,
              },
            },
          },
        },
        guru: {
          select: {
            id: true,
            profile_staff: {
              select: {
                namaLengkap: true,
              },
            },
          },
        },
        mataKuliah: {
          select: {
            id: true,
            nama: true,
            code: true,
          },
        },
      },
      orderBy: {
        updatedAt: 'desc',
      },
    });

    // Map profileMahasiswa to profile for backward compatibility
    const deskripsiWithProfile = deskripsiList.map(d => ({
      ...d,
      siswa: {
        ...d.siswa,
        profile: d.siswa.profileMahasiswa ? {
          namaLengkap: d.siswa.profileMahasiswa.namaLengkap,
          nim: d.siswa.profileMahasiswa.nim,
          nip: null,
        } : null,
      },
      guru: {
        ...d.guru,
        profile: d.guru.profileStaff ? {
          namaLengkap: d.guru.profileStaff.namaLengkap,
        } : null,
      },
    }))

    return NextResponse.json(deskripsiWithProfile);
  } catch (error) {
    console.error('Error fetching deskripsi capaian:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
