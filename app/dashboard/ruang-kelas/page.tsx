import { redirect } from 'next/navigation'
import { verifySession } from '@/lib/session'
import RuangKelasManagement from './RuangKelasManagement'

export default async function RuangKelasPage() {
  const session = await verifySession()

  if (!session) {
    redirect('/login')
  }

  if (session.role !== 'ADMIN') {
    redirect('/dashboard')
  }

  return (
    <div className="p-8">
      <RuangKelasManagement />
    </div>
  )
}
