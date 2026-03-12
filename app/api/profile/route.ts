import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

// GET - Get current user profile
export async function GET() {
  try {
    const session = await verifySession()
    if (!session) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Get user first to determine role
    const user = await prisma.users.findUnique({
      where: { id: session.userId },
      select: { role: true, email: true },
    })

    if (!user) {
      return NextResponse.json(
        { success: false, message: 'User not found' },
        { status: 404 }
      )
    }

    // Get profile based on role
    let profile
    if (user.role === 'MAHASISWA') {
      profile = await prisma.profile_mahasiswa.findUnique({
        where: { userId: session.userId },
        include: { prodis: true },
      })
    } else {
      profile = await prisma.profile_staff.findUnique({
        where: { userId: session.userId },
      })
    }

    // Add user info to profile
    const profileWithUser = profile ? { ...profile, user } : null

    return NextResponse.json({
      success: true,
      profile: profileWithUser,
    })
  } catch (error) {
    console.error('Get profile error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
