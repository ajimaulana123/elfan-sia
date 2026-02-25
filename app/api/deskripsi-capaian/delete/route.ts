import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { verifySession } from '@/lib/session';

const prisma = new PrismaClient();

export async function DELETE(request: NextRequest) {
  try {
    const session = await verifySession();

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (session.role !== 'KARYAWAN' && session.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Missing id parameter' }, { status: 400 });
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

    await prisma.deskripsiCapaian.delete({
      where: { id },
    });

    return NextResponse.json({ message: 'Deskripsi capaian berhasil dihapus' });
  } catch (error) {
    console.error('Error deleting deskripsi capaian:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
