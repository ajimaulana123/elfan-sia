import { redirect } from 'next/navigation'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'
import UserList from './UserList'

export default async function UsersPage() {
  const session = await verifySession()

  // Only ADMIN can access this page
  if (!session || session.role !== 'ADMIN') {
    redirect('/dashboard')
  }

  const users = await prisma.users.findMany({
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      email: true,
      role: true,
      createdAt: true,
      profile_mahasiswa: {
        select: {
          namaLengkap: true,
        },
      },
      profile_staff: {
        select: {
          namaLengkap: true,
        },
      },
    },
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <UserList users={users} />
      </div>
    </div>
  )
}
