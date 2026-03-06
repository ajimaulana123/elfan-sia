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

    const grades = await prisma.nilai.findMany({
      where: whereClause,
      select: {
        id: true,
        jenisAsesmen: true,
        nilai: true,
        keterangan: true,
        createdAt: true,
        dwiWulanId: true,
        mataKuliah: {
          select: {
            nama: true,
            code: true,
            sks: true,
          },
        },
        guru: {
          select: {
            profileStaff: {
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

    await logParentAccess(authResult.parentAccess!.id, 'view_grades');

    return NextResponse.json({
      success: true,
      data: {
        grades,
        dwiWulanList,
        selectedDwiWulanId: dwiWulanId || (dwiWulanList.length > 0 ? dwiWulanList[0].id : null),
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
