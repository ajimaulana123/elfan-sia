import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

export async function DELETE(request: Request) {
  try {
    const session = await verifySession()

    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 })
    }

    // Soft delete
    const ruangKelas = await prisma.ruang_kelas.update({
      where: { id },
      data: {
        deletedAt: new Date(),
      },
    })

    return NextResponse.json(ruangKelas)
  } catch (error) {
    console.error('Error deleting ruang kelas:', error)
    return NextResponse.json(
      { error: 'Failed to delete ruang kelas' },
      { status: 500 }
    )
  }
}
