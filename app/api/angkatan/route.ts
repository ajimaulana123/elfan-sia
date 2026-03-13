import { NextRequest, NextResponse } from 'next/server';
import { verifySession } from '@/lib/session';
import prisma from '@/lib/prisma';
import { randomUUID } from 'crypto';

// GET - List all angkatan
export async function GET(request: NextRequest) {
  try {
    const session = await verifySession();
    if (!session || (session.role !== 'ADMIN' && session.role !== 'KARYAWAN')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const angkatanList = await prisma.angkatan.findMany({
      where: { deletedAt: null },
      include: {
        _count: {
          select: {
            profile_mahasiswa: true,
          },
        },
      },
      orderBy: [
        { tahun: 'desc' },
        { angkatanKe: 'desc' },
      ],
    });

    // Get dwi_wulan count for each angkatan
    const angkatanWithDwiWulan = await Promise.all(
      angkatanList.map(async (angkatan) => {
        const dwiWulanCount = await prisma.dwi_wulan.count({
          where: {
            semester_angkatan: {
              angkatanId: angkatan.id,
            },
            deletedAt: null,
          },
        });
        return {
          ...angkatan,
          _dwiWulanCount: dwiWulanCount,
        };
      })
    );

    return NextResponse.json({ success: true, data: angkatanWithDwiWulan });
  } catch (error) {
    console.error('Get angkatan error:', error);
    return NextResponse.json({ error: 'Failed to fetch angkatan' }, { status: 500 });
  }
}

// POST - Create new angkatan
export async function POST(request: NextRequest) {
  try {
    const session = await verifySession();
    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { tahun, angkatanKe, nama, tanggalMulai, tanggalSelesai, status, keterangan } = body;

    // Validate required fields
    if (!tahun || !angkatanKe || !tanggalMulai) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Generate kode
    const kode = `ANG-${tahun}-${angkatanKe}`;

    // Check if kode already exists
    const existing = await prisma.angkatan.findFirst({
      where: { kode, deletedAt: null },
    });

    if (existing) {
      return NextResponse.json({ error: 'Angkatan with this code already exists' }, { status: 400 });
    }

    const angkatan = await prisma.angkatan.create({
      data: {
        id: randomUUID(),
        tahun: parseInt(tahun),
        angkatanKe: parseInt(angkatanKe),
        kode,
        nama: nama || `Angkatan ${tahun} Batch ${angkatanKe}`,
        tanggalMulai: new Date(tanggalMulai),
        tanggalSelesai: tanggalSelesai ? new Date(tanggalSelesai) : null,
        status: status || 'AKTIF',
        keterangan,
        updatedAt: new Date(),
      },
    });

    return NextResponse.json({ success: true, data: angkatan }, { status: 201 });
  } catch (error) {
    console.error('Create angkatan error:', error);
    return NextResponse.json({ error: 'Failed to create angkatan' }, { status: 500 });
  }
}
