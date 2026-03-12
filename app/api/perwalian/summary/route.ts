import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

// GET: Summary perwalian for guru wali dashboard
export async function GET() {
  try {
    const session = await verifySession()
    
    if (!session || session.role !== 'GURU') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Check if user is wali kelas
    const guru = await prisma.users.findUnique({
      where: { id: session.userId },
    })

    if (!guru?.isWaliKelas) {
      return NextResponse.json(
        { success: false, message: 'Anda bukan wali kelas' },
        { status: 403 }
      )
    }

    // Get total siswa perwalian
    const totalSiswa = await prisma.users.count({
      where: {
        guruWaliId: session.userId,
        role: 'MAHASISWA',
      },
    })

    // Get siswa IDs for aggregation
    const siswaIds = await prisma.users.findMany({
      where: {
        guruWaliId: session.userId,
        role: 'MAHASISWA',
      },
      select: { id: true },
    })

    // Aggregate presensi data for all siswa
    const presensiAggregates = await prisma.presensi.groupBy({
      by: ['siswaId', 'status'],
      where: {
        siswa_id: { in: siswaIds.map(s => s.id) },
        deletedAt: null,
      },
      _count: true,
    })

    // Calculate siswa needing attention
    const presensiMap = new Map<string, { total: number; hadir: number }>()
    presensiAggregates.forEach(p => {
      const existing = presensiMap.get(p.siswaId) || { total: 0, hadir: 0 }
      existing.total += p._count
      if (p.status === 'HADIR') existing.hadir += p._count
      presensiMap.set(p.siswaId, existing)
    })

    let siswaPerluPerhatian = 0
    presensiMap.forEach(data => {
      if (data.total > 0) {
        const persenKehadiran = (data.hadir / data.total) * 100
        if (persenKehadiran < 80) siswaPerluPerhatian++
      }
    })

    // Get total catatan this month
    const startOfMonth = new Date()
    startOfMonth.setDate(1)
    startOfMonth.setHours(0, 0, 0, 0)

    const totalCatatanBulanIni = await prisma.catatan_wali_kelas.count({
      where: {
        guruWaliId: session.userId,
        createdAt: {
          gte: startOfMonth,
        },
        deletedAt: null,
      },
    })

    return NextResponse.json({
      success: true,
      data: {
        totalSiswa,
        siswaPerluPerhatian,
        totalCatatanBulanIni,
      },
    })
  } catch (error) {
    console.error('Get summary perwalian error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
