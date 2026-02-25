import { verifySession } from '@/lib/session'
import { redirect } from 'next/navigation'
import MataKuliahManagement from './MataKuliahManagement'

export default async function MataKuliahPage() {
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
        <h1 className="text-3xl font-bold">Management Mata Kuliah</h1>
        <p className="text-gray-600 mt-2">
          Kelola data mata kuliah
        </p>
      </div>

      <MataKuliahManagement />
    </div>
  )
}
