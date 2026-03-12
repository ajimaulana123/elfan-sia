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

    return NextResponse.json(updated);
  } catch (error) {
    console.error('Error updating deskripsi capaian:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
