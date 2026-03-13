'use client'

import { useState } from 'react'
import CreateMataKuliahForm from './CreateMataKuliahForm'
import MataKuliahTable from './MataKuliahTable'
import { Button } from '@/components/ui/button'
// import BulkAssignButton from './BulkAssignButton' // Disabled for now

export default function MataKuliahManagement() {
  const [refreshTrigger, setRefreshTrigger] = useState(0)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleMataKuliahCreated = () => {
    setRefreshTrigger(prev => prev + 1)
    setIsModalOpen(false)
  }

  return (
    <div className="space-y-6">
      {/* Add Button */}
      <div className="flex justify-end">
        <Button
          onClick={() => setIsModalOpen(true)}
          className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold px-6 py-2.5 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Tambah Mata Kuliah Baru
        </Button>
      </div>

      {/* Content */}
      <MataKuliahTable key={refreshTrigger} refreshTrigger={refreshTrigger} />

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-slideUp">
            <CreateMataKuliahForm 
              onSuccess={handleMataKuliahCreated}
              onCancel={() => setIsModalOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  )
}
