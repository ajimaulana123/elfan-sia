import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

export async function GET() {
  try {
    const session = await verifySession()
    
    if (!session) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Get all tahun ajaran with their semesters
    const tahunAjaranList = await prisma.tahun_ajaran.findMany({
      select: {
        id: true,
        tahun: true,
        semester: true,
        tanggal_mulai: true,
        tanggal_selesai: true,
        is_active: true,
      },
      orderBy: [
        { tahun: 'desc' },
        { semester: 'asc' },
      ],
    })

    return NextResponse.json({
      success: true,
      tahunAjaran: tahunAjaranList,
    })
  } catch (error) {
    console.error('Get tahun ajaran error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
