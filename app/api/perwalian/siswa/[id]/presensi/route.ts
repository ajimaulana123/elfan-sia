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

    // Get presensi with mata kuliah info
    const presensiData = await prisma.presensi.findMany({
      where: {
        siswaId,
        deletedAt: null,
      },
      include: {
        mata_kuliah: true,
      },
      orderBy: {
        tanggal: 'desc',
      },
    })

    const formattedData = presensiData.map(p => ({
      id: p.id,
      mataKuliahNama: p.mata_kuliah.nama,
      tanggal: p.tanggal,
      status: p.status,
      keterangan: p.keterangan,
    }))

    return NextResponse.json({
      success: true,
      data: formattedData,
    })
  } catch (error) {
    console.error('Get siswa presensi error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
