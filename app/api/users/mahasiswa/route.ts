import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

// Cache for 60 seconds
export const revalidate = 60

export async function GET() {
  try {
    const session = await verifySession()
    if (!session || (session.role !== 'GURU' && session.role !== 'ADMIN')) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const users = await prisma.user.findMany({
      where: {
        role: 'MAHASISWA',
      },
      select: {
        id: true,
        email: true,
        role: true,
        guruWaliId: true,
        createdAt: true,
        profile: {
          select: {
            namaLengkap: true,
            nip: true,
            nim: true,
            jenisKelamin: true,
          },
        },
      },
      orderBy: {
        createdAt: 'asc',
      },
    })

    return NextResponse.json({
      success: true,
      users,
    })
  } catch (error) {
    console.error('Get mahasiswa error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
