import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

// Cache for 30 seconds
export const revalidate = 30

export async function GET(request: Request) {
  try {
    const session = await verifySession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const mataKuliahId = searchParams.get('mataKuliahId')
    const tanggal = searchParams.get('tanggal')

    const whereClause: any = {
      deletedAt: null,
    }

    if (session.role === 'GURU') {
      whereClause.guruId = session.userId
    }

    if (mataKuliahId) {
      whereClause.mataKuliahId = mataKuliahId
    }

    if (tanggal) {
      whereClause.tanggal = new Date(tanggal)
    }

    const presensi = await prisma.presensi.findMany({
      where: whereClause,
      select: {
        id: true,
        tanggal: true,
        status: true,
        keterangan: true,
        createdAt: true,
        siswa: {
          select: {
            id: true,
            email: true,
            role: true,
            profile_mahasiswa: {
              select: {
                namaLengkap: true,
                nim: true,
              },
            },
          },
        },
        mataKuliah: {
          select: {
            id: true,
            nama: true,
            code: true,
          },
        },
        guru: {
          select: {
            id: true,
            profile_staff: {
              select: {
                namaLengkap: true,
              },
            },
          },
        },
      },
      orderBy: [
        { tanggal: 'desc' },
        { createdAt: 'desc' },
      ],
    })

    // Map profileMahasiswa to profile for backward compatibility
    const presensiWithProfile = presensi.map(p => ({
      ...p,
      siswa: {
        ...p.siswa,
        profile: p.siswa.profileMahasiswa ? {
          namaLengkap: p.siswa.profileMahasiswa.namaLengkap,
          nim: p.siswa.profileMahasiswa.nim,
          nip: null,
        } : null,
      },
      guru: {
        ...p.guru,
        profile: p.guru.profileStaff ? {
          namaLengkap: p.guru.profileStaff.namaLengkap,
        } : null,
      },
    }))

    return NextResponse.json(presensiWithProfile)
  } catch (error) {
    console.error('Error fetching presensi:', error)
    return NextResponse.json(
      { error: 'Failed to fetch presensi' },
      { status: 500 }
    )
  }
}
