import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'
import { z } from 'zod'

const BulkAssignSchema = z.object({
  prodiId: z.string().uuid(),
  mataKuliahIds: z.array(z.string().uuid()).optional(), // If empty, assign all without prodi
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
    const validatedData = BulkAssignSchema.safeParse(body)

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

    const { prodiId, mataKuliahIds } = validatedData.data

    // Get prodi info
    const prodi = await prisma.prodis.findUnique({
      where: { id: prodiId },
      select: { code: true, nama: true }
    })

    if (!prodi) {
      return NextResponse.json(
        { success: false, message: 'Prodi tidak ditemukan' },
        { status: 404 }
      )
    }

    // Get mata kuliah to process
    const whereClause: any = {
      deletedAt: null,
      mata_kuliah_prodi: {
        none: {
          deletedAt: null
        }
      }
    }

    if (mataKuliahIds && mataKuliahIds.length > 0) {
      whereClause.id = { in: mataKuliahIds }
    }

    const mataKuliahList = await prisma.mata_kuliah.findMany({
      where: whereClause,
      include: {
        pengajaran_mata_kuliah: {
          where: {
            deletedAt: null,
            mataKuliahId: { not: null } // Old structure
          }
        }
      },
      orderBy: { nama: 'asc' }
    })

    if (mataKuliahList.length === 0) {
      return NextResponse.json(
        { success: false, message: 'Tidak ada mata kuliah yang perlu di-assign' },
        { status: 400 }
      )
    }

    // Get last sequence number
    const prodiPrefix = prodi.code || prodi.nama.substring(0, 2).toUpperCase()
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

    // Process each mata kuliah
    const results = []
    let successCount = 0
    let errorCount = 0

    for (const mk of mataKuliahList) {
      const code = `${prodiPrefix}-${String(nextSequence).padStart(3, '0')}`
      const guruIds = mk.pengajaran_mata_kuliah.map(p => p.guruId)

      try {
        // Create mata_kuliah_prodi
        const mataKuliahProdi = await prisma.mata_kuliah_prodi.create({
          data: {
            id: crypto.randomUUID(),
            mataKuliahId: mk.id,
            prodiId: prodiId,
            code: code,
            blokKe: null,
            status: true,
            createdAt: new Date(),
            updatedAt: new Date(),
          },
        })

        // Create pengajaran_mata_kuliah for each guru
        if (guruIds.length > 0) {
          await prisma.pengajaran_mata_kuliah.createMany({
            data: guruIds.map(guruId => ({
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

        results.push({
          mataKuliahId: mk.id,
          nama: mk.nama,
          code: code,
          guruCount: guruIds.length,
          success: true
        })

        successCount++
        nextSequence++

      } catch (error) {
        results.push({
          mataKuliahId: mk.id,
          nama: mk.nama,
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error'
        })
        errorCount++
      }
    }

    return NextResponse.json({
      success: true,
      message: `Berhasil assign ${successCount} mata kuliah ke ${prodi.nama}`,
      summary: {
        total: mataKuliahList.length,
        success: successCount,
        failed: errorCount,
        prodiNama: prodi.nama,
        prodiCode: prodiPrefix
      },
      results
    })

  } catch (error) {
    console.error('Bulk assign error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
