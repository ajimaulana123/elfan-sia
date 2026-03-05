import { verifySession } from '@/lib/session'
import { redirect } from 'next/navigation'
import TahunAjaranManagement from './TahunAjaranManagement'

export default async function TahunAjaranPage() {
  const session = await verifySession()

  if (!session) {
    redirect('/login')
  }

  if (session.role !== 'ADMIN') {
    redirect('/dashboard')
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Academic Year & Semester Management</h1>
        <p className="text-gray-600 mt-2">
          Manage academic year and semester data (Dwi Wulan system)
        </p>
      </div>

      <TahunAjaranManagement />
    </div>
  )
}
