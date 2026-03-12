import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

// POST: Remove siswa from perwalian
export async function POST(request: Request) {
  try {
    const session = await verifySession()
    
    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { siswaId } = body

    if (!siswaId) {
      return NextResponse.json(
        { success: false, message: 'Data tidak valid' },
        { status: 400 }
      )
    }

    // Check if siswa exists
    const siswa = await prisma.users.findUnique({
      where: { id: siswaId },
    })

    if (!siswa || siswa.role !== 'MAHASISWA') {
      return NextResponse.json(
        { success: false, message: 'Siswa tidak ditemukan' },
        { status: 404 }
      )
    }

    // Remove guru wali assignment
    await prisma.users.update({
      where: { id: siswaId },
      data: {
        guruWaliId: null,
      },
    })

    return NextResponse.json({
      success: true,
      message: 'Siswa berhasil dihapus dari perwalian',
    })
  } catch (error) {
    console.error('Remove siswa error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
