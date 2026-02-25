import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'
import { z } from 'zod'

const UpdateUserProfileSchema = z.object({
  userId: z.string().uuid(),
  nik: z.string().optional().nullable(),
  namaLengkap: z.string().optional().nullable(),
  gelarDepan: z.string().optional().nullable(),
  gelarBelakang: z.string().optional().nullable(),
  jabatan: z.string().optional().nullable(),
  statusKepegawaian: z.enum(['TETAP', 'TIDAK_TETAP']).optional().nullable(),
  telepon: z.string().optional().nullable(),
  alamat: z.string().optional().nullable(),
  tempatLahir: z.string().optional().nullable(),
  tanggalLahir: z.string().optional().nullable(),
  jenisKelamin: z.enum(['LAKI_LAKI', 'PEREMPUAN']).optional().nullable(),
  fotoProfil: z.string().optional().nullable(),
})

export async function PUT(request: Request) {
  try {
    const session = await verifySession()
    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const validatedData = UpdateUserProfileSchema.safeParse(body)

    if (!validatedData.success) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'Data tidak valid', 
          errors: validatedData.error.flatten() 
        },
        { status: 400 }
      )
    }

    const { userId, tanggalLahir, ...profileData } = validatedData.data

    // Check if user exists
    const user = await prisma.user.findUnique({
      where: { id: userId },
    })

    if (!user) {
      return NextResponse.json(
        { success: false, message: 'User tidak ditemukan' },
        { status: 404 }
      )
    }

    // Check if profile exists
    const existingProfile = await prisma.profile.findUnique({
      where: { userId },
    })

    const data: any = {
      ...profileData,
      tanggalLahir: tanggalLahir ? new Date(tanggalLahir) : null,
    }

    let profile
    if (existingProfile) {
      // Update existing profile
      profile = await prisma.profile.update({
        where: { userId },
        data,
      })
    } else {
      // Create new profile
      profile = await prisma.profile.create({
        data: {
          userId,
          ...data,
        },
      })
    }

    return NextResponse.json({
      success: true,
      message: 'Profile berhasil diupdate',
      profile,
    })
  } catch (error) {
    console.error('Update user profile error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
