import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import { verifySession } from '@/lib/session';
import prisma from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const session = await verifySession();

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (session.role !== 'GURU' && session.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const { siswaId, mataKuliahId, deskripsi } = body;

    if (!siswaId || !mataKuliahId || !deskripsi) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Check if deskripsi already exists
    const existing = await prisma.deskripsi_capaian.findUnique({
      where: {
        siswaId_mataKuliahId_guruId: {
          siswaId,
          mataKuliahId,
          guruId: session.userId,
        },
      },
    });

    if (existing) {
      return NextResponse.json({ error: 'Deskripsi capaian sudah ada untuk siswa dan mata kuliah ini' }, { status: 400 });
    }

    const deskripsiCapaian = await prisma.deskripsi_capaian.create({
      data: {
        id: randomUUID(),
        siswaId,
        mataKuliahId,
        guruId: session.userId,
        deskripsi,
        updatedAt: new Date(),
      },
      include: {
        users_deskripsi_capaian_siswaIdTousers: {
          include: {
            profile_mahasiswa: true,
          },
        },
        users_deskripsi_capaian_guruIdTousers: {
          include: {
            profile_staff: true,
          },
        },
        mata_kuliah: true,
      },
    });

    // Map to expected structure
    const response = {
      id: deskripsiCapaian.id,
      deskripsi: deskripsiCapaian.deskripsi,
      catatan: deskripsiCapaian.catatan,
      createdAt: deskripsiCapaian.createdAt,
      updatedAt: deskripsiCapaian.updatedAt,
      siswa: {
        id: deskripsiCapaian.users_deskripsi_capaian_siswaIdTousers.id,
        email: deskripsiCapaian.users_deskripsi_capaian_siswaIdTousers.email,
        role: deskripsiCapaian.users_deskripsi_capaian_siswaIdTousers.role,
        profileMahasiswa: deskripsiCapaian.users_deskripsi_capaian_siswaIdTousers.profile_mahasiswa,
        profile: deskripsiCapaian.users_deskripsi_capaian_siswaIdTousers.profile_mahasiswa ? {
          namaLengkap: deskripsiCapaian.users_deskripsi_capaian_siswaIdTousers.profile_mahasiswa.namaLengkap,
          nim: deskripsiCapaian.users_deskripsi_capaian_siswaIdTousers.profile_mahasiswa.nim,
          nip: null,
        } : null,
      },
      guru: {
        id: deskripsiCapaian.users_deskripsi_capaian_guruIdTousers.id,
        profileStaff: deskripsiCapaian.users_deskripsi_capaian_guruIdTousers.profile_staff,
        profile: deskripsiCapaian.users_deskripsi_capaian_guruIdTousers.profile_staff ? {
          namaLengkap: deskripsiCapaian.users_deskripsi_capaian_guruIdTousers.profile_staff.namaLengkap,
        } : null,
      },
      mataKuliah: deskripsiCapaian.mata_kuliah,
    };

    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    console.error('Error creating deskripsi capaian:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
