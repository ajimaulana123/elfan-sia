import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'
import { z } from 'zod'

const CreateMataKuliahSchema = z.object({
  code: z.string().optional().nullable(),
  nama: z.string().min(1, 'Nama mata kuliah wajib diisi'),
  sks: z.number().int().positive().optional().nullable(),
  blokKe: z.string().optional().nullable(),
  status: z.boolean().default(true),
})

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
    const validatedData = CreateMataKuliahSchema.safeParse(body)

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

    const { code, nama, sks, blokKe, status } = validatedData.data

    // Check if code already exists (if provided)
    if (code) {
      const existingMataKuliah = await prisma.mataKuliah.findUnique({
        where: { code },
      })

      if (existingMataKuliah) {
        return NextResponse.json(
          { success: false, message: 'Kode mata kuliah sudah digunakan' },
          { status: 400 }
        )
      }
    }

    const mataKuliah = await prisma.mataKuliah.create({
      data: {
        code: code || null,
        nama,
        sks: sks || null,
        blokKe: blokKe || null,
        status,
      },
    })

    return NextResponse.json({
      success: true,
      message: 'Mata kuliah berhasil ditambahkan',
      mataKuliah,
    })
  } catch (error) {
    console.error('Create mata kuliah error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
