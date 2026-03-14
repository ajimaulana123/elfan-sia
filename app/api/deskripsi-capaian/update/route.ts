import { NextRequest, NextResponse } from 'next/server';
import { verifySession } from '@/lib/session';
import prisma from '@/lib/prisma';

export async function PUT(request: NextRequest) {
  try {
    const session = await verifySession();

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (session.role !== 'GURU' && session.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const { id, deskripsi, catatan } = body;

    if (!id || !deskripsi) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Verify ownership
    const existing = await prisma.deskripsi_capaian.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json({ error: 'Deskripsi capaian tidak ditemukan' }, { status: 404 });
    }

    if (existing.guruId !== session.userId && session.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const updated = await prisma.deskripsi_capaian.update({
      where: { id },
      data: { 
        deskripsi,
        catatan: catatan || null,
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
      id: updated.id,
      deskripsi: updated.deskripsi,
      catatan: updated.catatan,
      createdAt: updated.createdAt,
      updatedAt: updated.updatedAt,
      siswa: {
        id: updated.users_deskripsi_capaian_siswaIdTousers.id,
        email: updated.users_deskripsi_capaian_siswaIdTousers.email,
        role: updated.users_deskripsi_capaian_siswaIdTousers.role,
        profileMahasiswa: updated.users_deskripsi_capaian_siswaIdTousers.profile_mahasiswa,
        profile: updated.users_deskripsi_capaian_siswaIdTousers.profile_mahasiswa ? {
          namaLengkap: updated.users_deskripsi_capaian_siswaIdTousers.profile_mahasiswa.namaLengkap,
          nim: updated.users_deskripsi_capaian_siswaIdTousers.profile_mahasiswa.nim,
          nip: null,
        } : null,
      },
      guru: {
        id: updated.users_deskripsi_capaian_guruIdTousers.id,
        profileStaff: updated.users_deskripsi_capaian_guruIdTousers.profile_staff,
        profile: updated.users_deskripsi_capaian_guruIdTousers.profile_staff ? {
          namaLengkap: updated.users_deskripsi_capaian_guruIdTousers.profile_staff.namaLengkap,
        } : null,
      },
      mataKuliah: updated.mata_kuliah,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error updating deskripsi capaian:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
