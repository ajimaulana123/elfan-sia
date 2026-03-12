import { NextResponse } from 'next/server'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ userId: string }> }
) {
  try {
    const session = await verifySession()
    if (!session || session.role !== 'ADMIN') {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { userId } = await params
    
    // Get user to determine role
    const user = await prisma.users.findUnique({
      where: { id: userId },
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
        where: { userId },
        include: { prodis: true },
      })
    } else {
      profile = await prisma.profile_staff.findUnique({
        where: { userId },
      })
    }

    const profileWithUser = profile ? { ...profile, user } : null

    return NextResponse.json({
      success: true,
      profile: profileWithUser,
    })
  } catch (error) {
    console.error('Get user profile error:', error)
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}
