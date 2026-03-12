import { NextRequest, NextResponse } from 'next/server';
import { validateParentAccess, logParentAccess } from '@/lib/parent-auth';
import prisma from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const nim = searchParams.get('nim');
    const accessToken = searchParams.get('token');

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

    // Get ALL grades from ALL dwi wulan (no filter)
    const grades = await prisma.nilai.findMany({
      where: {
        siswaId: authResult.parentAccess!.siswaId,
        deletedAt: null,
      },
      select: {
        id: true,
        jenisAsesmen: true,
        nilai: true,
        keterangan: true,
        createdAt: true,
        dwiWulanId: true,
        dwi_wulan: {
          select: {
            dwiWulanKe: true,
            nama: true,
          },
        },
        mata_kuliah: {
          select: {
            nama: true,
            code: true,
            sks: true,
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
      orderBy: [
        { mata_kuliah: { nama: 'asc' } },
        { createdAt: 'desc' },
      ],
    });

    // Transform data to match expected format
    const transformedGrades = grades.map(grade => ({
      ...grade,
      mataKuliah: grade.mata_kuliah,
      guru: grade.users_nilai_guruIdTousers,
      dwiWulan: grade.dwi_wulan,
    }));

    await logParentAccess(authResult.parentAccess!.id, 'view_transcript');

    return NextResponse.json({
      success: true,
      data: transformedGrades,
    });
  } catch (error) {
    console.error('Get transcript error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch transcript' },
      { status: 500 }
    );
  }
}
