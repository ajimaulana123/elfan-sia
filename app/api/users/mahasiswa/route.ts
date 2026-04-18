import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

// Force dynamic rendering
export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const session = await verifySession()
    if (!session || (session.role !== 'GURU' && session.role !== 'ADMIN')) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const users = await prisma.users.findMany({
      where: {
        role: 'MAHASISWA',
      },
      select: {
        id: true,
        email: true,
        role: true,
        guruWaliId: true,
        createdAt: true,
        profile_mahasiswa: {
          select: {
            namaLengkap: true,
            nim: true,
            jenisKelamin: true,
          },
        },
      },
      orderBy: {
        createdAt: 'asc',
      },
    })

    // Map profile_mahasiswa to profile for backward compatibility
    const usersWithProfile = users.map(user => ({
      ...user,
      profile: user.profile_mahasiswa ? {
        namaLengkap: user.profile_mahasiswa.namaLengkap,
        nim: user.profile_mahasiswa.nim,
        nip: null,
      } : null,
    }))

    return NextResponse.json({
      success: true,
      users: usersWithProfile,
    })
  } catch (error) {
    console.error('Get mahasiswa error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
