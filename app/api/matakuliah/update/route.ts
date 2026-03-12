import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'
import { z } from 'zod'

const UpdateMataKuliahSchema = z.object({
  id: z.string().uuid(),
  nama: z.string().min(1, 'Nama mata kuliah wajib diisi'),
  sks: z.number().int().positive().optional().nullable(),
  status: z.boolean(),
})

export async function PUT(request: Request) {
  try {
    const session = await verifySession()
    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const validatedData = UpdateMataKuliahSchema.safeParse(body)

    if (!validatedData.success) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'Data tidak valid', 
          errors: validatedData.error.flatten() 
        },
        { status: 400 }
      )
    }

    const { id, nama, sks, status } = validatedData.data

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

    const mataKuliah = await prisma.mata_kuliah.update({
      where: { id },
      data: {
        nama,
        sks: sks || null,
        status,
      },
    })

    return NextResponse.json({
      success: true,
      message: 'Mata kuliah berhasil diupdate',
      mataKuliah,
    })
  } catch (error) {
    console.error('Update mata kuliah error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
