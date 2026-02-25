import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

export async function GET(request: Request) {
  try {
    const session = await verifySession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const mataKuliahId = searchParams.get('mataKuliahId')

    const whereClause: any = {
      deletedAt: null,
    }

    if (session.role === 'KARYAWAN') {
      whereClause.guruId = session.userId
    }

    if (mataKuliahId) {
      whereClause.mataKuliahId = mataKuliahId
    }

    const nilai = await prisma.nilai.findMany({
      where: whereClause,
      include: {
        siswa: {
          include: {
            profile: true,
          },
        },
        mataKuliah: true,
        guru: {
          include: {
            profile: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    return NextResponse.json(nilai)
  } catch (error) {
    console.error('Error fetching nilai:', error)
    return NextResponse.json(
      { error: 'Failed to fetch nilai' },
      { status: 500 }
    )
  }
}
