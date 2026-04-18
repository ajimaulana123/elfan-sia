import { verifySession } from '@/lib/session'
import { redirect } from 'next/navigation'
import AdminDashboard from '@/components/dashboard/AdminDashboard'
import GuruDashboard from '@/components/dashboard/GuruDashboard'
import MahasiswaDashboard from '@/components/dashboard/MahasiswaDashboard'

export default async function DashboardPage() {
  const session = await verifySession()

  if (!session) {
    redirect('/login')
  }

  // Render different dashboard based on role
  if (session.role === 'ADMIN') {
    return <AdminDashboard session={session} />
  }

  if (session.role === 'GURU') {
    return <GuruDashboard session={session} />
  }

  if (session.role === 'MAHASISWA') {
    return <MahasiswaDashboard session={session} />
  }

  // Fallback for unknown roles
  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">Welcome to Dashboard</h1>
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">User Information</h2>
          <div className="space-y-2">
            <p className="text-gray-600">
              <span className="font-medium">Email:</span> {session?.email}
            </p>
            <p className="text-gray-600">
              <span className="font-medium">Role:</span> {session?.role}
            </p>
            <p className="text-gray-600">
              <span className="font-medium">User ID:</span> {session?.userId}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
