import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await verifySession()
    if (!session || (session.role !== 'GURU' && session.role !== 'ADMIN')) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { id } = await params
    const pengajaran = await prisma.pengajaran_mata_kuliah.findUnique({
      where: { id },
      include: {
        mata_kuliah: true,
        users: {
          select: {
            id: true,
            email: true,
            profile_staff: true,
          },
        },
      },
    })

    if (!pengajaran) {
      return NextResponse.json(
        { success: false, message: 'Data tidak ditemukan' },
        { status: 404 }
      )
    }

    // Check if user is the owner or admin
    if (pengajaran.guruId !== session.userId && session.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Hitung jumlah pertemuan berdasarkan data presensi
    const pertemuanData = pengajaran.mataKuliahId ? await prisma.presensi.findMany({
      where: {
        mataKuliahId: pengajaran.mataKuliahId,
        deletedAt: null,
      },
      distinct: ['tanggal'],
      select: { tanggal: true },
      orderBy: { tanggal: 'asc' },
    }) : []

    const jumlahPertemuan = pertemuanData.length

    // Hitung nilai rata-rata berdasarkan data nilai
    const nilaiData = pengajaran.mataKuliahId ? await prisma.nilai.findMany({
      where: {
        mataKuliahId: pengajaran.mataKuliahId,
        deletedAt: null,
      },
      select: { nilai: true },
    }) : []

    const rataRataNilai = nilaiData.length > 0
      ? nilaiData.reduce((sum, n) => sum + n.nilai, 0) / nilaiData.length
      : null

    return NextResponse.json({
      success: true,
      pengajaran: (() => {
        const { users, mata_kuliah, ...rest } = pengajaran
        return {
          ...rest,
          createdAt: pengajaran.createdAt.toISOString(),
          updatedAt: pengajaran.updatedAt.toISOString(),
          mataKuliah: mata_kuliah,
          guru: users ? {
            id: users.id,
            email: users.email,
            profileStaff: users.profile_staff,
            profile: users.profile_staff ? {
              namaLengkap: users.profile_staff.namaLengkap,
            } : null,
          } : null,
        }
      })(),
      jumlahPertemuan,
      rataRataNilai,
    })
  } catch (error) {
    console.error('Get makul ajar detail error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
