import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'
import { z } from 'zod'

const RemoveSchema = z.object({
  mahasiswaId: z.string().uuid(),
})

export async function POST(request: Request) {
  try {
    const session = await verifySession()

    // Only ADMIN can remove
    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const validatedData = RemoveSchema.safeParse(body)

    if (!validatedData.success) {
      return NextResponse.json(
        { success: false, message: 'Data tidak valid' },
        { status: 400 }
      )
    }

    const { mahasiswaId } = validatedData.data

    // Verify mahasiswa exists
    const mahasiswa = await prisma.user.findUnique({
      where: { id: mahasiswaId },
      include: { profile: true }
    })

    if (!mahasiswa) {
      return NextResponse.json(
        { success: false, message: 'Mahasiswa tidak ditemukan' },
        { status: 404 }
      )
    }

    // Remove guru wali assignment
    await prisma.user.update({
      where: { id: mahasiswaId },
      data: { guruWaliId: null }
    })

    return NextResponse.json({
      success: true,
      message: `Guru wali untuk ${mahasiswa.profile?.namaLengkap || mahasiswa.email} berhasil dihapus`,
    })
  } catch (error) {
    console.error('Remove guru wali error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
