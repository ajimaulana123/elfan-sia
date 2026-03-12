import { NextRequest, NextResponse } from 'next/server';
import { verifySession } from '@/lib/session';
import prisma from '@/lib/prisma';

// GET - Get single angkatan
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const session = await verifySession();
    if (!session || (session.role !== 'ADMIN' && session.role !== 'KARYAWAN')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const angkatan = await prisma.angkatan.findFirst({
      where: { id, deletedAt: null },
      include: {
        semester_angkatan: {
          include: {
            dwi_wulan: {
              orderBy: { dwiWulanKe: 'asc' },
            },
          },
        },
        profile_mahasiswa: {
          include: {
            users: {
              select: {
                id: true,
                email: true,
              },
            },
          },
        },
      },
    });

    if (!angkatan) {
      return NextResponse.json({ error: 'Angkatan not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: angkatan });
  } catch (error) {
    console.error('Get angkatan error:', error);
    return NextResponse.json({ error: 'Failed to fetch angkatan' }, { status: 500 });
  }
}

// PUT - Update angkatan
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const session = await verifySession();
    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { nama, tanggalMulai, tanggalSelesai, status, keterangan } = body;

    const angkatan = await prisma.angkatan.update({
      where: { id },
      data: {
        nama,
        tanggalMulai: tanggalMulai ? new Date(tanggalMulai) : undefined,
        tanggalSelesai: tanggalSelesai ? new Date(tanggalSelesai) : null,
        status,
        keterangan,
        updatedAt: new Date(),
      },
    });

    return NextResponse.json({ success: true, data: angkatan });
  } catch (error) {
    console.error('Update angkatan error:', error);
    return NextResponse.json({ error: 'Failed to update angkatan' }, { status: 500 });
  }
}

// DELETE - Soft delete angkatan
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const session = await verifySession();
    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const angkatan = await prisma.angkatan.update({
      where: { id },
      data: {
        deletedAt: new Date(),
        updatedAt: new Date(),
      },
    });

    return NextResponse.json({ success: true, data: angkatan });
  } catch (error) {
    console.error('Delete angkatan error:', error);
    return NextResponse.json({ error: 'Failed to delete angkatan' }, { status: 500 });
  }
}
