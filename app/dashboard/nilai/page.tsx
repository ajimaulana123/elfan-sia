import { verifySession } from '@/lib/session'
import { redirect } from 'next/navigation'
import NilaiManagement from './NilaiManagement'

export default async function NilaiPage() {
  const session = await verifySession()
  if (!session) {
    redirect('/login')
  }
  if (session.role !== 'KARYAWAN' && session.role !== 'ADMIN') {
    redirect('/dashboard')
  }
  return (
    <div className="p-8">
      <NilaiManagement />
    </div>
  )
}
