import { NextRequest, NextResponse } from 'next/server';
import { validateParentAccess, logParentAccess } from '@/lib/parent-auth';
import prisma from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const nim = searchParams.get('nim');
    const accessToken = searchParams.get('token');
    const dwiWulanId = searchParams.get('dwiWulanId');

    if (!nim || !accessToken) {
      return NextResponse.json({ error: 'Missing credentials' }, { status: 400 });
    }

    const authResult = await validateParentAccess(nim, accessToken);
    if (!authResult.isValid) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get all dwi wulan list
    const dwiWulanList = await prisma.dwiWulan.findMany({
      select: {
        id: true,
        dwiWulanKe: true,
        nama: true,
        status: true,
        tanggalMulai: true,
        tanggalSelesai: true,
      },
      orderBy: {
        dwiWulanKe: 'desc',
      },
    });

    // Build where clause
    const whereClause: any = {
      siswaId: authResult.parentAccess!.siswaId,
      deletedAt: null,
    };

    // If dwiWulanId is provided, filter by it, otherwise use the latest (first in desc order)
    if (dwiWulanId) {
      whereClause.dwiWulanId = dwiWulanId;
    } else if (dwiWulanList.length > 0) {
      whereClause.dwiWulanId = dwiWulanList[0].id;
    }

    const attendance = await prisma.presensi.findMany({
      where: whereClause,
      select: {
        id: true, tanggal: true, status: true, keterangan: true,
        mataKuliah: { select: { id: true, nama: true, code: true } },
        guru: { select: { profileStaff: { select: { namaLengkap: true } } } },
      },
      orderBy: { tanggal: 'desc' },
    });

    // Group by mata kuliah
    const groupedByMataKuliah = attendance.reduce((acc, record) => {
      const mataKuliahId = record.mataKuliah.id;
      if (!acc[mataKuliahId]) {
        acc[mataKuliahId] = {
          mataKuliah: record.mataKuliah,
          records: [],
          stats: { total: 0, hadir: 0, sakit: 0, izin: 0, alfa: 0 }
        };
      }
      acc[mataKuliahId].records.push(record);
      acc[mataKuliahId].stats.total++;
      acc[mataKuliahId].stats[record.status.toLowerCase() as 'hadir' | 'sakit' | 'izin' | 'alfa']++;
      return acc;
    }, {} as Record<string, any>);

    const attendanceByMataKuliah = Object.values(groupedByMataKuliah);

    const stats = {
      total: attendance.length,
      hadir: attendance.filter(a => a.status === 'HADIR').length,
      sakit: attendance.filter(a => a.status === 'SAKIT').length,
      izin: attendance.filter(a => a.status === 'IZIN').length,
      alfa: attendance.filter(a => a.status === 'ALFA').length,
    };

    await logParentAccess(authResult.parentAccess!.id, 'view_attendance');
    return NextResponse.json({ 
      success: true, 
      data: { 
        attendance, 
        attendanceByMataKuliah,
        statistics: stats,
        dwiWulanList,
        selectedDwiWulanId: dwiWulanId || (dwiWulanList.length > 0 ? dwiWulanList[0].id : null),
      } 
    });
  } catch (error) {
    console.error('Get attendance error:', error);
    return NextResponse.json({ error: 'Failed to fetch attendance' }, { status: 500 });
  }
}
