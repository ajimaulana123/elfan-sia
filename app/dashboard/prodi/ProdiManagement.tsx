'use client'

import { useState } from 'react'
import CreateProdiForm from './CreateProdiForm'
import ProdiList from './ProdiList'

export default function ProdiManagement() {
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const handleProdiCreated = () => {
    setRefreshTrigger(prev => prev + 1)
  }

  return (
    <>
      <CreateProdiForm onSuccess={handleProdiCreated} />
      <ProdiList key={refreshTrigger} refreshTrigger={refreshTrigger} />
    </>
  )
}
