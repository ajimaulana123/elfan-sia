import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

export async function GET() {
  try {
    const session = await verifySession()
    if (!session || (session.role !== 'GURU' && session.role !== 'ADMIN')) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Admin can see all pengajaran, GURU only sees their own
    const whereClause = session.role === 'ADMIN' 
      ? { deletedAt: null, status: true }
      : { guruId: session.userId, deletedAt: null, status: true }

    const pengajaran = await prisma.pengajaran_mata_kuliah.findMany({
      where: whereClause,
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
      orderBy: {
        createdAt: 'desc',
      },
    })

    // Batch aggregate queries for all matakuliah
    const mataKuliahIds = pengajaran
      .map(p => p.mataKuliahId)
      .filter((id): id is string => id !== null)
    
    const [pertemuanCounts, nilaiAverages] = await Promise.all([
      mataKuliahIds.length > 0 ? prisma.presensi.groupBy({
        by: ['mataKuliahId', 'tanggal'],
        where: {
          mataKuliahId: { in: mataKuliahIds },
          deletedAt: null,
        },
      }) : Promise.resolve([]),
      mataKuliahIds.length > 0 ? prisma.nilai.groupBy({
        by: ['mataKuliahId'],
        where: {
          mataKuliahId: { in: mataKuliahIds },
          deletedAt: null,
        },
        _avg: { nilai: true },
      }) : Promise.resolve([]),
    ])

    // Create lookup maps
    const pertemuanMap = new Map<string, number>()
    pertemuanCounts.forEach(p => {
      pertemuanMap.set(p.mataKuliahId, (pertemuanMap.get(p.mataKuliahId) || 0) + 1)
    })
    
    const nilaiMap = new Map(nilaiAverages.map(n => [n.mataKuliahId, n._avg.nilai]))

    // Combine data with guru info
    const pengajaranWithPertemuan = pengajaran.map(p => {
      const { users, mata_kuliah, ...rest } = p
      return {
        ...rest,
        createdAt: p.createdAt.toISOString(),
        updatedAt: p.updatedAt.toISOString(),
        mataKuliah: mata_kuliah,
        guru: users ? {
          id: users.id,
          email: users.email,
          profileStaff: users.profile_staff,
          profile: users.profile_staff ? {
            namaLengkap: users.profile_staff.namaLengkap,
          } : null,
        } : null,
        jumlahPertemuan: p.mataKuliahId ? (pertemuanMap.get(p.mataKuliahId) || 0) : 0,
        rataRataNilai: p.mataKuliahId ? (nilaiMap.get(p.mataKuliahId) || null) : null,
      }
    })

    return NextResponse.json({
      success: true,
      pengajaran: pengajaranWithPertemuan,
    })
  } catch (error) {
    console.error('Get makul ajar error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
