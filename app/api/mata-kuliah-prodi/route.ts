import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

export async function GET() {
  try {
    const session = await verifySession()
    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const mataKuliahProdi = await prisma.mata_kuliah_prodi.findMany({
      where: { deletedAt: null },
      include: {
        mata_kuliah: true,
        prodis: true,
        pengajaran_mata_kuliah: {
          include: {
            users: {
              include: {
                profile_staff: {
                  select: {
                    namaLengkap: true
                  }
                }
              }
            }
          }
        }
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({
      success: true,
      data: mataKuliahProdi,
    })
  } catch (error) {
    console.error('Get mata kuliah prodi error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
