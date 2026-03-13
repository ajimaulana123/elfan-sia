import { NextResponse } from 'next/server'
import { randomUUID } from 'crypto'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'
import bcrypt from 'bcryptjs'

export async function POST(request: Request) {
  try {
    const session = await verifySession()

    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { email, password, role, namaLengkap } = body

    if (!email || !password || !role) {
      return NextResponse.json(
        { success: false, message: 'Email, password, and role are required' },
        { status: 400 }
      )
    }

    // Validate role
    const validRoles = ['ADMIN', 'GURU', 'KARYAWAN', 'MAHASISWA']
    if (!validRoles.includes(role)) {
      return NextResponse.json(
        { success: false, message: 'Invalid role' },
        { status: 400 }
      )
    }

    // Check if email already exists
    const existingUser = await prisma.users.findUnique({
      where: { email },
    })

    if (existingUser) {
      return NextResponse.json(
        { success: false, message: 'Email already exists' },
        { status: 400 }
      )
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create user
    const user = await prisma.users.create({
      data: {
        id: randomUUID(),
        email,
        password: hashedPassword,
        role,
        updatedAt: new Date(),
      },
    })

    // Create profile based on role
    if (role === 'MAHASISWA') {
      await prisma.profile_mahasiswa.create({
        data: {
          id: randomUUID(),
          userId: user.id,
          namaLengkap: namaLengkap || null,
          updatedAt: new Date(),
        },
      })
    } else {
      // For ADMIN, GURU, KARYAWAN
      await prisma.profile_staff.create({
        data: {
          id: randomUUID(),
          userId: user.id,
          namaLengkap: namaLengkap || null,
          updatedAt: new Date(),
        },
      })
    }

    return NextResponse.json({
      success: true,
      message: 'User created successfully',
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
      },
    })
  } catch (error) {
    console.error('Create user error:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to create user' },
      { status: 500 }
    )
  }
}
