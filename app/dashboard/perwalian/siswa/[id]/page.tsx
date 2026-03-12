import { redirect } from 'next/navigation'
import { verifySession } from '@/lib/session'
import DetailSiswaPerwalianClient from './DetailSiswaPerwalianClient'

export default async function DetailSiswaPerwalianPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const session = await verifySession()

  if (!session) {
    redirect('/login')
  }

  if (session.role !== 'GURU' || !session.isWaliKelas) {
    redirect('/dashboard')
  }

  const { id } = await params

  return (
    <div className="space-y-6">
      <DetailSiswaPerwalianClient siswa_id={id} />
    </div>
  )
}
