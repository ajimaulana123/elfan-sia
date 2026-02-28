import { Suspense } from 'react'
import StatistikClient from './StatistikClient'

export default function StatistikPage() {
  return (
    <div className="p-6">
      <Suspense fallback={<div>Loading...</div>}>
        <StatistikClient />
      </Suspense>
    </div>
  )
}
