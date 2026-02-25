import { verifySession } from '@/lib/session'
import { redirect } from 'next/navigation'
import MakulAjarList from './MakulAjarList'

export default async function MakulAjarPage() {
  const session = await verifySession()

  if (!session) {
    redirect('/login')
  }

  if (session.role !== 'KARYAWAN' && session.role !== 'ADMIN') {
    redirect('/dashboard')
  }

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Mata Kuliah Ajar</h1>
          <p className="text-gray-600 mt-2">
            {session.role === 'ADMIN' 
              ? 'Daftar semua mata kuliah yang diampu' 
              : 'Daftar mata kuliah yang Anda ampu'}
          </p>
        </div>

        <MakulAjarList />
      </div>
    </div>
  )
}
