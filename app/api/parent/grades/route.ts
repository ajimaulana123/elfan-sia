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
      return NextResponse.json(
        { error: 'Missing credentials' },
        { status: 400 }
      );
    }

    const authResult = await validateParentAccess(nim, accessToken);

    if (!authResult.isValid) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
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
                  orderBy: {
                    semesterKe: 'desc',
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

    // If no dwi wulan data, get all dwi wulan from database
    let allDwiWulanList = dwiWulanList;
    if (allDwiWulanList.length === 0) {
      const allDwiWulan = await prisma.dwi_wulan.findMany({
        select: {
          id: true,
          dwiWulanKe: true,
          nama: true,
          status: true,
          tanggalMulai: true,
          tanggalSelesai: true,
          semester_angkatan: {
            select: {
              nama: true,
              angkatan: {
                select: {
                  nama: true,
                },
              },
            },
          },
        },
        orderBy: [
          { semester_angkatan: { angkatan: { tahun: 'desc' } } },
          { dwiWulanKe: 'desc' },
        ],
      });
      
      allDwiWulanList = allDwiWulan.map(dw => ({
        id: dw.id,
        dwiWulanKe: dw.dwiWulanKe,
        nama: `${dw.semester_angkatan.angkatan.nama} - ${dw.nama}`,
        status: dw.status,
        tanggalMulai: dw.tanggalMulai,
        tanggalSelesai: dw.tanggalSelesai,
      }));
    }

    // Build where clause
    const whereClause: any = {
      siswaId: authResult.parentAccess!.siswaId,
      deletedAt: null,
    };

    // Check if student has any grades with dwiWulanId
    const hasGradesWithDwiWulan = await prisma.nilai.findFirst({
      where: {
        siswaId: authResult.parentAccess!.siswaId,
        dwiWulanId: { not: null },
        deletedAt: null,
      },
      select: { id: true },
    });

    // Only filter by dwiWulanId if:
    // 1. There are dwi wulan options available
    // 2. Student has grades with dwiWulanId
    if (hasGradesWithDwiWulan && allDwiWulanList.length > 0) {
      if (dwiWulanId) {
        whereClause.dwiWulanId = dwiWulanId;
      } else {
        // Use the latest dwi wulan
        whereClause.dwiWulanId = allDwiWulanList[0].id;
      }
    }
    // Otherwise, show all grades without filtering by dwiWulanId

    const grades = await prisma.nilai.findMany({
      where: whereClause,
      select: {
        id: true,
        jenisAsesmen: true,
        nilai: true,
        keterangan: true,
        createdAt: true,
        dwiWulanId: true,
        mata_kuliah: {
          select: {
            id: true,
            nama: true,
            sks: true,
            mata_kuliah_prodi: {
              select: {
                code: true,
              },
              take: 1,
            },
          },
        },
        users_nilai_guruIdTousers: {
          select: {
            profile_staff: {
              select: {
                namaLengkap: true,
                gelarDepan: true,
                gelarBelakang: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    // Transform data to match expected format
    const transformedGrades = grades.map(grade => ({
      ...grade,
      mataKuliah: {
        ...grade.mata_kuliah,
        code: grade.mata_kuliah.mata_kuliah_prodi[0]?.code || '-',
      },
      guru: grade.users_nilai_guruIdTousers,
    }));

    await logParentAccess(authResult.parentAccess!.id, 'view_grades');

    return NextResponse.json({
      success: true,
      data: {
        grades: transformedGrades,
        dwiWulanList: allDwiWulanList,
        selectedDwiWulanId: dwiWulanId || (allDwiWulanList.length > 0 ? allDwiWulanList[0].id : null),
        angkatan: student?.profile_mahasiswa?.angkatan ? {
          id: student.profile_mahasiswa.angkatan.id,
          nama: student.profile_mahasiswa.angkatan.nama,
          tahun: student.profile_mahasiswa.angkatan.tahun,
        } : null,
      },
    });
  } catch (error) {
    console.error('Get grades error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch grades' },
      { status: 500 }
    );
  }
}
