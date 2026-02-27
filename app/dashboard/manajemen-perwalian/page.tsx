import { redirect } from 'next/navigation'
import { verifySession } from '@/lib/session'
import ManajemenPerwalianClient from './ManajemenPerwalianClient'

export default async function ManajemenPerwalianPage() {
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
        <h1 className="text-2xl font-bold">Manajemen Perwalian</h1>
        <p className="text-gray-600">Kelola guru wali dan siswa perwalian</p>
      </div>
      
      <ManajemenPerwalianClient />
    </div>
  )
}
