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

    // Get student's angkatan first
    const student = await prisma.users.findUnique({
      where: { id: authResult.parentAccess!.siswaId },
      select: {
        profile_mahasiswa: {
          select: {
            angkatanId: true,
            angkatan: {
              select: {
                id: true,
                nama: true,
                tahun: true,
                semester_angkatan: {
                  select: {
                    id: true,
                    nama: true,
                    dwi_wulan: {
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
                    },
                  },
                },
              },
            },
          },
        },
      },
    });

    // Get dwi wulan list only from student's angkatan
    const dwiWulanList = student?.profile_mahasiswa?.angkatan?.semester_angkatan
      .flatMap(semester => semester.dwi_wulan) || [];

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
        mata_kuliah: { select: { id: true, nama: true, code: true } },
        users_presensi_guruIdTousers: { select: { profile_staff: { select: { namaLengkap: true } } } },
      },
      orderBy: { tanggal: 'desc' },
    });

    // Transform data to match expected format
    const transformedAttendance = attendance.map(record => ({
      ...record,
      mataKuliah: record.mata_kuliah,
      guru: record.users_presensi_guruIdTousers,
    }));

    // Group by mata kuliah
    const groupedByMataKuliah = transformedAttendance.reduce((acc, record) => {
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
      total: transformedAttendance.length,
      hadir: transformedAttendance.filter(a => a.status === 'HADIR').length,
      sakit: transformedAttendance.filter(a => a.status === 'SAKIT').length,
      izin: transformedAttendance.filter(a => a.status === 'IZIN').length,
      alfa: transformedAttendance.filter(a => a.status === 'ALFA').length,
    };

    await logParentAccess(authResult.parentAccess!.id, 'view_attendance');
    return NextResponse.json({ 
      success: true, 
      data: { 
        attendance: transformedAttendance, 
        attendanceByMataKuliah,
        statistics: stats,
        dwiWulanList,
        selectedDwiWulanId: dwiWulanId || (dwiWulanList.length > 0 ? dwiWulanList[0].id : null),
        angkatan: student?.profile_mahasiswa?.angkatan ? {
          id: student.profile_mahasiswa.angkatan.id,
          nama: student.profile_mahasiswa.angkatan.nama,
          tahun: student.profile_mahasiswa.angkatan.tahun,
        } : null,
      } 
    });
  } catch (error) {
    console.error('Get attendance error:', error);
    return NextResponse.json({ error: 'Failed to fetch attendance' }, { status: 500 });
  }
}
