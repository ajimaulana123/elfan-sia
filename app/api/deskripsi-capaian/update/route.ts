import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { verifySession } from '@/lib/session';

const prisma = new PrismaClient();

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
    const existing = await prisma.deskripsiCapaian.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json({ error: 'Deskripsi capaian tidak ditemukan' }, { status: 404 });
    }

    if (existing.guruId !== session.userId && session.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const updated = await prisma.deskripsiCapaian.update({
      where: { id },
      data: { 
        deskripsi,
        catatan: catatan || null,
      },
      include: {
        siswa: {
          include: {
            profile_mahasiswa: true,
          },
        },
        guru: {
          include: {
            profile_staff: true,
          },
        },
        mataKuliah: true,
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error('Error updating deskripsi capaian:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
