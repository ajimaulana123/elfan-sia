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

    const pengajaran = await prisma.pengajaranMataKuliah.findMany({
      where: whereClause,
      include: {
        mataKuliah: true,
        guru: {
          include: {
            profile_staff: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    // Batch aggregate queries for all matakuliah
    const mataKuliahIds = pengajaran.map(p => p.mataKuliahId)
    
    const [pertemuanCounts, nilaiAverages] = await Promise.all([
      prisma.presensi.groupBy({
        by: ['mataKuliahId', 'tanggal'],
        where: {
          mataKuliahId: { in: mataKuliahIds },
          deletedAt: null,
        },
      }),
      prisma.nilai.groupBy({
        by: ['mataKuliahId'],
        where: {
          mataKuliahId: { in: mataKuliahIds },
          deletedAt: null,
        },
        _avg: { nilai: true },
      }),
    ])

    // Create lookup maps
    const pertemuanMap = new Map<string, number>()
    pertemuanCounts.forEach(p => {
      pertemuanMap.set(p.mataKuliahId, (pertemuanMap.get(p.mataKuliahId) || 0) + 1)
    })
    
    const nilaiMap = new Map(nilaiAverages.map(n => [n.mataKuliahId, n._avg.nilai]))

    // Combine data
    const pengajaranWithPertemuan = pengajaran.map(p => ({
      ...p,
      jumlahPertemuan: pertemuanMap.get(p.mataKuliahId) || 0,
      rataRataNilai: nilaiMap.get(p.mataKuliahId) || null,
    }))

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
