import { redirect } from 'next/navigation'
import { verifySession } from '@/lib/session'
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

  return <DashboardLayoutClient session={session}>{children}</DashboardLayoutClient>
}
