import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

/**
 * Generate unique mata kuliah code for a prodi
 * Format: [PRODI_CODE]-[SEQUENCE]
 * Example: IF-001, IF-002, SI-001, etc.
 */
export async function POST(request: Request) {
  try {
    const session = await verifySession()
    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { prodiId } = await request.json()

    if (!prodiId) {
      return NextResponse.json(
        { success: false, message: 'prodiId is required' },
        { status: 400 }
      )
    }

    // Get prodi code
    const prodi = await prisma.prodis.findUnique({
      where: { id: prodiId },
      select: { code: true, nama: true }
    })

    if (!prodi) {
      return NextResponse.json(
        { success: false, message: 'Prodi not found' },
        { status: 404 }
      )
    }

    // Use prodi code or first 2 letters of nama if code is null
    const prodiPrefix = prodi.code || prodi.nama.substring(0, 2).toUpperCase()

    // Get last sequence number for this prodi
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
      // Extract sequence number from code (e.g., "IF-005" -> 5)
      const match = lastMataKuliahProdi.code.match(/-(\d+)$/)
      if (match) {
        nextSequence = parseInt(match[1]) + 1
      }
    }

    // Generate code with zero-padding (e.g., IF-001, IF-002, ..., IF-010)
    const generatedCode = `${prodiPrefix}-${String(nextSequence).padStart(3, '0')}`

    // Double check if code already exists (race condition protection)
    const existingCode = await prisma.mata_kuliah_prodi.findUnique({
      where: { code: generatedCode }
    })

    if (existingCode) {
      // If exists, try next sequence
      const fallbackCode = `${prodiPrefix}-${String(nextSequence + 1).padStart(3, '0')}`
      return NextResponse.json({
        success: true,
        code: fallbackCode,
      })
    }

    return NextResponse.json({
      success: true,
      code: generatedCode,
    })
  } catch (error) {
    console.error('Generate code error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
