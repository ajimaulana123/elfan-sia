import { NextRequest, NextResponse } from 'next/server';
import { generateParentToken } from '@/lib/parent-auth';
import prisma from '@/lib/prisma';

// Create parent access
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { nim, namaOrangTua, hubungan, telepon, email, expiresAt, useDOB } = body;

    if (!nim || !namaOrangTua || !hubungan) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Find student by NIM
    const siswa = await prisma.user.findFirst({
      where: {
        role: 'MAHASISWA',
        profileMahasiswa: {
          nim: nim,
        },
      },
      select: {
        id: true,
        profileMahasiswa: {
          select: {
            namaLengkap: true,
            nim: true,
            tanggalLahir: true,
          },
        },
      },
    });

    if (!siswa) {
      return NextResponse.json(
        { error: 'Student not found' },
        { status: 404 }
      );
    }

    // Generate token based on preference
    let accessToken: string;
    
    if (useDOB && siswa.profileMahasiswa?.tanggalLahir) {
      // Use date of birth as token
      const { generateTokenFromDOB } = await import('@/lib/parent-auth');
      accessToken = generateTokenFromDOB(siswa.profileMahasiswa.tanggalLahir);
    } else {
      // Use secure random token
      accessToken = generateParentToken();
    }

    // Create parent access
    const parentAccess = await prisma.parentAccess.create({
      data: {
        siswaId: siswa.id,
        namaOrangTua,
        hubungan,
        telepon,
        email,
        accessToken,
        expiresAt: expiresAt ? new Date(expiresAt) : null,
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        id: parentAccess.id,
        nim: siswa.profileMahasiswa?.nim,
        namaLengkap: siswa.profileMahasiswa?.namaLengkap,
        namaOrangTua: parentAccess.namaOrangTua,
        hubungan: parentAccess.hubungan,
        accessToken: parentAccess.accessToken,
        createdAt: parentAccess.createdAt,
      },
      message: 'Parent access created successfully',
    });
  } catch (error) {
    console.error('Create parent access error:', error);
    return NextResponse.json(
      { error: 'Failed to create parent access' },
      { status: 500 }
    );
  }
}

// Get all parent access
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const nim = searchParams.get('nim');

    const where: any = {};
    
    if (nim) {
      const siswa = await prisma.user.findFirst({
        where: {
          role: 'MAHASISWA',
          profileMahasiswa: { nim },
        },
        select: { id: true },
      });
      
      if (siswa) {
        where.siswaId = siswa.id;
      }
    }

    const parentAccesses = await prisma.parentAccess.findMany({
      where,
      select: {
        id: true,
        namaOrangTua: true,
        hubungan: true,
        telepon: true,
        email: true,
        accessToken: true,
        isActive: true,
        lastAccessAt: true,
        createdAt: true,
        expiresAt: true,
        siswa: {
          select: {
            profileMahasiswa: {
              select: {
                nim: true,
                namaLengkap: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json({
      success: true,
      data: parentAccesses,
    });
  } catch (error) {
    console.error('Get parent access error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch parent access' },
      { status: 500 }
    );
  }
}
