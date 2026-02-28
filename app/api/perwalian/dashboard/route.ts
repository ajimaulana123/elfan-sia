import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

// GET: Combined dashboard data (summary + siswa list)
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
    const guru = await prisma.user.findUnique({
      where: { id: session.userId },
      select: { isWaliKelas: true },
    })

    if (!guru?.isWaliKelas) {
      return NextResponse.json(
        { success: false, message: 'Anda bukan wali kelas' },
        { status: 403 }
      )
    }

    // Get siswa perwalian
    const siswaPerwalian = await prisma.user.findMany({
      where: {
        guruWaliId: session.userId,
        role: 'MAHASISWA',
      },
      select: {
        id: true,
        email: true,
        role: true,
        profile: {
          select: {
            nip: true,
            nim: true,
            namaLengkap: true,
            jenisKelamin: true,
          },
        },
      },
      orderBy: {
        createdAt: 'asc',
      },
    })

    const siswaIds = siswaPerwalian.map(s => s.id)
    
    // Get start of month for catatan count
    const startOfMonth = new Date()
    startOfMonth.setDate(1)
    startOfMonth.setHours(0, 0, 0, 0)

    // Batch all aggregation queries
    const [nilaiAggregates, presensiAggregates, totalCatatanBulanIni] = await Promise.all([
      prisma.nilai.groupBy({
        by: ['siswaId'],
        where: {
          siswaId: { in: siswaIds },
          deletedAt: null,
        },
        _avg: { nilai: true },
        _count: true,
      }),
      prisma.presensi.groupBy({
        by: ['siswaId', 'status'],
        where: {
          siswaId: { in: siswaIds },
          deletedAt: null,
        },
        _count: true,
      }),
      prisma.catatan_wali_kelas.count({
        where: {
          guruWaliId: session.userId,
          createdAt: { gte: startOfMonth },
          deletedAt: null,
        },
      }),
    ])

    // Create lookup maps
    const nilaiMap = new Map(nilaiAggregates.map(n => [n.siswaId, n]))
    const presensiMap = new Map<string, { total: number; hadir: number }>()
    
    presensiAggregates.forEach(p => {
      const existing = presensiMap.get(p.siswaId) || { total: 0, hadir: 0 }
      existing.total += p._count
      if (p.status === 'HADIR') existing.hadir += p._count
      presensiMap.set(p.siswaId, existing)
    })

    // Calculate siswa needing attention
    let siswaPerluPerhatian = 0
    presensiMap.forEach(data => {
      if (data.total > 0) {
        const persenKehadiran = (data.hadir / data.total) * 100
        if (persenKehadiran < 80) siswaPerluPerhatian++
      }
    })

    // Format siswa data
    const formattedSiswa = siswaPerwalian.map(siswa => {
      const nilaiData = nilaiMap.get(siswa.id)
      const presensiData = presensiMap.get(siswa.id)

      const avgNilai = nilaiData?._avg.nilai 
        ? Math.round(nilaiData._avg.nilai * 100) / 100 
        : null
      
      const persenKehadiran = presensiData && presensiData.total > 0
        ? Math.round((presensiData.hadir / presensiData.total) * 100)
        : null

      return {
        id: siswa.id,
        email: siswa.email,
        role: siswa.role,
        nip: siswa.profile?.nim || siswa.profile?.nip || '-',
        namaLengkap: siswa.profile?.namaLengkap || '-',
        jenisKelamin: siswa.profile?.jenisKelamin || null,
        summary: {
          avgNilai,
          persenKehadiran,
          totalNilai: nilaiData?._count || 0,
          totalPresensi: presensiData?.total || 0,
        },
      }
    })

    return NextResponse.json({
      success: true,
      data: {
        summary: {
          totalSiswa: siswaPerwalian.length,
          siswaPerluPerhatian,
          totalCatatanBulanIni,
        },
        siswa: formattedSiswa,
      },
    })
  } catch (error) {
    console.error('Get dashboard data error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
