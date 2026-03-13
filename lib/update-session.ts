'use server'

import { verifySession, createSession } from './session'
import prisma from './prisma'

/**
 * Update session with latest profile data
 * Call this after profile update to refresh session data
 */
export async function updateSessionProfile() {
  const session = await verifySession()
  
  if (!session) {
    return { success: false, message: 'Session not found' }
  }

  try {
    // Get latest profile data for name only
    if (session.role === 'GURU' || session.role === 'ADMIN') {
      const profile = await prisma.profile_staff.findUnique({
        where: { userId: session.userId },
        select: { namaLengkap: true }
      })
      
      // Update session with new name
      await createSession({
        ...session,
        name: profile?.namaLengkap || session.name,
      })
    }

    return { success: true }
  } catch (error) {
    console.error('Failed to update session:', error)
    return { success: false, message: 'Failed to update session' }
  }
}
