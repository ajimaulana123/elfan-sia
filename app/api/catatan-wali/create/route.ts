import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

// POST: Create catatan wali
export async function POST(request: Request) {
  try {
    const session = await verifySession()
    
    if (!session || session.role !== 'GURU') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Check if user is wali kelas
    const guru = await prisma.users.findUnique({
      where: { id: session.userId },
    })

    if (!guru?.isWaliKelas) {
      return NextResponse.json(
        { success: false, message: 'Anda bukan wali kelas' },
        { status: 403 }
      )
    }

    const body = await request.json()
    const { siswaId, kategori, judul, isi, isPublic, tahunAjaran, semester } = body

    if (!siswaId || !kategori || !judul || !isi) {
      return NextResponse.json(
        { success: false, message: 'Data tidak lengkap' },
        { status: 400 }
      )
    }

    // Check if siswa is under this guru wali
    const siswa = await prisma.users.findUnique({
      where: { id: siswaId },
    })

    if (!siswa || siswa.guruWaliId !== session.userId) {
      return NextResponse.json(
        { success: false, message: 'Siswa bukan perwalian Anda' },
        { status: 403 }
      )
    }

    // Create catatan
    await prisma.catatan_wali_kelas.create({
      data: {
        siswaId,
        guruWaliId: session.userId,
        kategori,
        judul,
        isi,
        isPublic: isPublic ?? true,
        tahunAjaran: tahunAjaran || null,
        semester: semester || null,
      },
    })

    return NextResponse.json({
      success: true,
      message: 'Catatan berhasil ditambahkan',
    })
  } catch (error) {
    console.error('Create catatan error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
