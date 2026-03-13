import { redirect } from 'next/navigation'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'
import DashboardLayoutClient from './DashboardLayoutClient'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await verifySession()

  if (!session) {
    redirect('/login')
  }

  // Get profile photo if user is GURU or ADMIN
  let fotoProfil = null
  if (session.role === 'GURU' || session.role === 'ADMIN') {
    const profile = await prisma.profile_staff.findUnique({
      where: { userId: session.userId },
      select: { fotoProfil: true }
    })
    fotoProfil = profile?.fotoProfil || null
  }

  return (
    <DashboardLayoutClient 
      session={{
        ...session,
        fotoProfil
      }}
    >
      {children}
    </DashboardLayoutClient>
  )
}
