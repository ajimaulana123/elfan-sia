import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

// Cache for 30 seconds
export const revalidate = 30

export async function GET() {
  try {
    const session = await verifySession()
    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const mataKuliah = await prisma.mataKuliah.findMany({
      where: { deletedAt: null },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({
      success: true,
      mataKuliah,
    })
  } catch (error) {
    console.error('Get mata kuliah error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
