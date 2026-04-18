import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

// Force dynamic rendering
export const dynamic = 'force-dynamic'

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
        users_nilai_siswaIdTousers: {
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
        mata_kuliah: {
          select: {
            id: true,
            nama: true,
          },
        },
        users_nilai_guruIdTousers: {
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

    // Map to expected structure with both profileMahasiswa and profile for backward compatibility
    const nilaiWithProfile = nilai.map(n => ({
      id: n.id,
      jenisAsesmen: n.jenisAsesmen,
      nilai: n.nilai,
      keterangan: n.keterangan,
      createdAt: n.createdAt,
      updatedAt: n.updatedAt,
      siswa: {
        id: n.users_nilai_siswaIdTousers.id,
        email: n.users_nilai_siswaIdTousers.email,
        role: n.users_nilai_siswaIdTousers.role,
        profileMahasiswa: n.users_nilai_siswaIdTousers.profile_mahasiswa,
        profile: n.users_nilai_siswaIdTousers.profile_mahasiswa ? {
          namaLengkap: n.users_nilai_siswaIdTousers.profile_mahasiswa.namaLengkap,
          nim: n.users_nilai_siswaIdTousers.profile_mahasiswa.nim,
          nip: null,
        } : null,
      },
      mataKuliah: n.mata_kuliah,
      guru: {
        id: n.users_nilai_guruIdTousers.id,
        profileStaff: n.users_nilai_guruIdTousers.profile_staff,
        profile: n.users_nilai_guruIdTousers.profile_staff ? {
          namaLengkap: n.users_nilai_guruIdTousers.profile_staff.namaLengkap,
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
