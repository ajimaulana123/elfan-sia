import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'
import { z } from 'zod'

const AssignSchema = z.object({
  mahasiswaId: z.string().uuid(),
  guruWaliId: z.string().uuid(),
})

export async function POST(request: Request) {
  try {
    const session = await verifySession()

    // Only ADMIN can assign
    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const validatedData = AssignSchema.safeParse(body)

    if (!validatedData.success) {
      return NextResponse.json(
        { success: false, message: 'Data tidak valid', errors: validatedData.error.flatten() },
        { status: 400 }
      )
    }

    const { mahasiswaId, guruWaliId } = validatedData.data

    // Verify mahasiswa exists and is MAHASISWA role
    const mahasiswa = await prisma.user.findUnique({
      where: { id: mahasiswaId },
      include: { profile: true }
    })

    if (!mahasiswa || mahasiswa.role !== 'MAHASISWA') {
      return NextResponse.json(
        { success: false, message: 'Mahasiswa tidak ditemukan' },
        { status: 404 }
      )
    }

    // Verify guru exists and is GURU role
    const guru = await prisma.user.findUnique({
      where: { id: guruWaliId },
      include: { profile: true }
    })

    if (!guru || guru.role !== 'GURU') {
      return NextResponse.json(
        { success: false, message: 'Guru tidak ditemukan' },
        { status: 404 }
      )
    }

    // Assign mahasiswa to guru wali
    await prisma.user.update({
      where: { id: mahasiswaId },
      data: { guruWaliId }
    })

    return NextResponse.json({
      success: true,
      message: `${mahasiswa.profile?.namaLengkap || mahasiswa.email} berhasil ditugaskan ke ${guru.profile?.namaLengkap || guru.email}`,
    })
  } catch (error) {
    console.error('Assign guru wali error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
