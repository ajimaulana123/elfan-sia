import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await verifySession()
    
    if (!session || session.role !== 'GURU') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { id: siswaId } = await params

    // Check if user is wali kelas and siswa is under their perwalian
    const guru = await prisma.users.findUnique({
      where: { id: session.userId },
    })

    if (!guru?.isWaliKelas) {
      return NextResponse.json(
        { success: false, message: 'Anda bukan wali kelas' },
        { status: 403 }
      )
    }

    const siswa = await prisma.users.findUnique({
      where: { id: siswaId },
    })

    if (!siswa || siswa.guruWaliId !== session.userId) {
      return NextResponse.json(
        { success: false, message: 'Siswa bukan perwalian Anda' },
        { status: 403 }
      )
    }

    // Get nilai with mata kuliah info
    const nilaiData = await prisma.nilai.findMany({
      where: {
        siswaId,
        deletedAt: null,
      },
      include: {
        mata_kuliah: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    const formattedData = nilaiData.map(n => ({
      id: n.id,
      mataKuliahNama: n.mata_kuliah.nama,
      jenisAsesmen: n.jenisAsesmen,
      nilai: n.nilai,
      keterangan: n.keterangan,
      createdAt: n.createdAt,
    }))

    return NextResponse.json({
      success: true,
      data: formattedData,
    })
  } catch (error) {
    console.error('Get siswa nilai error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
