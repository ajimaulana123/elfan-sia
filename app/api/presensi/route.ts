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
    const tanggal = searchParams.get('tanggal')

    const whereClause: any = {
      deletedAt: null,
    }

    if (session.role === 'KARYAWAN') {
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
      orderBy: [
        { tanggal: 'desc' },
        { createdAt: 'desc' },
      ],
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
