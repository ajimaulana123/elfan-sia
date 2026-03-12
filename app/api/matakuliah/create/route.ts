import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'
import { z } from 'zod'

const ProdiAssignmentSchema = z.object({
  prodiId: z.string().uuid(),
  code: z.string().optional(), // Optional, will be auto-generated if not provided
  blokKe: z.string().optional().nullable(),
  guruIds: z.array(z.string().uuid()).optional().default([]),
})

const CreateMataKuliahSchema = z.object({
  nama: z.string().min(1, 'Nama mata kuliah wajib diisi'),
  sks: z.number().int().positive().optional().nullable(),
  deskripsi: z.string().optional().nullable(),
  status: z.boolean().default(true),
  prodis: z.array(ProdiAssignmentSchema).min(1, 'Minimal pilih 1 prodi'),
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

    const { nama, sks, deskripsi, status, prodis } = validatedData.data

    // Auto-generate codes for prodis that don't have one
    const prodisWithCodes = await Promise.all(
      prodis.map(async (prodiAssignment) => {
        if (prodiAssignment.code) {
          return prodiAssignment
        }

        // Get prodi info
        const prodi = await prisma.prodis.findUnique({
          where: { id: prodiAssignment.prodiId },
          select: { code: true, nama: true }
        })

        if (!prodi) {
          throw new Error(`Prodi not found: ${prodiAssignment.prodiId}`)
        }

        // Generate code
        const prodiPrefix = prodi.code || prodi.nama.substring(0, 2).toUpperCase()
        
        // Get last sequence
        const lastMataKuliahProdi = await prisma.mata_kuliah_prodi.findFirst({
          where: {
            code: {
              startsWith: `${prodiPrefix}-`
            }
          },
          orderBy: {
            code: 'desc'
          },
          select: { code: true }
        })

        let nextSequence = 1
        if (lastMataKuliahProdi) {
          const match = lastMataKuliahProdi.code.match(/-(\d+)$/)
          if (match) {
            nextSequence = parseInt(match[1]) + 1
          }
        }

        const generatedCode = `${prodiPrefix}-${String(nextSequence).padStart(3, '0')}`

        return {
          ...prodiAssignment,
          code: generatedCode
        }
      })
    )

    // Check if any code already exists
    const codes = prodisWithCodes.map(p => p.code!)
    const existingCodes = await prisma.mata_kuliah_prodi.findMany({
      where: { code: { in: codes } },
      select: { code: true }
    })

    if (existingCodes.length > 0) {
      return NextResponse.json(
        { 
          success: false, 
          message: `Kode mata kuliah sudah digunakan: ${existingCodes.map(c => c.code).join(', ')}` 
        },
        { status: 400 }
      )
    }

    // Create mata kuliah master
    const mataKuliah = await prisma.mata_kuliah.create({
      data: {
        id: crypto.randomUUID(),
        nama,
        sks: sks || null,
        deskripsi: deskripsi || null,
        status,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    })

    // Create mata_kuliah_prodi records and pengajaran assignments
    for (const prodiAssignment of prodisWithCodes) {
      const mataKuliahProdi = await prisma.mata_kuliah_prodi.create({
        data: {
          id: crypto.randomUUID(),
          mataKuliahId: mataKuliah.id,
          prodiId: prodiAssignment.prodiId,
          code: prodiAssignment.code!,
          blokKe: prodiAssignment.blokKe || null,
          status: true,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      })

      // Create pengajaran_mata_kuliah for selected guru
      if (prodiAssignment.guruIds && prodiAssignment.guruIds.length > 0) {
        await prisma.pengajaran_mata_kuliah.createMany({
          data: prodiAssignment.guruIds.map(guruId => ({
            id: crypto.randomUUID(),
            guruId,
            mataKuliahProdiId: mataKuliahProdi.id,
            mataKuliahId: null,
            status: true,
            createdAt: new Date(),
            updatedAt: new Date(),
          }))
        })
      }
    }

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
