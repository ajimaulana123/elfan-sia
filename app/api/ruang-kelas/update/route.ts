import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

export async function PUT(request: Request) {
  try {
    const session = await verifySession()

    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { id, namaRuangan, kapasitas, lokasi, status } = body

    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 })
    }

    if (!namaRuangan) {
      return NextResponse.json(
        { error: 'Nama ruangan is required' },
        { status: 400 }
      )
    }

    const ruangKelas = await prisma.ruang_kelas.update({
      where: { id },
      data: {
        namaRuangan,
        kapasitas: kapasitas ? parseInt(kapasitas) : null,
        lokasi: lokasi || null,
        status: status !== undefined ? status : true,
      },
    })

    return NextResponse.json(ruangKelas)
  } catch (error) {
    console.error('Error updating ruang kelas:', error)
    return NextResponse.json(
      { error: 'Failed to update ruang kelas' },
      { status: 500 }
    )
  }
}
