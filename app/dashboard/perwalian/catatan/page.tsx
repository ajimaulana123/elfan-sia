import { redirect } from 'next/navigation'
import { verifySession } from '@/lib/session'
import CatatanPerwalianRefactored from './CatatanPerwalianRefactored'

export default async function CatatanPerwalianPage() {
  const session = await verifySession()

  if (!session) {
    redirect('/login')
  }

  if (session.role !== 'GURU' || !session.isWaliKelas) {
    redirect('/dashboard')
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Catatan Dosen Wali</h1>
        <p className="text-gray-600">Kelola catatan untuk mahasiswa perwalian</p>
      </div>
      
      <CatatanPerwalianRefactored />
    </div>
  )
}
