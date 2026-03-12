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
    const user = await prisma.users.findUnique({
      where: { id: userId },
      select: { role: true },
    })

    if (!user) {
      return NextResponse.json(
        { success: false, message: 'User tidak ditemukan' },
        { status: 404 }
      )
    }

    // Prepare data based on role
    let data: any = {
      nik: profileData.nik,
      namaLengkap: profileData.namaLengkap,
      telepon: profileData.telepon,
      alamat: profileData.alamat,
      tempatLahir: profileData.tempatLahir,
      jenisKelamin: profileData.jenisKelamin,
      fotoProfil: profileData.fotoProfil,
      tanggalLahir: tanggalLahir ? new Date(tanggalLahir) : null,
    }

    let profile
    if (user.role === 'MAHASISWA') {
      // Mahasiswa: no gelar, jabatan, statusKepegawaian
      const existingProfile = await prisma.profile_mahasiswa.findUnique({
        where: { userId },
      })

      if (existingProfile) {
        profile = await prisma.profile_mahasiswa.update({
          where: { userId },
          data,
        })
      } else {
        profile = await prisma.profile_mahasiswa.create({
          data: {
            userId,
            ...data,
          },
        })
      }
    } else {
      // Staff: include gelar, jabatan, statusKepegawaian
      data = {
        ...data,
        gelarDepan: profileData.gelarDepan,
        gelarBelakang: profileData.gelarBelakang,
        jabatan: profileData.jabatan,
        statusKepegawaian: profileData.statusKepegawaian,
      }

      const existingProfile = await prisma.profile_staff.findUnique({
        where: { userId },
      })

      if (existingProfile) {
        profile = await prisma.profile_staff.update({
          where: { userId },
          data,
        })
      } else {
        profile = await prisma.profile_staff.create({
          data: {
            userId,
            ...data,
          },
        })
      }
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
