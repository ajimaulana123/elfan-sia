import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

// POST: Update catatan wali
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
    const { id, siswaId, kategori, judul, isi, isPublic, tahunAjaran, semester } = body

    if (!id || !siswaId || !kategori || !judul || !isi) {
      return NextResponse.json(
        { success: false, message: 'Data tidak lengkap' },
        { status: 400 }
      )
    }

    // Check if catatan exists and belongs to this guru
    const catatan = await prisma.catatan_wali_kelas.findUnique({
      where: { id },
    })

    if (!catatan || catatan.guruWaliId !== session.userId) {
      return NextResponse.json(
        { success: false, message: 'Catatan tidak ditemukan atau bukan milik Anda' },
        { status: 403 }
      )
    }

    // Update catatan
    await prisma.catatan_wali_kelas.update({
      where: { id },
      data: {
        siswaId,
        kategori,
        judul,
        isi,
        isPublic: isPublic ?? true,
        tahunAjaran: tahunAjaran || null,
        semester: semester || null,
        updatedAt: new Date(),
      },
    })

    return NextResponse.json({
      success: true,
      message: 'Catatan berhasil diupdate',
    })
  } catch (error) {
    console.error('Update catatan error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
