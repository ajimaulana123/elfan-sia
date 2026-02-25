import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

export async function DELETE(request: Request) {
  try {
    const session = await verifySession()

    if (!session || session.role !== 'KARYAWAN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 })
    }

    // Cek apakah presensi ini milik guru yang login
    const existingPresensi = await prisma.presensi.findUnique({
      where: { id },
    })

    if (!existingPresensi) {
      return NextResponse.json(
        { error: 'Presensi tidak ditemukan' },
        { status: 404 }
      )
    }

    if (existingPresensi.guruId !== session.userId) {
      return NextResponse.json(
        { error: 'Anda tidak memiliki akses untuk menghapus presensi ini' },
        { status: 403 }
      )
    }

    // Soft delete
    const deletedPresensi = await prisma.presensi.update({
      where: { id },
      data: {
        deletedAt: new Date(),
      },
    })

    return NextResponse.json(deletedPresensi)
  } catch (error) {
    console.error('Error deleting presensi:', error)
    return NextResponse.json(
      { error: 'Failed to delete presensi' },
      { status: 500 }
    )
  }
}
