import { NextResponse } from 'next/server'
import { hash } from 'bcryptjs'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'
import { z } from 'zod'
import { generateNIM } from '@/lib/nim-generator'
import { generateNIP } from '@/lib/nip-generator'

const CreateUserSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(['ADMIN', 'GURU', 'MAHASISWA']),
})

export async function POST(request: Request) {
  try {
    // Verify admin session
    const session = await verifySession()
    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const validatedData = CreateUserSchema.safeParse(body)

    if (!validatedData.success) {
      return NextResponse.json(
        { success: false, message: 'Data tidak valid' },
        { status: 400 }
      )
    }

    const { email, password, role } = validatedData.data

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    })

    if (existingUser) {
      return NextResponse.json(
        { success: false, message: 'Email sudah terdaftar' },
        { status: 400 }
      )
    }

    // Create user
    const passwordHash = await hash(password, 12)
    const newUser = await prisma.user.create({
      data: {
        email,
        password: passwordHash,
        role,
      },
    })

    // Auto-create profile with generated NIM/NIP
    if (role === 'MAHASISWA') {
      const nim = await generateNIM('15') // Default angkatan 15
      await prisma.profileMahasiswa.create({
        data: {
          userId: newUser.id,
          nim,
          angkatan: '15',
        },
      })
    } else {
      // ADMIN, GURU, KARYAWAN
      const nip = await generateNIP()
      await prisma.profileStaff.create({
        data: {
          userId: newUser.id,
          nip,
        },
      })
    }

    return NextResponse.json({
      success: true,
      message: `User ${role.toLowerCase()} berhasil dibuat`,
    })
  } catch (error) {
    console.error('Create user error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
