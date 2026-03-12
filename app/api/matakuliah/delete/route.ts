import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'
import { z } from 'zod'

const DeleteMataKuliahSchema = z.object({
  id: z.string().uuid(),
})

export async function DELETE(request: Request) {
  try {
    const session = await verifySession()
    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const validatedData = DeleteMataKuliahSchema.safeParse(body)

    if (!validatedData.success) {
      return NextResponse.json(
        { success: false, message: 'Data tidak valid' },
        { status: 400 }
      )
    }

    const { id } = validatedData.data

    // Check if mata kuliah exists
    const existingMataKuliah = await prisma.mata_kuliah.findUnique({
      where: { id },
    })

    if (!existingMataKuliah) {
      return NextResponse.json(
        { success: false, message: 'Mata kuliah tidak ditemukan' },
        { status: 404 }
      )
    }

    // Soft delete
    await prisma.mata_kuliah.update({
      where: { id },
      data: { deletedAt: new Date() },
    })

    return NextResponse.json({
      success: true,
      message: 'Mata kuliah berhasil dihapus',
    })
  } catch (error) {
    console.error('Delete mata kuliah error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
