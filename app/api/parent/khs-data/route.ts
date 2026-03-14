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

    // Get student profile
    const student = await prisma.users.findUnique({
      where: { id: authResult.parentAccess!.siswaId },
      select: {
        profile_mahasiswa: {
          select: {
            nim: true,
            namaLengkap: true,
            tempatLahir: true,
            tanggalLahir: true,
          },
        },
      },
    });

    if (!student?.profile_mahasiswa) {
      return NextResponse.json(
        { error: 'Student profile not found' },
        { status: 404 }
      );
    }

    // Get grades for specific Dwi Wulan or all
    const gradesWhere: any = {
      siswaId: authResult.parentAccess!.siswaId,
      deletedAt: null,
    };

    if (dwiWulanId) {
      gradesWhere.dwiWulanId = dwiWulanId;
    }

    const grades = await prisma.nilai.findMany({
      where: gradesWhere,
      select: {
        nilai: true,
        jenisAsesmen: true,
        mata_kuliah: {
          select: {
            nama: true,
            sks: true,
          },
        },
        dwi_wulan: {
          select: {
            id: true,
            dwiWulanKe: true,
            nama: true,
          },
        },
      },
      orderBy: [
        { mata_kuliah: { nama: 'asc' } },
        { createdAt: 'desc' },
      ],
    });

    // Get catatan guru (teacher notes)
    const catatanGuru = await prisma.catatan_wali_kelas.findMany({
      where: {
        siswaId: authResult.parentAccess!.siswaId,
        deletedAt: null,
      },
      select: {
        isi: true,
        users_catatan_wali_kelas_guruWaliIdTousers: {
          select: {
            profile_staff: {
              select: {
                namaLengkap: true,
              },
            },
          },
        },
      },
      take: 1,
      orderBy: { createdAt: 'desc' },
    });

    // Get presensi (attendance) data
    const presensi = await prisma.presensi.findMany({
      where: {
        siswaId: authResult.parentAccess!.siswaId,
        deletedAt: null,
      },
      select: {
        status: true,
        tanggal: true,
      },
      orderBy: { tanggal: 'asc' },
    });

    // Get penilaian dosen wali (homeroom teacher assessment)
    const penilaianDosenWali = await prisma.penilaian_dosen_wali.findMany({
      where: {
        siswa_id: authResult.parentAccess!.siswaId,
        deleted_at: null,
      },
      select: {
        adab_kepada_allah: true,
        deskripsi_adab_allah: true,
        adab_kepada_ilmu: true,
        deskripsi_adab_ilmu: true,
        adab_kepada_lingkungan: true,
        deskripsi_adab_lingkungan: true,
      },
      orderBy: { created_at: 'asc' },
    });

    await logParentAccess(authResult.parentAccess!.id, 'view_khs_data');

    return NextResponse.json({
      success: true,
      data: {
        student: student.profile_mahasiswa,
        grades,
        catatanGuru: catatanGuru[0]?.isi || '',
        presensi,
        penilaianDosenWali: penilaianDosenWali.map((item) => ({
          aspek: item.adab_kepada_allah ? 'Adab Kepada Allah' : 
                 item.adab_kepada_ilmu ? 'Adab Kepada Ilmu' : 
                 'Adab Kepada Lingkungan',
          nilai: item.adab_kepada_allah || item.adab_kepada_ilmu || item.adab_kepada_lingkungan || 'A',
          deskripsi: item.deskripsi_adab_allah || item.deskripsi_adab_ilmu || item.deskripsi_adab_lingkungan || '',
        })),
      },
    });
  } catch (error) {
    console.error('Get KHS data error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch KHS data' },
      { status: 500 }
    );
  }
}
