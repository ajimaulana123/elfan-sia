import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

export async function PUT(request: Request) {
  try {
    const session = await verifySession()

    if (!session || session.role !== 'GURU') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { id, status, keterangan } = body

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
        { error: 'Anda tidak memiliki akses untuk mengubah presensi ini' },
        { status: 403 }
      )
    }

    // Validasi status jika diubah
    if (status) {
      const validStatus = ['HADIR', 'SAKIT', 'IZIN', 'ALFA']
      if (!validStatus.includes(status)) {
        return NextResponse.json(
          { error: 'Status tidak valid' },
          { status: 400 }
        )
      }
    }

    const updateData: any = {}
    if (status) updateData.status = status
    if (keterangan !== undefined) updateData.keterangan = keterangan || null
    updateData.updatedAt = new Date()

    const updatedPresensi = await prisma.presensi.update({
      where: { id },
      data: updateData,
      include: {
        users_presensi_siswaIdTousers: {
          include: {
            profile_mahasiswa: true,
          },
        },
        mata_kuliah: true,
      },
    })

    return NextResponse.json(updatedPresensi)
  } catch (error) {
    console.error('Error updating presensi:', error)
    return NextResponse.json(
      { error: 'Failed to update presensi' },
      { status: 500 }
    )
  }
}
