'use client'

import { useState } from 'react'
import CreateMataKuliahForm from './CreateMataKuliahForm'
import MataKuliahList from './MataKuliahList'

export default function MataKuliahManagement() {
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const handleMataKuliahCreated = () => {
    setRefreshTrigger(prev => prev + 1)
  }

  return (
    <>
      <CreateMataKuliahForm onSuccess={handleMataKuliahCreated} />
      <MataKuliahList key={refreshTrigger} refreshTrigger={refreshTrigger} />
    </>
  )
}
