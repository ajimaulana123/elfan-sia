import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { verifySession } from '@/lib/session';

const prisma = new PrismaClient();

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
    const existing = await prisma.deskripsiCapaian.findUnique({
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

    const deskripsiCapaian = await prisma.deskripsiCapaian.create({
      data: {
        siswaId,
        mataKuliahId,
        guruId: session.userId,
        deskripsi,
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

    return NextResponse.json(deskripsiCapaian, { status: 201 });
  } catch (error) {
    console.error('Error creating deskripsi capaian:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
