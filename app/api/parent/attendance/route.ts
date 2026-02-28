import { NextRequest, NextResponse } from 'next/server';
import { validateParentAccess, logParentAccess } from '@/lib/parent-auth';
import prisma from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const nim = searchParams.get('nim');
    const accessToken = searchParams.get('token');

    if (!nim || !accessToken) {
      return NextResponse.json({ error: 'Missing credentials' }, { status: 400 });
    }

    const authResult = await validateParentAccess(nim, accessToken);
    if (!authResult.isValid) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const attendance = await prisma.presensi.findMany({
      where: { siswaId: authResult.parentAccess!.siswaId, deletedAt: null },
      select: {
        id: true, tanggal: true, status: true, keterangan: true,
        mataKuliah: { select: { nama: true, code: true } },
        guru: { select: { profileStaff: { select: { namaLengkap: true } } } },
      },
      orderBy: { tanggal: 'desc' },
    });

    const stats = {
      total: attendance.length,
      hadir: attendance.filter(a => a.status === 'HADIR').length,
      sakit: attendance.filter(a => a.status === 'SAKIT').length,
      izin: attendance.filter(a => a.status === 'IZIN').length,
      alfa: attendance.filter(a => a.status === 'ALFA').length,
    };

    await logParentAccess(authResult.parentAccess!.id, 'view_attendance');
    return NextResponse.json({ success: true, data: { attendance, statistics: stats } });
  } catch (error) {
    console.error('Get attendance error:', error);
    return NextResponse.json({ error: 'Failed to fetch attendance' }, { status: 500 });
  }
}
