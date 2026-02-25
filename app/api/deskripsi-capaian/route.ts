import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { verifySession } from '@/lib/session';

const prisma = new PrismaClient();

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
    
    if (session.role === 'KARYAWAN') {
      where.guruId = session.userId;
    } else if (session.role === 'MAHASISWA') {
      where.siswaId = session.userId;
    }

    if (mataKuliahId) where.mataKuliahId = mataKuliahId;
    if (siswaId) where.siswaId = siswaId;

    const deskripsiList = await prisma.deskripsiCapaian.findMany({
      where,
      include: {
        siswa: {
          include: {
            profile: true,
          },
        },
        guru: {
          include: {
            profile: true,
          },
        },
        mataKuliah: true,
      },
      orderBy: {
        updatedAt: 'desc',
      },
    });

    return NextResponse.json(deskripsiList);
  } catch (error) {
    console.error('Error fetching deskripsi capaian:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
