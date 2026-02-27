import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

// POST: Delete catatan wali (soft delete)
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
    const { id } = body

    if (!id) {
      return NextResponse.json(
        { success: false, message: 'ID tidak valid' },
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

    // Soft delete
    await prisma.catatan_wali_kelas.update({
      where: { id },
      data: {
        deletedAt: new Date(),
      },
    })

    return NextResponse.json({
      success: true,
      message: 'Catatan berhasil dihapus',
    })
  } catch (error) {
    console.error('Delete catatan error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
