import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

// Cache for 60 seconds
export const revalidate = 60

// GET: List all guru with wali kelas status
export async function GET() {
  try {
    const session = await verifySession()
    
    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Get guru list with only necessary fields
    const guruList = await prisma.users.findMany({
      where: {
        role: 'GURU',
      },
      select: {
        id: true,
        email: true,
        isWaliKelas: true,
        profile_staff: {
          select: {
            namaLengkap: true,
          },
        },
      },
      orderBy: {
        createdAt: 'asc',
      },
    })

    // Get siswa counts in a single query
    const siswaCounts = await prisma.users.groupBy({
      by: ['guruWaliId'],
      where: {
        role: 'MAHASISWA',
        guruWaliId: { not: null },
      },
      _count: true,
    })

    // Create lookup map
    const siswaCountMap = new Map(
      siswaCounts.map(s => [s.guruWaliId!, s._count])
    )

    const formattedData = guruList.map(guru => ({
      id: guru.id,
      email: guru.email,
      namaLengkap: guru.profile_staff?.namaLengkap || '-',
      isWaliKelas: guru.isWaliKelas || false,
      jumlahSiswa: siswaCountMap.get(guru.id) || 0,
    }))

    return NextResponse.json({
      success: true,
      data: formattedData,
    })
  } catch (error) {
    console.error('Get guru list error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
