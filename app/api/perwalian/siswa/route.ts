import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

// GET: List siswa perwalian for guru wali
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
    })

    if (!guru?.isWaliKelas) {
      return NextResponse.json(
        { success: false, message: 'Anda bukan wali kelas' },
        { status: 403 }
      )
    }

    // Get siswa perwalian with optimized aggregations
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

    // Batch aggregate queries for all siswa
    const siswaIds = siswaPerwalian.map(s => s.id)
    
    const [nilaiAggregates, presensiAggregates] = await Promise.all([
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

    // Format data with aggregated results
    const formattedData = siswaPerwalian.map(siswa => {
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
        nip: siswa.profile?.nim || siswa.profile?.nip || '-', // Use nim for students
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
      data: formattedData,
    })
  } catch (error) {
    console.error('Get siswa perwalian error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
