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

    const guru = await prisma.users.findMany({
      where: { 
        role: 'GURU'
      },
      include: {
        profile_staff: {
          select: {
            namaLengkap: true
          }
        }
      },
      orderBy: {
        profile_staff: {
          namaLengkap: 'asc'
        }
      }
    })

    const formattedGuru = guru.map(g => ({
      id: g.id,
      email: g.email,
      namaLengkap: g.profile_staff?.namaLengkap || g.email
    }))

    return NextResponse.json({
      success: true,
      guru: formattedGuru,
    })
  } catch (error) {
    console.error('Get guru error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
