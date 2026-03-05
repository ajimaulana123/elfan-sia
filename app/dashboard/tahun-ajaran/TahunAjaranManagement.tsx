'use client'

import { useState } from 'react'
import CreateTahunAjaranForm from './CreateTahunAjaranForm'
import TahunAjaranList from './TahunAjaranList'

export default function TahunAjaranManagement() {
  const [refreshKey, setRefreshKey] = useState(0)

  const handleTahunAjaranCreated = () => {
    setRefreshKey(prev => prev + 1)
  }

  return (
    <div className="space-y-6">
      <CreateTahunAjaranForm onSuccess={handleTahunAjaranCreated} />
      <TahunAjaranList refreshKey={refreshKey} />
    </div>
  )
}
