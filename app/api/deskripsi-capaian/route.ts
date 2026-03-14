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

    const deskripsiList = await prisma.deskripsi_capaian.findMany({
      where,
      select: {
        id: true,
        deskripsi: true,
        catatan: true,
        createdAt: true,
        updatedAt: true,
        users_deskripsi_capaian_siswaIdTousers: {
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
        users_deskripsi_capaian_guruIdTousers: {
          select: {
            id: true,
            profile_staff: {
              select: {
                namaLengkap: true,
              },
            },
          },
        },
        mata_kuliah: {
          select: {
            id: true,
            nama: true,
          },
        },
      },
      orderBy: {
        updatedAt: 'desc',
      },
    });

    // Map to expected structure with both profileMahasiswa and profile for backward compatibility
    const deskripsiWithProfile = deskripsiList.map(d => ({
      id: d.id,
      deskripsi: d.deskripsi,
      catatan: d.catatan,
      createdAt: d.createdAt,
      updatedAt: d.updatedAt,
      siswa: {
        id: d.users_deskripsi_capaian_siswaIdTousers.id,
        email: d.users_deskripsi_capaian_siswaIdTousers.email,
        role: d.users_deskripsi_capaian_siswaIdTousers.role,
        profileMahasiswa: d.users_deskripsi_capaian_siswaIdTousers.profile_mahasiswa,
        profile: d.users_deskripsi_capaian_siswaIdTousers.profile_mahasiswa ? {
          namaLengkap: d.users_deskripsi_capaian_siswaIdTousers.profile_mahasiswa.namaLengkap,
          nim: d.users_deskripsi_capaian_siswaIdTousers.profile_mahasiswa.nim,
          nip: null,
        } : null,
      },
      mataKuliah: d.mata_kuliah,
      guru: {
        id: d.users_deskripsi_capaian_guruIdTousers.id,
        profileStaff: d.users_deskripsi_capaian_guruIdTousers.profile_staff,
        profile: d.users_deskripsi_capaian_guruIdTousers.profile_staff ? {
          namaLengkap: d.users_deskripsi_capaian_guruIdTousers.profile_staff.namaLengkap,
        } : null,
      },
    }))

    return NextResponse.json(deskripsiWithProfile);
  } catch (error) {
    console.error('Error fetching deskripsi capaian:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
