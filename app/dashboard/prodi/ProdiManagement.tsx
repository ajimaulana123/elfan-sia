'use client'

import { useState } from 'react'
import CreateProdiForm from './CreateProdiForm'
import ProdiList from './ProdiList'

export default function ProdiManagement() {
  const [refreshKey, setRefreshKey] = useState(0)

  const handleProdiCreated = () => {
    setRefreshKey(prev => prev + 1)
  }

  return (
    <div className="space-y-6">
      <CreateProdiForm onSuccess={handleProdiCreated} />
      <ProdiList refreshKey={refreshKey} />
    </div>
  )
}
