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
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Manajemen Mata Kuliah
            </h1>
            <p className="text-gray-600">
              Kelola data mata kuliah, program studi, dan pengajar
            </p>
          </div>
          <Button
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2.5 rounded-lg shadow-sm hover:shadow transition-all flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Tambah Mata Kuliah Baru
          </Button>
        </div>

        {/* Content */}
        <div className="space-y-6">
          <MataKuliahTable key={refreshTrigger} refreshTrigger={refreshTrigger} />
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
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
