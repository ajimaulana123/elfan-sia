import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

// Cache for 60 seconds
export const revalidate = 60

// GET: List all siswa with their guru wali
export async function GET() {
  try {
    const session = await verifySession()
    
    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const siswaList = await prisma.user.findMany({
      where: {
        role: 'MAHASISWA',
      },
      select: {
        id: true,
        email: true,
        role: true,
        guruWaliId: true,
        profile: {
          select: {
            nip: true,
            nim: true,
            namaLengkap: true,
          },
        },
        users: {
          select: {
            profile: {
              select: {
                namaLengkap: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: 'asc',
      },
    })

    const formattedData = siswaList.map(siswa => ({
      id: siswa.id,
      email: siswa.email,
      role: siswa.role,
      nip: siswa.profile?.nim || siswa.profile?.nip || '-', // Use nim for students
      namaLengkap: siswa.profile?.namaLengkap || '-',
      guruWaliId: siswa.guruWaliId,
      guruWaliNama: siswa.users?.profile?.namaLengkap || null,
    }))

    return NextResponse.json({
      success: true,
      data: formattedData,
    })
  } catch (error) {
    console.error('Get siswa list error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
