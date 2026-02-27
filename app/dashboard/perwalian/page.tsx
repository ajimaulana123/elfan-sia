import { verifySession } from '@/lib/session'
import { redirect } from 'next/navigation'
import PerwalianDashboard from './PerwalianDashboard'

export default async function PerwalianPage() {
  const session = await verifySession()

  if (!session) {
    redirect('/login')
  }

  if (session.role !== 'GURU') {
    redirect('/dashboard')
  }

  // Check if user is wali kelas
  // This will be checked in the component via API

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Dashboard Perwalian</h1>
          <p className="text-gray-600 mt-2">
            Kelola siswa perwalian Anda
          </p>
        </div>

        <PerwalianDashboard />
      </div>
    </div>
  )
}
