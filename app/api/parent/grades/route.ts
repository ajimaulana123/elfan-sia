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
      data: grades,
    });
  } catch (error) {
    console.error('Get grades error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch grades' },
      { status: 500 }
    );
  }
}
