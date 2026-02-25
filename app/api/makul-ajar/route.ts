import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

export async function GET() {
  try {
    const session = await verifySession()
    if (!session || (session.role !== 'KARYAWAN' && session.role !== 'ADMIN')) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Admin can see all pengajaran, KARYAWAN only sees their own
    const whereClause = session.role === 'ADMIN' 
      ? { deletedAt: null, status: true }
      : { guruId: session.userId, deletedAt: null, status: true }

    const pengajaran = await prisma.pengajaranMataKuliah.findMany({
      where: whereClause,
      include: {
        mataKuliah: true,
        guru: {
          include: {
            profile: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    })

    // Hitung jumlah pertemuan untuk setiap pengajaran
    const pengajaranWithPertemuan = await Promise.all(
      pengajaran.map(async (p) => {
        const pertemuanData = await prisma.presensi.findMany({
          where: {
            mataKuliahId: p.mataKuliahId,
            deletedAt: null,
          },
          distinct: ['tanggal'],
          select: { tanggal: true },
        })
        
        // Hitung nilai rata-rata
        const nilaiData = await prisma.nilai.findMany({
          where: {
            mataKuliahId: p.mataKuliahId,
            deletedAt: null,
          },
          select: { nilai: true },
        })

        const rataRataNilai = nilaiData.length > 0
          ? nilaiData.reduce((sum, n) => sum + n.nilai, 0) / nilaiData.length
          : null
        
        return {
          ...p,
          jumlahPertemuan: pertemuanData.length,
          rataRataNilai,
        }
      })
    )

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
