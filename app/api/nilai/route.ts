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

    const whereClause: any = {
      deletedAt: null,
    }

    if (session.role === 'GURU') {
      whereClause.guruId = session.userId
    }

    if (mataKuliahId) {
      whereClause.mataKuliahId = mataKuliahId
    }

    const nilai = await prisma.nilai.findMany({
      where: whereClause,
      select: {
        id: true,
        jenisAsesmen: true,
        nilai: true,
        keterangan: true,
        createdAt: true,
        updatedAt: true,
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
      orderBy: {
        createdAt: 'desc',
      },
    })

    // Map profileMahasiswa to profile for backward compatibility
    const nilaiWithProfile = nilai.map(n => ({
      ...n,
      siswa: {
        ...n.siswa,
        profile: n.siswa.profileMahasiswa ? {
          namaLengkap: n.siswa.profileMahasiswa.namaLengkap,
          nim: n.siswa.profileMahasiswa.nim,
          nip: null,
        } : null,
      },
      guru: {
        ...n.guru,
        profile: n.guru.profileStaff ? {
          namaLengkap: n.guru.profileStaff.namaLengkap,
        } : null,
      },
    }))

    return NextResponse.json(nilaiWithProfile)
  } catch (error) {
    console.error('Error fetching nilai:', error)
    return NextResponse.json(
      { error: 'Failed to fetch nilai' },
      { status: 500 }
    )
  }
}
