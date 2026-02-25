import { verifySession } from '@/lib/session'
import { redirect } from 'next/navigation'
import MakulAjarDetail from './MakulAjarDetail'

export default async function MakulAjarDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const session = await verifySession()

  if (!session) {
    redirect('/login')
  }

  if (session.role !== 'KARYAWAN' && session.role !== 'ADMIN') {
    redirect('/dashboard')
  }

  const { id } = await params

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <MakulAjarDetail id={id} />
      </div>
    </div>
  )
}
