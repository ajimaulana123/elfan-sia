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
        users_presensi_siswaIdTousers: {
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
        users_presensi_guruIdTousers: {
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

    // Map to expected structure with both profileMahasiswa and profile for backward compatibility
    const presensiWithProfile = presensi.map(p => ({
      id: p.id,
      tanggal: p.tanggal,
      status: p.status,
      keterangan: p.keterangan,
      createdAt: p.createdAt,
      siswa: {
        id: p.users_presensi_siswaIdTousers.id,
        email: p.users_presensi_siswaIdTousers.email,
        role: p.users_presensi_siswaIdTousers.role,
        profileMahasiswa: p.users_presensi_siswaIdTousers.profile_mahasiswa,
        profile: p.users_presensi_siswaIdTousers.profile_mahasiswa ? {
          namaLengkap: p.users_presensi_siswaIdTousers.profile_mahasiswa.namaLengkap,
          nim: p.users_presensi_siswaIdTousers.profile_mahasiswa.nim,
          nip: null,
        } : null,
      },
      mataKuliah: p.mata_kuliah,
      guru: {
        id: p.users_presensi_guruIdTousers.id,
        profileStaff: p.users_presensi_guruIdTousers.profile_staff,
        profile: p.users_presensi_guruIdTousers.profile_staff ? {
          namaLengkap: p.users_presensi_guruIdTousers.profile_staff.namaLengkap,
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
