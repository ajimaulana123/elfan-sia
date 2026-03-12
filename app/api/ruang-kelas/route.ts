import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

export async function GET() {
  try {
    const session = await verifySession()

    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const ruangKelas = await prisma.ruang_kelas.findMany({
      where: {
        deletedAt: null,
      },
      orderBy: {
        namaRuangan: 'asc',
      },
    })

    return NextResponse.json(ruangKelas)
  } catch (error) {
    console.error('Error fetching ruang kelas:', error)
    return NextResponse.json(
      { error: 'Failed to fetch ruang kelas' },
      { status: 500 }
    )
  }
}
