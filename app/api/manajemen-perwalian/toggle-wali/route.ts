import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

// POST: Toggle guru wali status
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
    const { guruId, isWaliKelas } = body

    if (!guruId || typeof isWaliKelas !== 'boolean') {
      return NextResponse.json(
        { success: false, message: 'Data tidak valid' },
        { status: 400 }
      )
    }

    // Check if guru exists
    const guru = await prisma.users.findUnique({
      where: { id: guruId },
    })

    if (!guru || guru.role !== 'GURU') {
      return NextResponse.json(
        { success: false, message: 'Guru tidak ditemukan' },
        { status: 404 }
      )
    }

    // If removing wali kelas status, also remove all siswa assignments
    if (!isWaliKelas) {
      await prisma.users.updateMany({
        where: {
          guruWaliId: guruId,
        },
        data: {
          guruWaliId: null,
        },
      })
    }

    // Update guru wali status
    await prisma.users.update({
      where: { id: guruId },
      data: {
        isWaliKelas,
      },
    })

    return NextResponse.json({
      success: true,
      message: isWaliKelas 
        ? 'Guru berhasil ditambahkan sebagai wali kelas' 
        : 'Status wali kelas dihapus',
    })
  } catch (error) {
    console.error('Toggle wali kelas error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
