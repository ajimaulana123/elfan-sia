import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const nim = searchParams.get('nim')
    const token = searchParams.get('token')
    const dwiWulanId = searchParams.get('dwiWulanId')

    if (!nim || !token) {
      return NextResponse.json(
        { success: false, message: 'NIM dan token harus diisi' },
        { status: 400 }
      )
    }

    // Verify token
    const student = await prisma.users.findFirst({
      where: {
        profile_mahasiswa: {
          nim: nim,
        },
      },
      select: {
        id: true,
        guruWaliId: true,
      },
    })

    if (!student) {
      return NextResponse.json(
        { success: false, message: 'Siswa tidak ditemukan' },
        { status: 404 }
      )
    }

    // Get penilaian dosen wali
    let whereClause: any = {
      siswa_id: student.id,
    }

    // If dwiWulanId is provided, fetch the dwi_wulan and semester_angkatan to get semester name
    if (dwiWulanId) {
      const dwiWulan = await prisma.dwi_wulan.findUnique({
        where: { id: dwiWulanId },
        select: {
          semester_angkatan: {
            select: {
              nama: true,
              angkatan: {
                select: {
                  tahun: true,
                },
              },
            },
          },
        },
      })

      if (dwiWulan && dwiWulan.semester_angkatan) {
        // Convert tahun to string since penilaian_dosen_wali.tahun_ajaran is VarChar
        whereClause.tahun_ajaran = String(dwiWulan.semester_angkatan.angkatan.tahun)
        whereClause.semester = dwiWulan.semester_angkatan.nama
      }
    }

    const penilaian = await prisma.penilaian_dosen_wali.findFirst({
      where: whereClause,
      select: {
        id: true,
        kemandirian: true,
        tanggung_jawab: true,
        komunikasi: true,
        berpikir_kritis: true,
        keberanian: true,
        kedisiplinan: true,
        adaptasi: true,
        pemecahan_masalah: true,
        inisiatif: true,
        kolaborasi: true,
        keaktifan: true,
        adab_kepada_allah: true,
        deskripsi_adab_allah: true,
        adab_kepada_ilmu: true,
        deskripsi_adab_ilmu: true,
        adab_kepada_lingkungan: true,
        deskripsi_adab_lingkungan: true,
        catatan_dosen: true,
        catatan_musyrif: true,
        tahun_ajaran: true,
        semester: true,
      },
    })

    if (!penilaian) {
      return NextResponse.json({
        success: true,
        data: null,
        message: 'Belum ada penilaian dosen wali',
      })
    }

    // Parse keaktifan JSON
    let keaktifanData = null
    if (penilaian.keaktifan) {
      try {
        keaktifanData = JSON.parse(penilaian.keaktifan as string)
      } catch (e) {
        keaktifanData = penilaian.keaktifan
      }
    }

    return NextResponse.json({
      success: true,
      data: {
        aspek_kepribadian: {
          kemandirian: penilaian.kemandirian,
          tanggung_jawab: penilaian.tanggung_jawab,
          komunikasi: penilaian.komunikasi,
          berpikir_kritis: penilaian.berpikir_kritis,
          keberanian: penilaian.keberanian,
          kedisiplinan: penilaian.kedisiplinan,
          adaptasi: penilaian.adaptasi,
          pemecahan_masalah: penilaian.pemecahan_masalah,
          inisiatif: penilaian.inisiatif,
          kolaborasi: penilaian.kolaborasi,
        },
        keaktifan: keaktifanData,
        aspek_adab: {
          adab_kepada_allah: penilaian.adab_kepada_allah,
          deskripsi_adab_allah: penilaian.deskripsi_adab_allah,
          adab_kepada_ilmu: penilaian.adab_kepada_ilmu,
          deskripsi_adab_ilmu: penilaian.deskripsi_adab_ilmu,
          adab_kepada_lingkungan: penilaian.adab_kepada_lingkungan,
          deskripsi_adab_lingkungan: penilaian.deskripsi_adab_lingkungan,
        },
        catatan_dosen: penilaian.catatan_dosen,
        catatan_musyrif: penilaian.catatan_musyrif,
      },
    })
  } catch (error) {
    console.error('Get penilaian dosen wali error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
