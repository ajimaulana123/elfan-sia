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

    // Cek apakah nilai ini milik guru yang login
    const existingNilai = await prisma.nilai.findUnique({
      where: { id },
    })

    if (!existingNilai) {
      return NextResponse.json(
        { error: 'Nilai tidak ditemukan' },
        { status: 404 }
      )
    }

    if (existingNilai.guruId !== session.userId) {
      return NextResponse.json(
        { error: 'Anda tidak memiliki akses untuk menghapus nilai ini' },
        { status: 403 }
      )
    }

    // Soft delete
    const deletedNilai = await prisma.nilai.update({
      where: { id },
      data: {
        deletedAt: new Date(),
      },
    })

    return NextResponse.json(deletedNilai)
  } catch (error) {
    console.error('Error deleting nilai:', error)
    return NextResponse.json(
      { error: 'Failed to delete nilai' },
      { status: 500 }
    )
  }
}
