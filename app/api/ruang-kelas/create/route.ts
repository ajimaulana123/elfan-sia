import { NextResponse } from 'next/server'
import { randomUUID } from 'crypto'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

export async function POST(request: Request) {
  try {
    const session = await verifySession()

    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { namaRuangan, kapasitas, lokasi, status } = body

    if (!namaRuangan) {
      return NextResponse.json(
        { error: 'Nama ruangan is required' },
        { status: 400 }
      )
    }

    const ruangKelas = await prisma.ruang_kelas.create({
      data: {
        id: randomUUID(),
        namaRuangan,
        kapasitas: kapasitas ? parseInt(kapasitas) : null,
        lokasi: lokasi || null,
        status: status !== undefined ? status : true,
        updatedAt: new Date(),
      },
    })

    return NextResponse.json(ruangKelas, { status: 201 })
  } catch (error) {
    console.error('Error creating ruang kelas:', error)
    return NextResponse.json(
      { error: 'Failed to create ruang kelas' },
      { status: 500 }
    )
  }
}
