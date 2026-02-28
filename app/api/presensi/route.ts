import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

// Cache for 30 seconds
export const revalidate = 30

export async function GET(request: Request) {
  try {
    const session = await verifySession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const mataKuliahId = searchParams.get('mataKuliahId')
    const tanggal = searchParams.get('tanggal')

    const whereClause: any = {
      deletedAt: null,
    }

    if (session.role === 'GURU') {
      whereClause.guruId = session.userId
    }

    if (mataKuliahId) {
      whereClause.mataKuliahId = mataKuliahId
    }

    if (tanggal) {
      whereClause.tanggal = new Date(tanggal)
    }

    const presensi = await prisma.presensi.findMany({
      where: whereClause,
      select: {
        id: true,
        tanggal: true,
        status: true,
        keterangan: true,
        createdAt: true,
        siswa: {
          select: {
            id: true,
            email: true,
            role: true,
            profile: {
              select: {
                namaLengkap: true,
                nip: true,
                nim: true,
              },
            },
          },
        },
        mataKuliah: {
          select: {
            id: true,
            nama: true,
            code: true,
          },
        },
        guru: {
          select: {
            id: true,
            profile: {
              select: {
                namaLengkap: true,
              },
            },
          },
        },
      },
      orderBy: [
        { tanggal: 'desc' },
        { createdAt: 'desc' },
      ],
      take: 100, // Limit to 100 records
    })

    return NextResponse.json(presensi)
  } catch (error) {
    console.error('Error fetching presensi:', error)
    return NextResponse.json(
      { error: 'Failed to fetch presensi' },
      { status: 500 }
    )
  }
}
