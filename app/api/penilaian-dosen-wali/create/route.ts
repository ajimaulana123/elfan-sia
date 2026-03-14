import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

export async function POST(request: Request) {
  try {
    const session = await verifySession()
    
    if (!session || session.role !== 'GURU') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const {
      siswaId,
      dwiWulanId,
      aspek_kepribadian,
      aspek_adab,
      keaktifan,
      catatan_dosen,
      catatan_musyrif,
    } = body

    // Validate required fields
    if (!siswaId || !dwiWulanId) {
      return NextResponse.json(
        { success: false, message: 'siswaId dan dwiWulanId harus diisi' },
        { status: 400 }
      )
    }

    // Check if user is wali kelas
    const guru = await prisma.users.findUnique({
      where: { id: session.userId },
      select: { isWaliKelas: true },
    })

    if (!guru?.isWaliKelas) {
      return NextResponse.json(
        { success: false, message: 'Anda bukan wali kelas' },
        { status: 403 }
      )
    }

    // Check siswa authorization
    const siswa = await prisma.users.findUnique({
      where: { id: siswaId },
      select: { guruWaliId: true },
    })

    if (!siswa || siswa.guruWaliId !== session.userId) {
      return NextResponse.json(
        { success: false, message: 'Siswa bukan perwalian Anda' },
        { status: 403 }
      )
    }

    // Check if penilaian already exists
    const existingPenilaian = await prisma.penilaian_dosen_wali.findFirst({
      where: {
        siswa_id: siswaId,
        guru_wali_id: session.userId,
        tahun_ajaran: body.tahun_ajaran || new Date().getFullYear().toString(),
        semester: body.semester || '1',
      },
    })

    if (existingPenilaian) {
      // Update existing penilaian
      const updateData: any = {
        kemandirian: aspek_kepribadian.kemandirian,
        tanggung_jawab: aspek_kepribadian.tanggungJawab,
        komunikasi: aspek_kepribadian.komunikasi,
        berpikir_kritis: aspek_kepribadian.berpikir_kritis,
        keberanian: aspek_kepribadian.keberanian,
        kedisiplinan: aspek_kepribadian.kedisiplinan,
        adaptasi: aspek_kepribadian.adaptasi,
        pemecahan_masalah: aspek_kepribadian.pemecahan_masalah,
        inisiatif: aspek_kepribadian.inisiatif,
        kolaborasi: aspek_kepribadian.kolaborasi,
        adab_kepada_allah: aspek_adab.adab_kepada_allah,
        deskripsi_adab_allah: aspek_adab.deskripsi_adab_allah,
        adab_kepada_ilmu: aspek_adab.adab_kepada_ilmu,
        deskripsi_adab_ilmu: aspek_adab.deskripsi_adab_ilmu,
        adab_kepada_lingkungan: aspek_adab.adab_kepada_lingkungan,
        deskripsi_adab_lingkungan: aspek_adab.deskripsi_adab_lingkungan,
        catatan_dosen: catatan_dosen,
        catatan_musyrif: catatan_musyrif,
        updated_at: new Date(),
      }

      if (keaktifan) {
        updateData.keaktifan = JSON.stringify(keaktifan)
      }

      await prisma.penilaian_dosen_wali.update({
        where: { id: existingPenilaian.id },
        data: updateData,
      })
    } else {
      // Create new penilaian
      const createData: any = {
        siswa_id: siswaId,
        guru_wali_id: session.userId,
        tahun_ajaran: body.tahun_ajaran || new Date().getFullYear().toString(),
        semester: body.semester || '1',
        kemandirian: aspek_kepribadian.kemandirian,
        tanggung_jawab: aspek_kepribadian.tanggungJawab,
        komunikasi: aspek_kepribadian.komunikasi,
        berpikir_kritis: aspek_kepribadian.berpikir_kritis,
        keberanian: aspek_kepribadian.keberanian,
        kedisiplinan: aspek_kepribadian.kedisiplinan,
        adaptasi: aspek_kepribadian.adaptasi,
        pemecahan_masalah: aspek_kepribadian.pemecahan_masalah,
        inisiatif: aspek_kepribadian.inisiatif,
        kolaborasi: aspek_kepribadian.kolaborasi,
        adab_kepada_allah: aspek_adab.adab_kepada_allah,
        deskripsi_adab_allah: aspek_adab.deskripsi_adab_allah,
        adab_kepada_ilmu: aspek_adab.adab_kepada_ilmu,
        deskripsi_adab_ilmu: aspek_adab.deskripsi_adab_ilmu,
        adab_kepada_lingkungan: aspek_adab.adab_kepada_lingkungan,
        deskripsi_adab_lingkungan: aspek_adab.deskripsi_adab_lingkungan,
        catatan_dosen: catatan_dosen,
        catatan_musyrif: catatan_musyrif,
      }

      if (keaktifan) {
        createData.keaktifan = JSON.stringify(keaktifan)
      }

      await prisma.penilaian_dosen_wali.create({
        data: createData,
      })
    }

    return NextResponse.json({
      success: true,
      message: 'Penilaian dosen wali berhasil disimpan',
    })
  } catch (error) {
    console.error('Create penilaian dosen wali error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
